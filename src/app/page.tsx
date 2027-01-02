import Link from "next/link";
import IntroVideo from "@/components/IntroVideo";
const themes = [
  { title: "Stories without borders", text: "Discover literature and ideas from different cultures and traditions." },
  { title: "Knowledge in many voices", text: "Explore how languages, translations and perspectives connect." },
  { title: "Follow your curiosity", text: "Find a subject that interests you and see where it leads." }
];
export default function Home() {
  return <main>
    <IntroVideo />
    <header className="nav"><a className="brand" href="#home"><span className="mark">A</span> ARCHIVARA</a><nav aria-label="Main navigation"><Link href="/library">Library</Link><Link href="/discover">External catalogue</Link><Link href="/publish">Publish</Link><Link href="/studio">Studio</Link><Link href="/ai">Archivara AI ✧</Link><a href="#discover">Discover</a><a href="#about">About</a></nav></header>
    <section className="hero" id="home"><div className="aura" aria-hidden="true"/><div className="heroContent"><p className="eyebrow"><span/> ✧ &nbsp; THE WORLD’S KNOWLEDGE, PRESERVED. &nbsp; ✧</p><h1>Beyond pages.<br/>Beyond borders.<br/><em>Discover a universe of knowledge.</em></h1><p className="intro">Welcome to Archivara. Where every culture has a story, every language has a voice, and every curious mind has a world to explore.</p><Link className="cta" href="/library">Begin your discovery <span aria-hidden="true">↗</span></Link><p className="footnote">MANY VOICES · MANY LANGUAGES · ONE WORLD TO EXPLORE</p></div></section>
    <section className="discover" id="discover"><p className="eyebrow">01 / THE ART OF DISCOVERY</p><h2>Let curiosity lead.</h2><div className="cards">{themes.map((item,i)=><article key={item.title}><span>0{i+1} ✧</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div></section>
    <section className="homeStudio" aria-labelledby="home-studio-title"><p className="eyebrow">02 / LISTEN · WATCH · UNDERSTAND</p><h2 id="home-studio-title">A book is more than its pages.</h2><p>Explore audiobook editions, visual explainers and guided study resources connected to the books you discover.</p><Link className="cta" href="/studio">Enter Archivara Studio ↗</Link></section>
    <footer id="about"><span>ARCHIVARA</span><p>A new space for global knowledge. Our digital library is in development.</p></footer>
  </main>;
}
