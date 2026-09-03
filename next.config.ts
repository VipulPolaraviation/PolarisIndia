import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The contact route reads the logo off disk to inline it in the enquiry
  // email, so that file must ship with the function bundle.
  outputFileTracingIncludes: {
    "/api/contact": ["./public/logo/polaris_lockup_email.png"],
  },
};

export default nextConfig;
