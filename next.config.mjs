/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    optimizePackageImports: ["@/components", "@/lib", "@/data"],
  },
};

export default nextConfig;
