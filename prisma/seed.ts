import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";
import { languageRegistry } from "../src/lib/language-registry";

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter: new PrismaPg(pool) });

async function main() {
  for (const language of languageRegistry) {
    await prisma.language.upsert({
      where: { tag: language.tag },
      update: language,
      create: language,
    });
  }
  console.log(`Seeded ${languageRegistry.length} language records in the Archivara registry.`);
}

main()
  .catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
