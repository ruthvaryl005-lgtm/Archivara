import type { LearningResource } from "@/lib/catalog";

function youtubeEmbed(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.hostname === "youtu.be") {
      const id = parsed.pathname.split("/").filter(Boolean)[0];
      return id && /^[a-zA-Z0-9_-]{11}$/.test(id) ? `https://www.youtube-nocookie.com/embed/${id}` : null;
    }
    if (parsed.hostname === "www.youtube.com" || parsed.hostname === "youtube.com" || parsed.hostname === "m.youtube.com") {
      const id = parsed.searchParams.get("v") ?? parsed.pathname.match(/^\/embed\/([a-zA-Z0-9_-]{11})/)?.[1];
      return id && /^[a-zA-Z0-9_-]{11}$/.test(id) ? `https://www.youtube-nocookie.com/embed/${id}` : null;
    }
  } catch {
    return null;
  }
  return null;
}

export default function LearningStudio({ resources }: { resources: LearningResource[] }) {
  return (
    <section className="learningStudio" aria-labelledby="learning-studio-title">
      <p className="eyebrow">✧ ARCHIVARA STUDIO</p>
      <h2 id="learning-studio-title">Listen. Watch. Understand.</h2>
      <p className="studioIntro">Explore verified narrations and visual lessons connected to this work. Audio and video are published as separate, rights-reviewed learning resources.</p>
      {resources.length === 0 ? (
        <div className="studioEmpty">
          <span aria-hidden="true">♫　✧　▶</span>
          <h3>This work’s media studio is being prepared.</h3>
          <p>Verified audiobook recordings, theme explainers and study videos will appear here when they are ready. We will not display invented audio or unrelated videos.</p>
        </div>
      ) : (
        <div className="studioResources">
          {resources.map((resource) => {
            const isAudio = resource.type === "AUDIO_NARRATION" || resource.type === "AUDIO_OVERVIEW";
            const embed = resource.type === "EXPLAINER_VIDEO" ? youtubeEmbed(resource.url) : null;
            return (
              <article className="studioResource" key={resource.id}>
                <p className="eyebrow">{isAudio ? "AUDIO EXPERIENCE" : resource.type === "EXPLAINER_VIDEO" ? "VIDEO EXPLAINER" : "STUDY RESOURCE"}</p>
                <h3>{resource.title}</h3>
                {resource.description && <p>{resource.description}</p>}
                {isAudio ? (
                  <audio controls preload="none" src={resource.url}>Your browser does not support audio playback.</audio>
                ) : embed ? (
                  <div className="studioVideo"><iframe src={embed} title={resource.title} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /></div>
                ) : (
                  <a className="secondaryLink" href={resource.url} target="_blank" rel="noreferrer">Open learning resource ↗</a>
                )}
                {resource.transcript && <details><summary>Read transcript</summary><p>{resource.transcript}</p></details>}
                {resource.captionsUrl && <a className="secondaryLink" href={resource.captionsUrl} target="_blank" rel="noreferrer">Captions ↗</a>}
                {resource.durationSeconds && <small>{Math.floor(resource.durationSeconds / 60)} min {resource.durationSeconds % 60} sec</small>}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
