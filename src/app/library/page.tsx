import Link from "next/link";
import {works,languages,categories} from "@/lib/catalog";
type Params = Promise<{q?:string;language?:string;category?:string}>;
export default async function Library({searchParams}:{searchParams:Params}){
 const p=await searchParams;
 const rawQuery=typeof p.q==="string"?p.q.slice(0,200):"";
 const language=typeof language==="string"?p.language:"";
 const category=typeof category==="string"?p.category:"";
 const q=rawQuery.trim().toLocaleLowerCase();
 const found=works.filter(w=>(!q||[w.title,w.author,w.description].join(" ").toLocaleLowerCase().includes(q))&&(!language||w.language===p.language)&&(!category||w.category===p.category));
 return <main className="library"><header className="nav"><Link className="brand" href="/">✧ ARCHIVARA</Link><Link href="/">Home</Link></header><section className="libraryInner"><p className="eyebrow">✧ &nbsp; ARCHIVARA — THE GLOBAL COLLECTION &nbsp; ✧</p><h1>Explore the library.</h1><p>Discover ideas across languages and generations. This preview uses sample records, not a live catalogue.</p><form className="filters" action="/library" role="search"><label>Search<input type="search" maxLength={200} name="q" defaultValue={rawQuery} placeholder="Title, author or topic"/></label><label>Language<select name="language" defaultValue={language}><option value="">All languages</option>{languages.map(l=><option key={l}>{l}</option>)}</select></label><label>Category<select name="category" defaultValue={category}><option value="">All categories</option>{categories.map(c=><option key={c}>{c}</option>)}</select></label><button type="submit">Explore</button><Link href="/library">Clear</Link></form><p aria-live="polite">{found.length} {found.length===1?"result":"results"}</p><div className="cards" aria-label="Matching works">{found.map(w=><article key={w.slug}><p className="eyebrow">{w.category} · {w.language}</p><h2><Link href={`/library/${w.slug}`}>{w.title} ↗</Link></h2><p>{w.author}</p><p>{w.description}</p></article>)}</div>{!found.length&&<p>No matching works. Try another search or clear the filters.</p>}</section></main>;
}
