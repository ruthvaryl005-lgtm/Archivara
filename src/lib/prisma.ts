import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

const globalForPrisma = globalThis as unknown as {
  archivaraPrisma?: PrismaClient;
  archivaraPool?: Pool;
};

export const databaseConfigured = Boolean(process.env.DATABASE_URL);

const pool = databaseConfigured
  ? globalForPrisma.archivaraPool ?? new Pool({
      connectionString: process.env.DATABASE_URL,
      max: 5,
      connectionTimeoutMillis: 5000,
      idleTimeoutMillis: 30000,
    })
  : null;

const adapter = pool ? new PrismaPg(pool) : null;

export const prisma = adapter
  ? globalForPrisma.archivaraPrisma ?? new PrismaClient({ adapter })
  : null;

if (process.env.NODE_ENV !== "production") {
  if (pool) globalForPrisma.archivaraPool = pool;
  if (prisma) globalForPrisma.archivaraPrisma = prisma;
}
