import Link from "next/link";
import BookSearch from "@/components/BookSearch";

export const metadata = {
  title: "External Book Catalogue | Archivara",
  description: "Discover bibliographic records from Open Library and Google Books across languages.",
};

export default function ExternalCataloguePage() {
  return (
    <main className="externalCatalogPage">
      <header className="nav"><Link className="brand" href="/">✧ ARCHIVARA</Link><nav><Link href="/library">Archivara library</Link><Link href="/publish">Publish</Link><Link href="/studio">Studio</Link></nav></header>
      <section className="externalCatalogHero">
        <p className="eyebrow">✧ THE WORLD&apos;S BOOK RECORDS</p>
        <h1>Discover beyond our shelves.</h1>
        <p>Search external bibliographic catalogues for books, authors, editions and subjects. Results link to their original catalogue providers; they are not automatically hosted, sold or published by Archivara.</p>
      </section>
      <section className="externalCatalogSearch" aria-label="External catalogue search">
        <BookSearch />
      </section>
      <footer><span>ARCHIVARA · DISCOVERY INDEX</span><p>Bibliographic discovery with source attribution.</p></footer>
    </main>
  );
}
