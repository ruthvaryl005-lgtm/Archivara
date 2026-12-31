import Link from "next/link";
import BookSearch from "@/components/BookSearch";

export const metadata = {
  title: "External Book Catalogue | Archivara",
  description: "Discover bibliographic records from Open Library and Google Books across languages and disciplines.",
};

const technologyTopics = [
  "Programming", "Python", "JavaScript", "Computer Science", "Software Engineering",
  "Artificial Intelligence", "Machine Learning", "Cybersecurity", "Ethical Hacking",
  "Digital Forensics", "Linux", "Kali Linux", "Open Source", "Networking",
  "Cloud Computing", "Operating Systems", "Databases", "Web Development",
  "Electronics", "Robotics", "Data Science",
];

export default async function ExternalCataloguePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const params = await searchParams;
  const initialQuery = typeof params.q === "string" ? params.q.slice(0, 120) : "";
  return (
    <main className="externalCatalogPage">
      <header className="nav"><Link className="brand" href="/">✧ ARCHIVARA</Link><nav><Link href="/library">Archivara library</Link><Link href="/publish">Publish</Link><Link href="/studio">Studio</Link></nav></header>
      <section className="externalCatalogHero">
        <p className="eyebrow">✧ THE WORLD&apos;S BOOK RECORDS</p>
        <h1>Discover beyond our shelves.</h1>
        <p>Search external bibliographic catalogues for books, authors, editions and subjects. Results link to their original catalogue providers; they are not automatically hosted, sold or published by Archivara.</p>
      </section>
      <section className="externalCatalogSearch" aria-label="External catalogue search">
        <BookSearch initialQuery={initialQuery} />
      </section>
      <section className="technologyDiscovery" aria-labelledby="technology-discovery-title">
        <p className="eyebrow">✧ THE DIGITAL FRONTIER</p>
        <h2 id="technology-discovery-title">Technology, computing &amp; cybersecurity</h2>
        <p>Explore books on building software, understanding systems, securing information and learning open technologies. Choose a subject to start live catalogue suggestions.</p>
        <div className="technologyTopicGrid">
          {technologyTopics.map((topic) => (
            <Link key={topic} href={`/discover?q=${encodeURIComponent(topic)}`}>{topic}<span aria-hidden="true">↗</span></Link>
          ))}
        </div>
      </section>
      <footer><span>ARCHIVARA · DISCOVERY INDEX</span><p>Bibliographic discovery with source attribution.</p></footer>
    </main>
  );
}
