import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone", // Docker イメージ削減・Fly/Render 共通化
};

export default nextConfig;