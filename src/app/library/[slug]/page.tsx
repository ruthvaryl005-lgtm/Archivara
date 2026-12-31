import Link from "next/link";
import { notFound } from "next/navigation";
import { works } from "@/lib/catalog";

export function generateStaticParams() {
  return works.map((work) => ({ slug: work.slug }));
}

export default async function WorkPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const work = works.find((item) => item.slug === slug);
  if (!work) notFound();

  return (
    <main className="library">
      <header className="nav">
        <Link className="brand" href="/">✧ ARCHIVARA</Link>
        <Link href="/library">Global collection</Link>
      </header>
      <article className="workDetail">
        <div className="workHero">
          <p className="eyebrow">{work.category} · {work.language}</p>
          <h1>{work.title}</h1>
          <p className="workAuthor">A work by {work.author}</p>
          <p className="workDescription">{work.description}</p>
          <div className="workActions">
            <Link className="cta" href={`/library/${work.slug}/read`}>Open reader <span aria-hidden="true">↗</span></Link>
            <Link className="secondaryLink" href="/library">Return to collection</Link>
          </div>
        </div>
        <section className="provenancePanel" aria-labelledby="provenance-title">
          <p className="eyebrow">✧ EDITION RECORD</p>
          <h2 id="provenance-title">Edition &amp; rights information</h2>
          <p>{work.rights}</p>
          <p className="notice">Archivara will publish full texts only when the specific edition, source and distribution rights have been checked. This preview record does not yet contain a verified full-text edition.</p>
        </section>
      </article>
    </main>
  );
}
