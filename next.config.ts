import type { NextConfig } from "next";
import { sqlite3 } from "sqlite3";
import { PrismaClient } from "@prisma/client";


const nextConfig: NextConfig = {
  serverExternalPackages: ['@sqlite/sqlite3', 'sqlite3', '@prisma/client',],
};

export default nextConfig;
