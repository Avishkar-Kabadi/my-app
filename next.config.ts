import type { NextConfig } from "next";
import { sqlite3 } from "sqlite3";

const nextConfig: NextConfig = {
  serverExternalPackages: ['@sqlite/sqlite3',],
};

export default nextConfig;
