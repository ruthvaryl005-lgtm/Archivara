import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter: new PrismaPg(pool) });

const languages = [
  { tag: "en", name: "English", nativeName: "English", script: "Latn", direction: "LTR" as const },
  { tag: "sw", name: "Swahili", nativeName: "Kiswahili", script: "Latn", direction: "LTR" as const },
  { tag: "ar", name: "Arabic", nativeName: "العربية", script: "Arab", direction: "RTL" as const },
  { tag: "zh-Hans", name: "Chinese (Simplified)", nativeName: "简体中文", script: "Hans", direction: "LTR" as const },
  { tag: "zh-Hant", name: "Chinese (Traditional)", nativeName: "繁體中文", script: "Hant", direction: "LTR" as const },
  { tag: "fr", name: "French", nativeName: "Français", script: "Latn", direction: "LTR" as const },
  { tag: "es", name: "Spanish", nativeName: "Español", script: "Latn", direction: "LTR" as const },
  { tag: "de", name: "German", nativeName: "Deutsch", script: "Latn", direction: "LTR" as const },
  { tag: "ja", name: "Japanese", nativeName: "日本語", script: "Jpan", direction: "LTR" as const },
  { tag: "pt", name: "Portuguese", nativeName: "Português", script: "Latn", direction: "LTR" as const },
  { tag: "hi", name: "Hindi", nativeName: "हिन्दी", script: "Deva", direction: "LTR" as const },
];

async function main() {
  for (const language of languages) {
    await prisma.language.upsert({
      where: { tag: language.tag },
      update: language,
      create: language,
    });
  }
  console.log(`Seeded ${languages.length} starter language records. Add further BCP 47 tags as the registry expands.`);
}

main()
  .catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
