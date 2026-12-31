"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";

type BookSuggestion = {
  key: string;
  title: string;
  authors: string[];
  year: number | null;
  editionCount: number;
  coverUrl: string | null;
  sourceUrl: string;
};

export default function BookSearch() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState<BookSuggestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    const clean = query.trim();
    if (clean.length < 2) return;
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setLoading(true);
      try {
        const response = await fetch(`/api/books/search?q=${encodeURIComponent(clean)}`, { signal: controller.signal });
        const data = await response.json() as { books?: BookSuggestion[] };
        setBooks(data.books ?? []);
        setSearched(true);
      } catch {
        if (!controller.signal.aborted) {
          setBooks([]);
          setSearched(true);
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }, 300);
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  return (
    <section className="bookDiscovery" aria-labelledby="book-discovery-title">
      <div className="bookDiscoveryHeading">
        <p className="eyebrow">✧ VISUAL BOOK DISCOVERY</p>
        <h2 id="book-discovery-title">Find your next read.</h2>
        <p>Search international book records and preview available cover artwork.</p>
      </div>
      <label className="bookSearchLabel" htmlFor="book-cover-search">Search by book title or author</label>
      <input
        id="book-cover-search"
        className="bookSearchInput"
        type="search"
        value={query}
        onChange={(event) => {
          const nextQuery = event.target.value;
          setQuery(nextQuery);
          if (nextQuery.trim().length < 2) {
            setBooks([]);
            setSearched(false);
            setLoading(false);
          }
        }}
        maxLength={120}
        placeholder="Try a title, author or subject…"
        autoComplete="off"
      />
      {loading && <p className="bookSearchStatus" role="status">Finding book suggestions…</p>}
      {!loading && searched && books.length === 0 && <p className="bookSearchStatus">No suggestions found right now. Try another spelling or title.</p>}
      {books.length > 0 && (
        <>
          <p className="bookSearchStatus" aria-live="polite">{books.length} suggestions from Open Library</p>
          <div className="bookSuggestionGrid">
            {books.map((book) => (
              <article className="bookSuggestion" key={book.key || book.title}>
                <Link className="bookCoverLink" href={book.sourceUrl} target="_blank" rel="noreferrer" aria-label={`View ${book.title} at Open Library`}>
                  {book.coverUrl ? (
                    <Image className="bookCover" src={book.coverUrl} alt={`Cover of ${book.title}`} width={400} height={600} unoptimized />
                  ) : (
                    <span className="bookCoverMissing"><span aria-hidden="true">✧</span><small>Cover unavailable</small></span>
                  )}
                </Link>
                <div className="bookSuggestionInfo">
                  <h3><Link href={book.sourceUrl} target="_blank" rel="noreferrer">{book.title}</Link></h3>
                  <p>{book.authors.join(", ") || "Author not listed"}</p>
                  {book.year && <span>{book.year}</span>}
                  {book.editionCount > 0 && <span>{book.editionCount} recorded editions</span>}
                  <small>Cover and bibliographic record: Open Library</small>
                </div>
              </article>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
