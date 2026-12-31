import { Prisma } from "@prisma/client";
import { categories as previewCategories, languages as previewLanguages, works as previewWorks, type Work } from "@/lib/catalog";
import { databaseConfigured, prisma } from "@/lib/prisma";

export type LanguageOption = {
  tag: string;
  name: string;
  nativeName: string | null;
  direction: "LTR" | "RTL";
};

export type CatalogueFilters = {
  query?: string;
  language?: string;
  category?: string;
};

const previewLanguageOptions: LanguageOption[] = previewLanguages.map((name) => ({
  tag: name,
  name,
  nativeName: null,
  direction: name === "Arabic" ? "RTL" : "LTR",
}));

function filterPreview(filters: CatalogueFilters): Work[] {
  const query = filters.query?.trim().toLocaleLowerCase() ?? "";
  return previewWorks.filter((work) =>
    (!query || [work.title, work.author, work.description].join(" ").toLocaleLowerCase().includes(query)) &&
    (!filters.language || work.language === filters.language) &&
    (!filters.category || work.category === filters.category)
  );
}

export async function getCatalogue(filters: CatalogueFilters = {}): Promise<Work[]> {
  if (!databaseConfigured || !prisma) return filterPreview(filters);

  const where: Prisma.WorkWhereInput = {
    status: "PUBLISHED",
    editions: { some: { status: "PUBLISHED", ...(filters.language ? { languageTag: filters.language } : {}) } },
    ...(filters.category ? { category: filters.category } : {}),
    ...(filters.query ? {
      OR: [
        { title: { contains: filters.query, mode: "insensitive" } },
        { originalTitle: { contains: filters.query, mode: "insensitive" } },
        { description: { contains: filters.query, mode: "insensitive" } },
        { credits: { some: { contributor: { name: { contains: filters.query, mode: "insensitive" } } } } },
        { editions: { some: { title: { contains: filters.query, mode: "insensitive" }, status: "PUBLISHED" } } },
      ],
    } : {}),
  };

  const records = await prisma.work.findMany({
    where,
    orderBy: { title: "asc" },
    take: 100,
    include: {
      credits: { where: { role: "AUTHOR" }, include: { contributor: true } },
      editions: {
        where: { status: "PUBLISHED", ...(filters.language ? { languageTag: filters.language } : {}) },
        include: { language: true, rights: true },
        orderBy: { createdAt: "asc" },
        take: 1,
      },
    },
  });

  return records.flatMap((record) => {
    const edition = record.editions[0];
    if (!edition) return [];
    return [{
      slug: record.slug,
      title: edition.title || record.title,
      author: record.credits.map((credit) => credit.contributor.name).join(", ") || "Contributor information unavailable",
      language: edition.language.name,
      category: record.category,
      description: record.description ?? edition.summary ?? "No description has been added yet.",
      rights: edition.rights?.status ?? "Rights status unverified",
      coverUrl: edition.coverUrl,
      coverSourceUrl: edition.coverSourceUrl,
    }];
  });
}

export async function getLanguageOptions(): Promise<LanguageOption[]> {
  if (!databaseConfigured || !prisma) return previewLanguageOptions;
  const records = await prisma.language.findMany({
    where: { isActive: true },
    orderBy: { name: "asc" },
    select: { tag: true, name: true, nativeName: true, direction: true },
  });
  return records;
}

export async function getCategoryOptions(): Promise<string[]> {
  if (!databaseConfigured || !prisma) return previewCategories;
  const records = await prisma.work.findMany({
    where: { status: "PUBLISHED" },
    distinct: ["category"],
    orderBy: { category: "asc" },
    select: { category: true },
  });
  return records.map((record) => record.category);
}

export async function getWorkBySlug(slug: string): Promise<Work | null> {
  if (!databaseConfigured || !prisma) return previewWorks.find((work) => work.slug === slug) ?? null;
  const record = await prisma.work.findFirst({
    where: { slug, status: "PUBLISHED" },
    include: {
      credits: { where: { role: "AUTHOR" }, include: { contributor: true } },
      editions: {
        where: { status: "PUBLISHED" },
        include: { language: true, rights: true },
        orderBy: { createdAt: "asc" },
        take: 1,
      },
    },
  });
  const edition = record?.editions[0];
  if (!record || !edition) return null;
  return {
    slug: record.slug,
    title: edition.title || record.title,
    author: record.credits.map((credit) => credit.contributor.name).join(", ") || "Contributor information unavailable",
    language: edition.language.name,
    category: record.category,
    description: record.description ?? edition.summary ?? "No description has been added yet.",
    rights: edition.rights?.status ?? "Rights status unverified",
    coverUrl: edition.coverUrl,
    coverSourceUrl: edition.coverSourceUrl,
  };
}
