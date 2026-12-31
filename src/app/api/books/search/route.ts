import { NextRequest, NextResponse } from "next/server";

type OpenLibraryDoc = {
  key?: string;
  title?: string;
  author_name?: string[];
  first_publish_year?: number;
  cover_i?: number;
  edition_count?: number;
};

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("q")?.trim().slice(0, 120) ?? "";
  if (query.length < 2) return NextResponse.json({ books: [] });

  const url = new URL("https://openlibrary.org/search.json");
  url.searchParams.set("q", query);
  url.searchParams.set("limit", "8");
  url.searchParams.set("fields", "key,title,author_name,first_publish_year,cover_i,edition_count");

  try {
    const response = await fetch(url, {
      headers: { "User-Agent": "Archivara/1.0 (international digital library)" },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(7000),
    });
    if (!response.ok) {
      return NextResponse.json({ books: [], sourceAvailable: false }, { status: 200 });
    }
    const data = (await response.json()) as { docs?: OpenLibraryDoc[] };
    const books = (data.docs ?? []).slice(0, 8).map((book) => {
      const sourcePath = typeof book.key === "string" && book.key.startsWith("/works/") && book.key.endsWith("W") ? book.key : null;
      const coverId = Number.isInteger(book.cover_i) && (book.cover_i ?? 0) > 0 ? book.cover_i : null;
      return {
        key: sourcePath ?? "",
        title: book.title ?? "Untitled work",
        authors: (book.author_name ?? []).slice(0, 3),
        year: book.first_publish_year ?? null,
        editionCount: book.edition_count ?? 0,
        coverUrl: coverId ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg` : null,
        sourceUrl: sourcePath ? `https://openlibrary.org${sourcePath}` : "https://openlibrary.org",
      };
    });
    return NextResponse.json({ books, sourceAvailable: true }, {
      headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" },
    });
  } catch {
    return NextResponse.json({ books: [], sourceAvailable: false }, { status: 200 });
  }
}
