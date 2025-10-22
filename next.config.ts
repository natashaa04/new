import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: ["res.cloudinary.com"], // add your Cloudinary domain here
  },
  // You can add other Next.js config options here if needed
};

export default nextConfig;
