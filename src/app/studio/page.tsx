import Link from "next/link";

export default function StudioPage() {
  return (
    <main className="studioPage">
      <header className="nav"><Link className="brand" href="/">✧ ARCHIVARA</Link><nav><Link href="/library">Library</Link><Link href="/publish">Publish</Link></nav></header>
      <section className="studioLandingHero">
        <p className="eyebrow">✧ ARCHIVARA STUDIO</p>
        <h1>Read the story.<br /><em>Hear the ideas. See the meaning.</em></h1>
        <p>Books become richer when readers can listen, watch and explore. Archivara Studio is designed for audiobooks, thoughtful video explainers and accessible study resources connected to each work.</p>
      </section>
      <section className="studioLandingGrid">
        <article><span aria-hidden="true">♫</span><p className="eyebrow">LISTEN</p><h2>Audio editions</h2><p>Human-narrated audiobooks, chapter listening, short audio introductions and transcripts.</p></article>
        <article><span aria-hidden="true">▶</span><p className="eyebrow">WATCH</p><h2>Book explainers</h2><p>Clear, spoiler-aware videos about themes, characters, historical context, symbolism and the questions a book raises.</p></article>
        <article><span aria-hidden="true">✧</span><p className="eyebrow">EXPLORE</p><h2>Study companions</h2><p>Reading guides, key concepts, timelines, glossaries and discussion prompts that distinguish the text from interpretation.</p></article>
      </section>
      <section className="studioLandingNote">
        <h2>Built around the book, not random content.</h2>
        <p>Every audio or video resource will be linked to a specific work and edition, labelled by language, reviewed for rights, and accompanied by captions or transcripts where available. AI-generated explanations will be clearly labelled and checked against cited sources.</p>
        <p className="studioAvailability">The Studio framework is in place. Its catalogue will fill as approved recordings and videos are produced and added.</p>
        <Link className="cta" href="/library">Find a book ↗</Link>
      </section>
      <footer><span>ARCHIVARA STUDIO</span><p>Listen. Watch. Understand.</p></footer>
    </main>
  );
}
