import Link from "next/link";
import { getCatalogue } from "@/lib/catalogue";
import type { LearningResource } from "@/lib/catalog";

function safeHttpsUrl(value: string): URL | null {
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url : null;
  } catch { return null; }
}
function youtubeEmbed(value: string): string | null {
  const url = safeHttpsUrl(value);
  if (!url) return null;
  let id = "";
  if (url.hostname === "youtu.be") id = url.pathname.slice(1);
  if (["youtube.com", "www.youtube.com", "m.youtube.com"].includes(url.hostname)) {
    id = url.searchParams.get("v") ?? url.pathname.match(/^\/embed\/([\w-]+)/)?.[1] ?? "";
  }
  return /^[\w-]{11}$/.test(id) ? `https://www.youtube-nocookie.com/embed/${id}` : null;
}
function ResourcePlayer({ resource }: { resource: LearningResource }) {
  const url = safeHttpsUrl(resource.url);
  if (!url) return <p className="studioAvailability">This resource has an invalid or non-secure media URL and cannot be played.</p>;
  if (resource.type === "AUDIO_NARRATION" || resource.type === "AUDIO_OVERVIEW") {
    return <audio className="studioAudioPlayer" controls preload="metadata" src={url.toString()}>Your browser does not support audio playback.</audio>;
  }
  if (resource.type === "EXPLAINER_VIDEO") {
    const embed = youtubeEmbed(resource.url);
    if (embed) return <div className="studioVideoFrame"><iframe src={embed} title={resource.title} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /></div>;
    if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(url.pathname + url.search)) return <video className="studioVideoPlayer" controls preload="metadata" src={url.toString()}>Your browser does not support video playback.</video>;
    return <p className="studioAvailability">Video hosted externally: <a href={url.toString()} target="_blank" rel="noopener noreferrer">Open the source video ↗</a></p>;
  }
  return <p className="studioAvailability">Study resource: <a href={url.toString()} target="_blank" rel="noopener noreferrer">Open resource ↗</a></p>;
}

export default async function StudioPage() {
  const works = await getCatalogue();
  const resources = works.flatMap(work => (work.resources ?? [])
    .filter(resource => ["AUDIO_NARRATION", "AUDIO_OVERVIEW", "EXPLAINER_VIDEO", "STUDY_GUIDE"].includes(resource.type))
    .map(resource => ({ ...resource, workTitle: work.title, workSlug: work.slug, workLanguage: work.language })));
  return (
    <main className="studioPage">
      <header className="nav"><Link className="brand" href="/">✧ ARCHIVARA</Link><nav><Link href="/library">Library</Link><Link href="/discover">External catalogue</Link><Link href="/publish">Publish</Link></nav></header>
      <section className="studioLandingHero">
        <p className="eyebrow">✧ ARCHIVARA STUDIO</p>
        <h1>Read the story.<br /><em>Hear the ideas. See the meaning.</em></h1>
        <p>Explore approved audio editions, book explainers and study resources connected to individual works. Each published resource is checked for rights and labelled by language.</p>
      </section>
      <section className="studioLandingGrid">
        <article><span aria-hidden="true">♫</span><p className="eyebrow">LISTEN</p><h2>Audio editions</h2><p>Human-narrated audiobooks, chapter listening, short audio introductions and transcripts.</p></article>
        <article><span aria-hidden="true">▶</span><p className="eyebrow">WATCH</p><h2>Book explainers</h2><p>Videos about themes, characters, historical context, symbolism and the questions a book raises.</p></article>
        <article><span aria-hidden="true">✧</span><p className="eyebrow">EXPLORE</p><h2>Study companions</h2><p>Reading guides, key concepts, timelines, glossaries and discussion prompts.</p></article>
      </section>
      <section className="studioResourceSection">
        <p className="eyebrow">✧ APPROVED LEARNING RESOURCES</p>
        <h2>Listen, watch and explore.</h2>
        {resources.length === 0 ? <div className="studioEmptyState">
          <h3>The Studio catalogue is being prepared.</h3>
          <p>No approved audio or video resources have been published yet. Media will appear here only after it is linked to a book, its language is identified and its distribution rights are verified.</p>
          <Link className="cta" href="/library">Explore the library ↗</Link>
        </div> : <div className="studioResourceGrid">
          {resources.map(resource => <article className="studioResourceCard" key={resource.id}>
            <p className="eyebrow">{resource.type.replaceAll("_", " ")} · {resource.workLanguage}</p>
            <h3>{resource.title}</h3><p>{resource.description}</p>
            <p className="studioResourceWork"><Link href={`/library/${resource.workSlug}`}>{resource.workTitle} ↗</Link></p>
            <ResourcePlayer resource={resource} />
            {resource.transcript && <details><summary>Read transcript</summary><p dir="auto">{resource.transcript}</p></details>}
            {resource.captionsUrl && <p><a href={resource.captionsUrl} target="_blank" rel="noopener noreferrer">Open captions ↗</a></p>}
            {resource.durationSeconds && <small>{Math.floor(resource.durationSeconds / 60)} min {resource.durationSeconds % 60} sec</small>}
          </article>)}
        </div>}
      </section>
      <section className="studioLandingNote">
        <h2>Built around the book, not random content.</h2>
        <p>Every audio or video resource is linked to a specific work and edition, labelled by language, reviewed for rights, and accompanied by captions or transcripts where available. AI-generated explanations must be clearly labelled and checked against cited sources.</p>
      </section>
      <footer><span>ARCHIVARA STUDIO</span><p>Listen. Watch. Understand.</p></footer>
    </main>
  );
}
