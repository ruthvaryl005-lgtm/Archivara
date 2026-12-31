import Link from "next/link";
import Image from "next/image";
import LearningStudio from "@/components/LearningStudio";
import { notFound } from "next/navigation";
import { getWorkBySlug } from "@/lib/catalogue";

export default async function WorkPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const work = await getWorkBySlug(slug);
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
          <div className="workHeroLayout">{work.coverUrl ? <figure className="workCoverFigure"><Image src={work.coverUrl} alt={`Cover of ${work.title}`} width={420} height={620} unoptimized /><figcaption>{work.coverSourceUrl ? <a href={work.coverSourceUrl} target="_blank" rel="noreferrer">Cover source</a> : "Edition cover"}</figcaption></figure> : null}<div className="workHeroText"><h1>{work.title}</h1>
          <p className="workAuthor">A work by {work.author}</p>
          <p className="workDescription">{work.description}</p>{work.priceCents != null && <p className="editionPrice">Suggested edition price: {(work.priceCents / 100).toLocaleString("en-US", { style: "currency", currency: work.currency || "USD" })}</p>}</div></div>
          <div className="workActions">
            <Link className="cta" href={`/library/${work.slug}/read`}>Open reader <span aria-hidden="true">↗</span></Link>
            <Link className="secondaryLink" href="/library">Return to collection</Link>
          </div>
        </div>
        <LearningStudio resources={work.resources ?? []} />
        <section className="provenancePanel" aria-labelledby="provenance-title">
          <p className="eyebrow">✧ EDITION RECORD</p>
          <h2 id="provenance-title">Edition &amp; rights information</h2>
          <p>{work.rights}</p>
          <p className="notice">Full texts are made available only when the specific edition, source and distribution rights have been checked.</p>
        </section>
      </article>
    </main>
  );
}
