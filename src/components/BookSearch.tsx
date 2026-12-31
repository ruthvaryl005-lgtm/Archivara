"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type BookSuggestion = {
  key: string; title: string; authors: string[]; year: number | null;
  editionCount: number; coverUrl: string | null; sourceUrl: string;
  provider: "Open Library" | "Google Books"; description: string | null;
  subjects: string[]; language: string | null; publisher: string | null; isbn: string | null;
};
type SearchResponse = {
  books?: BookSuggestion[];
  sourceAvailable?: boolean;
  providers?: { openLibrary?: boolean; googleBooks?: boolean };
};
type Props = { initialQuery?: string };

export default function BookSearch({ initialQuery = "" }: Props) {
  const [query, setQuery] = useState(initialQuery);
  const [books, setBooks] = useState<BookSuggestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [sourceAvailable, setSourceAvailable] = useState(true);
  const [providers, setProviders] = useState({ openLibrary: false, googleBooks: false });

  useEffect(() => {
    const clean = query.trim();
    if (clean.length < 2) return;
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      try {
        const response = await fetch(`/api/books/search?q=${encodeURIComponent(clean)}`, {
          signal: controller.signal,
          headers: { Accept: "application/json" },
        });
        if (!response.ok) throw new Error("External catalogues unavailable");
        const data = await response.json() as SearchResponse;
        if (!controller.signal.aborted) {
          setBooks(Array.isArray(data.books) ? data.books : []);
          setProviders({
            openLibrary: data.providers?.openLibrary === true,
            googleBooks: data.providers?.googleBooks === true,
          });
          setSourceAvailable(data.sourceAvailable !== false);
          setSearched(true);
        }
      } catch {
        if (!controller.signal.aborted) {
          setBooks([]);
          setProviders({ openLibrary: false, googleBooks: false });
          setSourceAvailable(false);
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

  function handleQueryChange(value: string) {
    setQuery(value);
    setBooks([]);
    setSearched(false);
    setSourceAvailable(true);
    setProviders({ openLibrary: false, googleBooks: false });
    setLoading(value.trim().length >= 2);
  }

  return (
    <div className="bookSearchField">
      <label htmlFor="book-cover-search">Search international book catalogues</label>
      <input
        id="book-cover-search"
        className="bookSearchInput"
        type="search"
        dir="auto"
        name="q"
        value={query}
        onChange={event => handleQueryChange(event.target.value)}
        maxLength={120}
        placeholder="Type a title, author, ISBN or topic in any supported script…"
        autoComplete="off"
        aria-controls="book-typeahead-results"
        aria-expanded={loading || searched}
        aria-describedby="book-search-help"
      />
      <p className="bookSearchHint" id="book-search-help">
        Suggestions appear as you type. Search original-language titles, author names, ISBNs or subjects across Open Library and Google Books.
      </p>
      <div id="book-typeahead-results" className="bookTypeahead" aria-live="polite">
        {query.trim().length < 2 && (
          <p className="bookSearchPrompt">Start with at least two characters to see live book suggestions.</p>
        )}
        {query.trim().length >= 2 && loading && (
          <p className="bookSearchStatus" role="status">Searching Open Library and Google Books…</p>
        )}
        {query.trim().length >= 2 && !loading && searched && books.length === 0 && (
          <p className="bookSearchStatus" role="status">
            {sourceAvailable
              ? "No matching external records found. Try an original title, author, ISBN or alternate spelling."
              : "External catalogues are temporarily unavailable. Your Archivara library remains available."}
          </p>
        )}
        {books.length > 0 && (
          <>
            <div className="bookProviderStatus" aria-label="Catalogue sources">
              {providers.openLibrary && <span>Open Library</span>}
              {providers.googleBooks && <span>Google Books</span>}
              <small>{books.length} suggestions · External records, not Archivara editions</small>
            </div>
            <div className="bookSuggestionGrid">
              {books.map(book => (
                <article className="bookSuggestion" key={book.key}>
                  <a className="bookCoverLink" href={book.sourceUrl} target="_blank" rel="noopener noreferrer" aria-label={`View ${book.title} at ${book.provider}`}>
                    {book.coverUrl
                      ? <Image className="bookCover" src={book.coverUrl} alt={`Cover of ${book.title}`} width={400} height={600} unoptimized />
                      : <span className="bookCoverMissing"><span aria-hidden="true">✧</span><small>Cover unavailable</small></span>}
                  </a>
                  <div className="bookSuggestionInfo">
                    <h3 dir="auto"><a href={book.sourceUrl} target="_blank" rel="noopener noreferrer">{book.title}</a></h3>
                    <p dir="auto">{book.authors.join(", ") || "Author not listed"}</p>
                    <div className="bookMetadata">
                      {book.year && <span>{book.year}</span>}
                      {book.publisher && <span>{book.publisher}</span>}
                      {book.language && <span>Language: {book.language}</span>}
                      {book.editionCount > 0 && <span>{book.editionCount} recorded editions</span>}
                      {book.isbn && <span>ISBN: {book.isbn}</span>}
                    </div>
                    {book.description && <p className="bookDescription" dir="auto">{book.description}</p>}
                    {book.subjects.length > 0 && <p className="bookSubjects" dir="auto">{book.subjects.join(" · ")}</p>}
                    <small>External record · {book.provider}</small>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
