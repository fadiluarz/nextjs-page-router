/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    WC_KEY: process.env.WC_KEY,
    WC_SECRET: process.env.WC_SECRET,
  },
  images: {
    domains: [
      "cdn-icons-png.flaticon.com",
      "midozbeauty.com",
      "png.pngtree.com",
      "cdn.shopify.com",
    ],
  },
};

export default nextConfig;
