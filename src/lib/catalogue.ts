import { Prisma } from "@prisma/client";
import { categories as previewCategories, works as previewWorks, type Work } from "@/lib/catalog";
import { databaseConfigured, prisma } from "@/lib/prisma";
import { languageRegistry } from "@/lib/language-registry";
import { fetchGutenbergChapters } from "@/lib/gutenberg";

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

const previewLanguageOptions: LanguageOption[] = languageRegistry;

function filterPreview(filters: CatalogueFilters): Work[] {
  const query = filters.query?.trim().toLocaleLowerCase() ?? "";
  return previewWorks.filter((work) =>
    (!query || [work.title, work.author, work.description].join(" ").toLocaleLowerCase().includes(query)) &&
    (!filters.language || work.language === filters.language) &&
    (!filters.category || work.category === filters.category)
  );
}

function reportCatalogueFallback(area: string) {
  console.error(`[Archivara] Database unavailable while loading ${area}; serving preview catalogue.`);
}

function mapWork(record: {
  slug: string;
  title: string;
  description: string | null;
  category: string;
  credits: { contributor: { name: string } }[];
  editions: {
    title: string;
    language: { name: string };
    rights: { status: string; licenseUrl: string | null; evidenceUrl: string | null; verifiedAt: Date | null } | null;
    coverUrl: string | null;
    coverSourceUrl: string | null;
    priceCents: number | null;
    currency: string;
    chapters?: { position: number; title: string | null; text: string | null }[];
  }[];
  learningResources: {
    id: string;
    type: "AUDIO_NARRATION" | "EXPLAINER_VIDEO" | "AUDIO_OVERVIEW" | "STUDY_GUIDE";
    title: string;
    description: string | null;
    url: string;
    languageTag: string | null;
    transcript: string | null;
    captionsUrl: string | null;
    durationSeconds: number | null;
  }[];
}): Work {
  const edition = record.editions[0];
  const rights = edition?.rights;
  const rightsEvidenceVerified = !!rights?.verifiedAt && (
    (rights.status === "PUBLIC_DOMAIN" && !!rights.evidenceUrl) ||
    (rights.status === "OPEN_LICENSE" && !!rights.licenseUrl) ||
    (rights.status === "PERMISSION_GRANTED" && !!rights.evidenceUrl)
  );
  return {
    slug: record.slug,
    title: edition?.title || record.title,
    author: record.credits.map((credit) => credit.contributor.name).join(", ") || "Contributor information unavailable",
    language: edition?.language.name ?? "Language not recorded",
    category: record.category,
    description: record.description ?? "No description has been added yet.",
    rights: rights?.status ?? "Rights status unverified",
    coverUrl: edition?.coverUrl,
    coverSourceUrl: edition?.coverSourceUrl,
    priceCents: edition?.priceCents,
    currency: edition?.currency,
    resources: record.learningResources,
    chapters: rightsEvidenceVerified ? edition?.chapters?.filter((chapter): chapter is { position: number; title: string | null; text: string } => !!chapter.text?.trim()) : [],
  };
}

const publishedEditionInclude = {
  where: { status: "PUBLISHED" as const },
  include: { language: true, rights: true },
  orderBy: { createdAt: "asc" as const },
  take: 1,
};

const readerEditionInclude = {
  where: { status: "PUBLISHED" as const },
  include: {
    language: true,
    rights: true,
    chapters: { orderBy: { position: "asc" as const } },
  },
  orderBy: { createdAt: "asc" as const },
  take: 1,
};

const approvedLearningResources = {
  where: { status: "PUBLISHED" as const, rightsVerified: true },
  orderBy: { sortOrder: "asc" as const },
};

export async function getCatalogue(filters: CatalogueFilters = {}): Promise<Work[]> {
  if (!databaseConfigured || !prisma) return filterPreview(filters);
  try {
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
        editions: publishedEditionInclude,
        learningResources: approvedLearningResources,
      },
    });
    return records.map(mapWork);
  } catch {
    reportCatalogueFallback("the library");
    return filterPreview(filters);
  }
}

export async function getLanguageOptions(): Promise<LanguageOption[]> {
  if (!databaseConfigured || !prisma) return previewLanguageOptions;
  try {
    return await prisma.language.findMany({
      where: { isActive: true },
      orderBy: { name: "asc" },
      select: { tag: true, name: true, nativeName: true, direction: true },
    });
  } catch {
    reportCatalogueFallback("languages");
    return previewLanguageOptions;
  }
}

export async function getCategoryOptions(): Promise<string[]> {
  if (!databaseConfigured || !prisma) return previewCategories;
  try {
    const records = await prisma.work.findMany({
      where: { status: "PUBLISHED" },
      distinct: ["category"],
      orderBy: { category: "asc" },
      select: { category: true },
    });
    return [...new Set([...previewCategories, ...records.map((record) => record.category)])].sort((a, b) => a.localeCompare(b));
  } catch {
    reportCatalogueFallback("categories");
    return previewCategories;
  }
}

export async function getWorkBySlug(slug: string): Promise<Work | null> {
  const preview = previewWorks.find((work) => work.slug === slug) ?? null;
  if (!databaseConfigured || !prisma) {
    if (preview?.gutenbergId && !preview.chapters?.length) {
      const chapters = await fetchGutenbergChapters(preview.gutenbergId);
      if (chapters.length > 0) return { ...preview, chapters };
    }
    return preview;
  }
  try {
    const record = await prisma.work.findFirst({
      where: { slug, status: "PUBLISHED" },
      include: {
        credits: { where: { role: "AUTHOR" }, include: { contributor: true } },
        editions: readerEditionInclude,
        learningResources: approvedLearningResources,
      },
    });
    if (!record || !record.editions.length) return null;
    return mapWork(record);
  } catch {
    reportCatalogueFallback("the selected work");
    return preview;
  }
}
