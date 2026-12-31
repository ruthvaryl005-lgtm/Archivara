import { NextRequest, NextResponse } from "next/server";

type OpenLibraryDoc = {
  key?: string;
  title?: string;
  author_name?: string[];
  first_publish_year?: number;
  cover_i?: number;
  edition_count?: number;
};

type GoogleBook = {
  id?: string;
  volumeInfo?: {
    title?: string;
    authors?: string[];
    publishedDate?: string;
    imageLinks?: { thumbnail?: string; smallThumbnail?: string };
    infoLink?: string;
  };
};

type Suggestion = {
  key: string;
  title: string;
  authors: string[];
  year: number | null;
  editionCount: number;
  coverUrl: string | null;
  sourceUrl: string;
  provider: "Open Library" | "Google Books";
};

function cleanText(value: unknown, fallback: string): string {
  return typeof value === "string" && value.trim() ? value.trim().slice(0, 240) : fallback;
}

function normalizeOpenLibrary(docs: OpenLibraryDoc[]): Suggestion[] {
  return docs.map((book) => {
    const sourcePath = typeof book.key === "string" && /^\/works\/OL\d+W$/.test(book.key) ? book.key : null;
    const coverId = Number.isInteger(book.cover_i) && (book.cover_i ?? 0) > 0 ? book.cover_i : null;
    return {
      key: sourcePath ?? `open-${cleanText(book.title, "untitled").toLowerCase()}`,
      title: cleanText(book.title, "Untitled work"),
      authors: (book.author_name ?? []).filter((name) => typeof name === "string").slice(0, 3),
      year: Number.isInteger(book.first_publish_year) ? book.first_publish_year ?? null : null,
      editionCount: Number.isInteger(book.edition_count) ? book.edition_count ?? 0 : 0,
      coverUrl: coverId ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg` : null,
      sourceUrl: sourcePath ? `https://openlibrary.org${sourcePath}` : "https://openlibrary.org",
      provider: "Open Library",
    };
  });
}

function normalizeGoogleBooks(items: GoogleBook[]): Suggestion[] {
  return items.map((book) => {
    const info = book.volumeInfo ?? {};
    const image = info.imageLinks?.thumbnail ?? info.imageLinks?.smallThumbnail ?? null;
    const date = info.publishedDate?.match(/^\d{4}/)?.[0];
    return {
      key: book.id ? `google-${book.id}` : `google-${cleanText(info.title, "untitled").toLowerCase()}`,
      title: cleanText(info.title, "Untitled work"),
      authors: (info.authors ?? []).filter((name) => typeof name === "string").slice(0, 3),
      year: date ? Number(date) : null,
      editionCount: 0,
      coverUrl: image?.replace(/^http:/, "https:") ?? null,
      sourceUrl: typeof info.infoLink === "string" && info.infoLink.startsWith("https://") ? info.infoLink : "https://books.google.com",
      provider: "Google Books",
    };
  });
}

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("q")?.trim().slice(0, 120) ?? "";
  if (query.length < 2) return NextResponse.json({ books: [], sourceAvailable: true });

  const openUrl = new URL("https://openlibrary.org/search.json");
  openUrl.searchParams.set("q", query);
  openUrl.searchParams.set("limit", "8");
  openUrl.searchParams.set("fields", "key,title,author_name,first_publish_year,cover_i,edition_count");

  const googleUrl = new URL("https://www.googleapis.com/books/v1/volumes");
  googleUrl.searchParams.set("q", query);
  googleUrl.searchParams.set("maxResults", "8");
  googleUrl.searchParams.set("printType", "books");

  const requestOptions = {
    headers: { "User-Agent": "Archivara/1.0 (international digital library)" },
    next: { revalidate: 3600 },
    signal: AbortSignal.timeout(8000),
  } as const;

  const [openResult, googleResult] = await Promise.allSettled([
    fetch(openUrl, requestOptions),
    fetch(googleUrl, requestOptions),
  ]);

  let openBooks: Suggestion[] = [];
  let googleBooks: Suggestion[] = [];
  if (openResult.status === "fulfilled" && openResult.value.ok) {
    try {
      const data = await openResult.value.json() as { docs?: OpenLibraryDoc[] };
      openBooks = normalizeOpenLibrary(Array.isArray(data.docs) ? data.docs : []);
    } catch { /* A failed provider must not block the other catalogue. */ }
  }
  if (googleResult.status === "fulfilled" && googleResult.value.ok) {
    try {
      const data = await googleResult.value.json() as { items?: GoogleBook[] };
      googleBooks = normalizeGoogleBooks(Array.isArray(data.items) ? data.items : []);
    } catch { /* A failed provider must not block the other catalogue. */ }
  }

  const seen = new Set<string>();
  const books = [...openBooks, ...googleBooks].filter((book) => {
    const identity = `${book.title.toLocaleLowerCase()}|${book.authors[0]?.toLocaleLowerCase() ?? ""}`;
    if (seen.has(identity)) return false;
    seen.add(identity);
    return true;
  }).slice(0, 12);

  return NextResponse.json({
    books,
    sourceAvailable: (openResult.status === "fulfilled" && openResult.value.ok) || (googleResult.status === "fulfilled" && googleResult.value.ok),
    providers: {
      openLibrary: openResult.status === "fulfilled" && openResult.value.ok,
      googleBooks: googleResult.status === "fulfilled" && googleResult.value.ok,
    },
  }, {
    headers: { "Cache-Control": "public, s-maxage=1800, stale-while-revalidate=86400" },
  });
}
