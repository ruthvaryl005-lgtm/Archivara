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

type Props = { initialQuery?: string };

export default function BookSearch({ initialQuery = "" }: Props) {
  const [query, setQuery] = useState(initialQuery);
  const [books, setBooks] = useState<BookSuggestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    const clean = query.trim();
    if (clean.length < 2) return;

    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setLoading(true);
      setBooks([]);
      setSearched(false);
      try {
        const response = await fetch(`/api/books/search?q=${encodeURIComponent(clean)}`, {
          signal: controller.signal,
          headers: { Accept: "application/json" },
        });
        if (!response.ok) throw new Error("Book search is temporarily unavailable");
        const data = await response.json() as { books?: BookSuggestion[]; sourceAvailable?: boolean };
        if (!controller.signal.aborted) {
          setBooks(Array.isArray(data.books) ? data.books : []);
          setSearched(true);
        }
      } catch {
        if (!controller.signal.aborted) {
          setBooks([]);
          setSearched(true);
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }, 180);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  return (
    <div className="bookSearchField">
      <label htmlFor="book-cover-search">Search title, author or topic
        <input
          id="book-cover-search"
          className="bookSearchInput"
          type="search"
          name="q"
          value={query}
          onChange={(event) => {
            setBooks([]);
            setSearched(false);
            setLoading(false);
            setQuery(event.target.value);
          }}
          maxLength={120}
          placeholder="Start typing a book or author…"
          autoComplete="off"
          aria-controls="book-typeahead-results"
          aria-expanded={books.length > 0 || loading}
        />
      </label>
      <div id="book-typeahead-results" className="bookTypeahead" aria-live="polite">
        {query.trim().length >= 2 && loading && <p className="bookSearchStatus" role="status">Searching book collections…</p>}
        {query.trim().length >= 2 && !loading && searched && books.length === 0 && (
          <p className="bookSearchStatus">No suggestions found. Try another title or spelling.</p>
        )}
        {books.length > 0 && (
          <div className="bookSuggestionGrid">
            {books.map((book) => (
              <article className="bookSuggestion" key={book.key || `${book.title}-${book.year ?? "unknown"}`}>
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
                  <small>Book record: Open Library</small>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
