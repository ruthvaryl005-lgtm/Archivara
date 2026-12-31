import Link from "next/link";
import {notFound} from "next/navigation";
import {works} from "@/lib/catalog";
export function generateStaticParams(){return works.map(w=>({slug:w.slug}));}
export default async function WorkPage({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;const work=works.find(w=>w.slug===slug);if(!work)notFound();
 return <main className="library"><header className="nav"><Link className="brand" href="/">✧ ARCHIVARA</Link><Link href="/library">Library</Link></header><article className="libraryInner"><p className="eyebrow">{work.category} / {work.language}</p><h1>{work.title}</h1><p>By {work.author}</p><p>{work.description}</p><h2>Edition and rights</h2><p>{work.rights}</p><p>Full text and source citations are not yet available in this preview.</p><Link className="cta" href="/library">Back to collection</Link></article></main>;
}
