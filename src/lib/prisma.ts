import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  archivaraPrisma?: PrismaClient;
};

export const databaseConfigured = Boolean(process.env.DATABASE_URL);

export const prisma = databaseConfigured
  ? globalForPrisma.archivaraPrisma ?? new PrismaClient()
  : null;

if (prisma && process.env.NODE_ENV !== "production") {
  globalForPrisma.archivaraPrisma = prisma;
}
