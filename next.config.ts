import path from "path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.join(__dirname),
  },
  images: {
    // Capped at 1200: logo.png is 1804px and Next's WebP encoder drops its
    // alpha channel at/above native width. Nothing on the site needs >1200px.
    deviceSizes: [640, 750, 828, 1080, 1200],
  },
};

export default nextConfig;
