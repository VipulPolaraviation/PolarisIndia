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

  ...(isStatic
    ? {
        output: "export",
        // No image optimiser on static hosting; the source files are already
        // sized for their slots.
        images: { unoptimized: true },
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
