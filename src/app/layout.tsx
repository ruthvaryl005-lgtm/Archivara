import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Archivara — Beyond pages. Beyond borders.",
  description: "A world of knowledge, open to you.",
};
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="en"><body>{children}</body></html>;
}
