import Link from "next/link";
import "./ai.css";
import Librarian from "@/components/Librarian";
export const metadata = { title: "Archivara AI | Intelligent Librarian" };
export default function AIPage() {
  return <main className="archAi"><header><Link href="/" className="brand">✧ ARCHIVARA</Link><Link href="/library">Library</Link></header><section><p>✧ INTELLIGENCE WITHOUT BORDERS</p><h1>Archivara AI</h1><p>Your intelligent librarian. Explore ideas, understand concepts and discover new knowledge.</p><Librarian/><p>AI can make mistakes. Verify important information. Responses are not automatically grounded in book texts.</p></section></main>;
}
