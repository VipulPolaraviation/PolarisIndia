#!/usr/bin/env bash
#
# Build and deploy the site to S3 + CloudFront.
#
#   ./deploy/aws-static/deploy.sh
#
# Reads everything it needs from the CloudFormation stack, so there is nothing
# to configure here. Requires the AWS CLI with credentials that can write to the
# bucket, update the Lambda, and create an invalidation.
#
# Env:
#   STACK=polaris-aviation    stack name, if you changed it
#   SKIP_BUILD=1              upload the existing out/ without rebuilding
#   SKIP_LAMBDA=1             site only, leave the contact function alone

set -euo pipefail

STACK="${STACK:-polaris-aviation}"

log()  { printf '\n\033[1;34m==> %s\033[0m\n' "$1"; }
fail() { printf '\n\033[1;31mERROR: %s\033[0m\n' "$1" >&2; exit 1; }

command -v aws >/dev/null || fail "AWS CLI not installed. See deploy/aws-static/README.md."
aws sts get-caller-identity >/dev/null 2>&1 \
  || fail "AWS credentials are not working. Run 'aws configure'."

# ------------------------------------------------------------- stack outputs
log "Reading stack '$STACK'"
outputs="$(aws cloudformation describe-stacks --stack-name "$STACK" \
  --query 'Stacks[0].Outputs' --output json 2>/dev/null)" \
  || fail "Stack '$STACK' not found. Create it first — see README.md step 1."

get() { echo "$outputs" | python3 -c "
import json,sys
for o in json.load(sys.stdin):
    if o['OutputKey'] == '$1': print(o['OutputValue']); break
"; }

BUCKET="$(get BucketName)"
DIST_ID="$(get DistributionId)"
FUNC="$(get ContactFunctionName)"
SITE_URL="$(get DistributionDomain)"

[ -n "$BUCKET" ]  || fail "Stack has no BucketName output."
[ -n "$DIST_ID" ] || fail "Stack has no DistributionId output."
echo "  bucket:       $BUCKET"
echo "  distribution: $DIST_ID"
echo "  function:     $FUNC"

# -------------------------------------------------------------------- build
if [ "${SKIP_BUILD:-}" != "1" ]; then
  log "Building static site"
  node scripts/build-s3.mjs
  if [ "${SKIP_LAMBDA:-}" != "1" ]; then
    log "Building contact Lambda"
    node scripts/build-lambda.mjs
  fi
fi

[ -d out ] || fail "out/ does not exist. Run without SKIP_BUILD."

# ------------------------------------------------------------------- lambda
if [ "${SKIP_LAMBDA:-}" != "1" ] && [ -n "$FUNC" ]; then
  log "Pushing contact function code"
  # No --no-cli-pager: that flag is AWS CLI v2 only and errors out on v1.
  # `--output text` with a narrow --query already avoids invoking a pager.
  aws lambda update-function-code \
    --function-name "$FUNC" \
    --zip-file fileb://dist/lambda/contact.zip \
    --query 'LastModified' --output text
  # An in-progress update rejects the next call, and the first invocation after
  # one can otherwise hit the old code.
  aws lambda wait function-updated --function-name "$FUNC"
  echo "  code live"
fi

# --------------------------------------------------------------------- upload
# Two passes, because cache lifetimes differ by an order of magnitude and S3
# stores Cache-Control per object.
#
# Pass 1: fingerprinted assets. /_next/static/* filenames contain a content
# hash, so a year is safe — a changed file gets a new name. Image variants are
# hashed too now (scripts/build-image-variants.mjs), so they get the same.
#
# They used to be a month, unhashed. That was a trap: replacing a photograph
# put new bytes on S3 under the same URL, so every browser holding the old one
# kept showing it for up to a month. Invalidating CloudFront clears the edge,
# not the visitor's cache. Content-addressed names remove the problem.
log "Uploading assets"
aws s3 sync out/ "s3://$BUCKET/" \
  --delete \
  --exclude "*" \
  --include "_next/static/*" \
  --cache-control "public, max-age=31536000, immutable" \
  --only-show-errors
# --delete matters here: without it a deleted image stays in the bucket and
# stays publicly reachable through CloudFront long after the page referencing
# it is gone. It is scoped by the --include filters, so it only ever removes
# remote objects under images/ icons/ logo/ that no longer exist in out/.
aws s3 sync out/ "s3://$BUCKET/" \
  --delete \
  --exclude "*" \
  --include "images/*" --include "icons/*" --include "logo/*" \
  --cache-control "public, max-age=31536000, immutable" \
  --only-show-errors

# Pass 2: everything else, mostly HTML. These must revalidate or a content
# change would stay invisible until the CloudFront TTL expired. CloudFront still
# caches them at the edge; `must-revalidate` governs the browser.
log "Uploading pages"
aws s3 sync out/ "s3://$BUCKET/" \
  --delete \
  --exclude "_next/static/*" --exclude "images/*" --exclude "icons/*" --exclude "logo/*" \
  --cache-control "public, max-age=0, must-revalidate" \
  --only-show-errors

# ---------------------------------------------------------------- invalidate
# "/*" counts as ONE path against the 1,000 free paths per month, so this is
# free at any sane deploy frequency. Listing files individually would not be.
log "Invalidating CloudFront cache"
inv="$(aws cloudfront create-invalidation --distribution-id "$DIST_ID" \
  --paths "/*" --query 'Invalidation.Id' --output text)"
echo "  invalidation $inv created (takes ~1-2 min to complete)"

# -------------------------------------------------------------------- verify
log "Verifying"
for p in / /about-us /contact-us /nsop /nope-404; do
  code="$(curl -sS -o /dev/null -m 25 -w '%{http_code}' "${SITE_URL}${p}" || echo "---")"
  printf '  %-14s %s\n' "$p" "$code"
done

cat <<EOF

Deployed to $SITE_URL

If a page still shows old content, the invalidation is still propagating —
give it two minutes. Cache headers are set so this does not recur.
EOF
