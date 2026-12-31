import { NextRequest, NextResponse } from "next/server";

type OpenLibraryDoc = {
  key?: string; title?: string; author_name?: string[]; first_publish_year?: number;
  cover_i?: number; edition_count?: number; publisher?: string[]; isbn?: string[];
  language?: string[]; subject?: string[]; first_sentence?: string | string[];
};
type GoogleBook = {
  id?: string;
  volumeInfo?: {
    title?: string; authors?: string[]; publishedDate?: string;
    imageLinks?: { thumbnail?: string; smallThumbnail?: string };
    infoLink?: string; description?: string; categories?: string[];
    language?: string; publisher?: string; industryIdentifiers?: Array<{ identifier?: string }>;
  };
};
type Suggestion = {
  key: string; title: string; authors: string[]; year: number | null;
  editionCount: number; coverUrl: string | null; sourceUrl: string;
  provider: "Open Library" | "Google Books"; description: string | null;
  subjects: string[]; language: string | null; publisher: string | null; isbn: string | null;
};

function cleanText(value: unknown, fallback: string): string {
  return typeof value === "string" && value.trim() ? value.trim().slice(0, 500) : fallback;
}
function cleanList(values: unknown, limit = 4): string[] {
  return Array.isArray(values) ? values.filter((value): value is string => typeof value === "string" && value.trim().length > 0).slice(0, limit).map(value => value.trim().slice(0, 120)) : [];
}
function secureImage(value: string | null | undefined): string | null {
  if (!value) return null;
  try {
    const url = new URL(value.replace(/^http:/, "https:"));
    return url.protocol === "https:" && ["books.google.com", "books.googleusercontent.com"].includes(url.hostname) ? url.toString() : null;
  } catch { return null; }
}
function normalizeOpenLibrary(docs: OpenLibraryDoc[]): Suggestion[] {
  return docs.map(book => {
    const sourcePath = typeof book.key === "string" && /^\/works\/OL\d+W$/.test(book.key) ? book.key : null;
    const coverId = Number.isInteger(book.cover_i) && (book.cover_i ?? 0) > 0 ? book.cover_i : null;
    const sentence = Array.isArray(book.first_sentence) ? book.first_sentence[0] : book.first_sentence;
    return {
      key: sourcePath ?? `open-${cleanText(book.title, "untitled").toLowerCase()}`,
      title: cleanText(book.title, "Untitled work"), authors: cleanList(book.author_name, 3),
      year: Number.isInteger(book.first_publish_year) ? book.first_publish_year ?? null : null,
      editionCount: Number.isInteger(book.edition_count) ? book.edition_count ?? 0 : 0,
      coverUrl: coverId ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg` : null,
      sourceUrl: sourcePath ? `https://openlibrary.org${sourcePath}` : "https://openlibrary.org",
      provider: "Open Library", description: typeof sentence === "string" ? sentence.slice(0, 500) : null,
      subjects: cleanList(book.subject, 4), language: cleanList(book.language, 1)[0] ?? null,
      publisher: cleanList(book.publisher, 1)[0] ?? null, isbn: cleanList(book.isbn, 1)[0] ?? null,
    };
  });
}
function normalizeGoogleBooks(items: GoogleBook[]): Suggestion[] {
  return items.map(book => {
    const info = book.volumeInfo ?? {};
    const date = info.publishedDate?.match(/^\d{4}/)?.[0];
    const rawLink = info.infoLink;
    let sourceUrl = "https://books.google.com";
    if (typeof rawLink === "string") {
      try { const url = new URL(rawLink); if (url.protocol === "https:" && url.hostname === "books.google.com") sourceUrl = url.toString(); } catch { /* Keep safe fallback. */ }
    }
    return {
      key: book.id ? `google-${book.id}` : `google-${cleanText(info.title, "untitled").toLowerCase()}`,
      title: cleanText(info.title, "Untitled work"), authors: cleanList(info.authors, 3),
      year: date ? Number(date) : null, editionCount: 0,
      coverUrl: secureImage(info.imageLinks?.thumbnail ?? info.imageLinks?.smallThumbnail),
      sourceUrl, provider: "Google Books",
      description: typeof info.description === "string" ? info.description.slice(0, 500) : null,
      subjects: cleanList(info.categories, 4), language: info.language ?? null,
      publisher: info.publisher ?? null,
      isbn: info.industryIdentifiers?.find(item => item.identifier)?.identifier ?? null,
    };
  });
}

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("q")?.trim().slice(0, 120) ?? "";
  if (query.length < 2) return NextResponse.json({ books: [], sourceAvailable: true });
  const compactIsbn = query.replace(/[\s-]/g, "");
  const isIsbn = /^(?:\d{9}[\dXx]|\d{13})$/.test(compactIsbn);
  const providerQuery = isIsbn ? `isbn:${compactIsbn}` : query;
  const openUrl = new URL("https://openlibrary.org/search.json");
  openUrl.searchParams.set("q", providerQuery);
  openUrl.searchParams.set("limit", "10");
  openUrl.searchParams.set("fields", "key,title,author_name,first_publish_year,cover_i,edition_count,publisher,isbn,language,subject,first_sentence");
  const googleUrl = new URL("https://www.googleapis.com/books/v1/volumes");
  googleUrl.searchParams.set("q", providerQuery);
  googleUrl.searchParams.set("maxResults", "10");
  googleUrl.searchParams.set("printType", "books");
  const requestOptions = {
    headers: { "User-Agent": "Archivara/1.0 (international digital library)" },
    next: { revalidate: 3600 }, signal: AbortSignal.timeout(8000),
  } as const;
  const [openResult, googleResult] = await Promise.allSettled([fetch(openUrl, requestOptions), fetch(googleUrl, requestOptions)]);
  let openBooks: Suggestion[] = [];
  let googleBooks: Suggestion[] = [];
  if (openResult.status === "fulfilled" && openResult.value.ok) {
    try { const data = await openResult.value.json() as { docs?: OpenLibraryDoc[] }; openBooks = normalizeOpenLibrary(Array.isArray(data.docs) ? data.docs : []); } catch { /* Isolate provider failures. */ }
  }
  if (googleResult.status === "fulfilled" && googleResult.value.ok) {
    try { const data = await googleResult.value.json() as { items?: GoogleBook[] }; googleBooks = normalizeGoogleBooks(Array.isArray(data.items) ? data.items : []); } catch { /* Isolate provider failures. */ }
  }
  const seen = new Set<string>();
  const books = [...openBooks, ...googleBooks].filter(book => {
    const identity = `${book.title.normalize("NFKC").toLocaleLowerCase()}|${book.authors[0]?.normalize("NFKC").toLocaleLowerCase() ?? ""}`;
    if (seen.has(identity)) return false;
    seen.add(identity); return true;
  }).slice(0, 16);
  const providers = {
    openLibrary: openResult.status === "fulfilled" && openResult.value.ok,
    googleBooks: googleResult.status === "fulfilled" && googleResult.value.ok,
  };
  return NextResponse.json({
    books, providers, sourceAvailable: providers.openLibrary || providers.googleBooks,
  }, { headers: { "Cache-Control": "public, s-maxage=1800, stale-while-revalidate=86400" } });
}
