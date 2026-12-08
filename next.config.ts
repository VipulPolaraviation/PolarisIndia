import type { NextConfig } from "next";

/**
 * Two build targets share this config.
 *
 * Default (`next dev` / `next build`) runs as a Node app: the /api routes work,
 * and next/image optimises on demand.
 *
 * BUILD_TARGET=static (`npm run build:static`) exports plain HTML into out/ for
 * cPanel/Apache hosting. There is no Node server there, so image optimisation
 * is off and the contact form posts to a PHP endpoint instead — see
 * scripts/build-static.mjs and deploy/cpanel/.
 */
const isStatic = process.env.BUILD_TARGET === "static";

const nextConfig: NextConfig = {
  devIndicators: false,

  /**
   * Pre-built responsive images, on both targets so dev matches production.
   *
   * The static export has no optimiser. It used to set
   * `images: { unoptimized: true }`, which also suppresses the `srcset`: every
   * screen got the same single file, so a phone downloaded the desktop picture
   * and a 2560px display upscaled it. There is no one width that is right for
   * both.
   *
   * scripts/build-image-variants.mjs renders each photograph at the widths
   * below and src/lib/image-loader.ts points each srcset entry at the matching
   * file. Keep these two lists in step with LADDER in that script — the loader
   * is only ever called with widths drawn from them.
   */
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    deviceSizes: [640, 828, 1080, 1280, 1600, 1920, 2560],
    imageSizes: [256, 384, 512],
  },

  ...(isStatic
    ? {
        output: "export",
        // NOTE: do not add `distDir` here. Under `output: "export"` distDir is
        // the *output* directory, not a private build cache — setting it to
        // ".next-static" put the exported HTML there and left out/ missing.
        // The stale-route-types problem it was meant to solve is handled in
        // scripts/build-s3.mjs instead.
        //
        // Apache serves /about-us from about-us.html via .htaccess, so keep the
        // URLs extension-less rather than switching to trailing slashes.
        trailingSlash: false,
      }
    : {
        // The contact route reads the logo off disk to inline it in the enquiry
        // email, so that file must ship with the function bundle.
        outputFileTracingIncludes: {
          "/api/contact": ["./public/logo/polaris_lockup_email.png"],
        },
      }),
};

export default nextConfig;
