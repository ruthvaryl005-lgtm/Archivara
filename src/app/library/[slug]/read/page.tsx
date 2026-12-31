import Link from "next/link";
import { notFound } from "next/navigation";
import { works } from "@/lib/catalog";

export function generateStaticParams() {
  return works.map((work) => ({ slug: work.slug }));
}

export default async function ReaderPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const work = works.find((item) => item.slug === slug);
  if (!work) notFound();

  return (
    <main className="readerPage">
      <header className="readerNav">
        <Link className="brand" href="/">✧ ARCHIVARA</Link>
        <span className="readerLabel">THE READING ROOM</span>
        <Link href={`/library/${work.slug}`}>Work details</Link>
      </header>
      <article className="readerShell">
        <p className="eyebrow">✧ {work.language} EDITION · {work.category}</p>
        <h1>{work.title}</h1>
        <p className="readerByline">By {work.author}</p>
        <div className="readerRule" />
        <section className="readerNotice" aria-labelledby="edition-status">
          <span className="readerSymbol" aria-hidden="true">✧</span>
          <h2 id="edition-status">This reading edition is not available yet.</h2>
          <p>Archivara has a catalogue record for this work, but it does not yet have a verified text for this edition. We won't substitute an unverified copy or invent the contents.</p>
          <p className="readerRights">{work.rights}</p>
          <Link className="cta" href={`/library/${work.slug}`}>View edition record <span aria-hidden="true">↗</span></Link>
        </section>
        <p className="readerFoot">ARCHIVARA · KNOWLEDGE WITHOUT BORDERS</p>
      </article>
    </main>
  );
}
