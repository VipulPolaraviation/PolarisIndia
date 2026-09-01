import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Contact Us was merged into About Us. Old links and bookmarks land on
      // the contact section rather than a 404.
      {
        source: "/contact-us",
        destination: "/about-us#contact",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
