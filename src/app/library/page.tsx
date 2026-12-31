import Link from "next/link";
import Image from "next/image";
import BookSearch from "@/components/BookSearch";
import { getCatalogue, getCategoryOptions, getLanguageOptions } from "@/lib/catalogue";

type Params = Promise<{ q?: string; language?: string; category?: string }>;

export default async function Library({ searchParams }: { searchParams: Params }) {
  const params = await searchParams;
  const query = typeof params.q === "string" ? params.q.slice(0, 200).trim() : "";
  const language = typeof params.language === "string" ? params.language : "";
  const category = typeof params.category === "string" ? params.category : "";
  const [found, languages, categories] = await Promise.all([
    getCatalogue({ query, language, category }),
    getLanguageOptions(),
    getCategoryOptions(),
  ]);

  return (
    <main className="library">
      <header className="nav"><Link className="brand" href="/">✧ ARCHIVARA</Link><nav><Link href="/publish">Publish with us</Link><Link href="/studio">Studio</Link><Link href="/">Home</Link></nav></header>
      <section className="libraryInner">
        <p className="eyebrow">✧ &nbsp; ARCHIVARA — THE GLOBAL COLLECTION &nbsp; ✧</p>
        <h1>Explore the library.</h1>
        <p>Discover ideas across languages and generations. Published catalogue records appear here as they are reviewed.</p>
        <BookSearch />
        <form className="filters" action="/library" role="search">
          <label>Search<input type="search" maxLength={200} name="q" defaultValue={query} placeholder="Title, author or topic" /></label>
          <label>Language<select name="language" defaultValue={language}><option value="">All languages</option>{languages.map((item) => <option key={item.tag} value={item.tag}>{item.name}{item.nativeName && item.nativeName !== item.name ? ` · ${item.nativeName}` : ""}</option>)}</select></label>
          <label>Category<select name="category" defaultValue={category}><option value="">All categories</option>{categories.map((item) => <option key={item} value={item}>{item}</option>)}</select></label>
          <button type="submit">Explore</button><Link href="/library">Clear</Link>
        </form>
        <p aria-live="polite">{found.length} {found.length === 1 ? "result" : "results"}</p>
        <div className="cards" aria-label="Matching works">
          {found.map((work) => <article className="catalogueCard" key={work.slug}>
            {work.coverUrl ? <div className="catalogueCardCover"><Image src={work.coverUrl} alt={`Cover of ${work.title}`} width={400} height={600} unoptimized /></div> : <div className="catalogueCardCover catalogueCardCoverMissing" aria-label="Cover unavailable">✧</div>}
            <div className="catalogueCardInfo"><p className="eyebrow">{work.category} · {work.language}</p>
            <h2><Link href={`/library/${work.slug}`}>{work.title} ↗</Link></h2>
            <p>{work.author}</p><p>{work.description}</p>{work.priceCents != null && <p className="editionPrice">{(work.priceCents / 100).toLocaleString("en-US", { style: "currency", currency: work.currency || "USD" })}</p>}</div>
          </article>)}
        </div>
        {!found.length && <p>No published records match these filters. Try another search or clear the filters.</p>}
      </section>
    </main>
  );
}
