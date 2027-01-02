import Link from "next/link";
import { notFound } from "next/navigation";
import { getWorkBySlug } from "@/lib/catalogue";

export default async function ReaderPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const work = await getWorkBySlug(slug);
  if (!work) notFound();
  const chapters = work.chapters ?? [];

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
        {chapters.length > 0 ? (
          <nav className="readerContents" aria-label="Table of contents">
            <h2>Contents</h2>
            <ol>{chapters.map((chapter) => <li key={chapter.position}><a href={`#chapter-${chapter.position}`}>{chapter.title || `Chapter ${chapter.position}`}</a></li>)}</ol>
          </nav>
        ) : null}
        {chapters.length > 0 ? (
          <div className="readerText">
            {work.gutenbergId && (
              <p className="readerSourceNote">
                Full text from <a href={`https://www.gutenberg.org/ebooks/${work.gutenbergId}`} target="_blank" rel="noreferrer">Project Gutenberg, ebook #{work.gutenbergId}</a> — public domain in the USA.
              </p>
            )}
            {chapters.map((chapter) => (
              <section className="readerChapter" id={`chapter-${chapter.position}`} key={chapter.position}>
                <h2>{chapter.title || `Chapter ${chapter.position}`}</h2>
                <div className="readerChapterText">{chapter.text}</div>
              </section>
            ))}
          </div>
        ) : (
          <section className="readerNotice" aria-labelledby="edition-status">
            <span className="readerSymbol" aria-hidden="true">✧</span>
            <h2 id="edition-status">The reading text is not available yet.</h2>
            <p>Archivara has a catalogue record for this work, but no chapter text has passed the edition&apos;s publication and rights-evidence checks. We will not substitute an unverified copy or invent the contents.</p>
            <p className="readerRights">{work.rights}</p>
            <Link className="cta" href={`/library/${work.slug}`}>View edition record <span aria-hidden="true">↗</span></Link>
          </section>
        )}
        <p className="readerFoot">ARCHIVARA · KNOWLEDGE WITHOUT BORDERS</p>
      </article>
    </main>
  );
}
