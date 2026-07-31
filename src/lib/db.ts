import { PrismaClient } from "@prisma/client";

export const isDatabaseConfigured = Boolean(process.env.DATABASE_URL);

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

// Keep local fallback pages usable when no database is configured.
// This also prevents Prisma from loading an incompatible native engine during preview.
export const db = (
  isDatabaseConfigured
    ? (globalForPrisma.prisma ??
      new PrismaClient({
        log:
          process.env.NODE_ENV === "development"
            ? ["error", "warn"]
            : ["error"],
      }))
    : undefined
) as PrismaClient;

if (isDatabaseConfigured && process.env.NODE_ENV !== "production")
  globalForPrisma.prisma = db;
