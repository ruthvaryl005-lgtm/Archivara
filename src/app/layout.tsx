import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
export const metadata: Metadata = {
  title: "Archivara — Beyond pages. Beyond borders.",
  description: "A world of knowledge, open to you.",
};
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="en"><body>{children}<Link className="globalAiAsk" href="/ai" aria-label="Open Archivara"><span aria-hidden="true">✧</span> Archivara</Link><footer className="siteCredit"><span>ARCHIVARA</span><p>Developed by <strong>Ruth Beryl</strong></p></footer></body></html>;
}
