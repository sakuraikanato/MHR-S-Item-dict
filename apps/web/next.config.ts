import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@mhr/types", "@mhr/validation"],
};

export default nextConfig;
