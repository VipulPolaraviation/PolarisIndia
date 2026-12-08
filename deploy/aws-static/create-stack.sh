#!/usr/bin/env bash
#
# Creates the CloudFormation stack from the CLI.
#
#   ./deploy/aws-static/create-stack.sh
#
# Use this instead of the console's "Upload a template file" if you hit:
#
#   User ... is not authorized to perform: cloudformation:CreateUploadBucket
#
# The console upload path stages the template in an S3 bucket it creates for
# you, which needs cloudformation:CreateUploadBucket plus write access to that
# bucket. Passing --template-body sends the template inline in the API call
# instead, so no staging bucket is involved and that permission is not needed.
# The inline limit is 51,200 bytes; this template is ~13 KB.
#
# Env:
#   STACK=polaris-aviation      stack name
#   REGION=ap-south-1           region to create it in
#   RESEND_API_KEY=...          picked up from .env.local if present
#   CONTACT_TO_EMAIL=...
#   CONTACT_FROM_EMAIL=...
#   CERT_ARN=...                leave unset on first run

set -euo pipefail

STACK="${STACK:-polaris-aviation}"
REGION="${REGION:-ap-south-1}"
TEMPLATE="deploy/aws-static/template.yaml"

log()  { printf '\n\033[1;34m==> %s\033[0m\n' "$1"; }
fail() { printf '\n\033[1;31mERROR: %s\033[0m\n' "$1" >&2; exit 1; }

command -v aws >/dev/null || fail "AWS CLI not installed. brew install awscli"
[ -f "$TEMPLATE" ] || fail "Run this from the repo root."

who="$(aws sts get-caller-identity --query Arn --output text 2>&1)" \
  || fail "AWS credentials not working. Run 'aws configure'."
echo "Authenticated as: $who"
echo "Region:           $REGION"

# Secrets come from .env.local rather than the command line, so they do not end
# up in shell history.
if [ -f .env.local ]; then
  # shellcheck disable=SC1091
  set -a; . ./.env.local; set +a
fi

[ -n "${RESEND_API_KEY:-}" ] \
  || echo "!! RESEND_API_KEY is empty — the contact form will return 503 until you set it."

# Idempotent: update the stack if it already exists rather than failing.
if aws cloudformation describe-stacks --stack-name "$STACK" --region "$REGION" >/dev/null 2>&1; then
  log "Stack '$STACK' exists — updating"
  action=update-stack
  wait_for=stack-update-complete
  exists=yes
else
  log "Creating stack '$STACK'"
  action=create-stack
  wait_for=stack-create-complete
  exists=no
fi

# On an UPDATE, a parameter whose env var is unset keeps the value the stack
# already holds. Sending an empty string instead would wipe it — and for
# AcmCertificateArn that means CloudFormation drops the domain aliases and the
# certificate, taking www.polarisaviation.in off the air until the next deploy.
# Only a value explicitly supplied in the environment overrides what is live.
param() {
  local key="$1" value="$2"
  if [ -n "$value" ]; then
    printf 'ParameterKey=%s,ParameterValue=%s' "$key" "$value"
  elif [ "$exists" = yes ]; then
    printf 'ParameterKey=%s,UsePreviousValue=true' "$key"
  else
    printf 'ParameterKey=%s,ParameterValue=' "$key"
  fi
}

params=(
  "$(param ResendApiKey "${RESEND_API_KEY:-}")"
  "$(param ContactToEmail "${CONTACT_TO_EMAIL:-}")"
  "$(param ContactFromEmail "${CONTACT_FROM_EMAIL:-}")"
  "$(param AcmCertificateArn "${CERT_ARN:-}")"
)

set +e
out="$(aws cloudformation $action \
  --stack-name "$STACK" \
  --region "$REGION" \
  --template-body "file://$TEMPLATE" \
  --capabilities CAPABILITY_IAM \
  --parameters "${params[@]}" 2>&1)"
rc=$?
set -e

if [ $rc -ne 0 ]; then
  if echo "$out" | grep -q "No updates are to be performed"; then
    echo "  no changes needed"
  else
    echo "$out" >&2
    echo
    echo "If this is an authorization failure, deploy/aws-static/iam-policy.json"
    echo "lists the permissions this stack needs. An account administrator can"
    echo "attach it to your IAM user."
    exit 1
  fi
else
  echo "$out"
  log "Waiting for $wait_for (about 15 minutes — CloudFront propagation)"
  if ! aws cloudformation wait "$wait_for" --stack-name "$STACK" --region "$REGION"; then
    echo
    echo "Stack did not reach a healthy state. Most recent failure reasons:"
    aws cloudformation describe-stack-events --stack-name "$STACK" --region "$REGION" \
      --query 'StackEvents[?ResourceStatus==`CREATE_FAILED`||ResourceStatus==`UPDATE_FAILED`].[LogicalResourceId,ResourceStatusReason]' \
      --output table | head -30
    exit 1
  fi
fi

log "Stack outputs"
aws cloudformation describe-stacks --stack-name "$STACK" --region "$REGION" \
  --query 'Stacks[0].Outputs[].[OutputKey,OutputValue]' --output table

cat <<EOF

Infrastructure is up but empty. Put the site in it with:

  ./deploy/aws-static/deploy.sh
EOF
