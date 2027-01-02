// Fetches real, public-domain full text directly from Project Gutenberg at
// request time. Archivara never stores or invents book text itself: this
// module only reads Gutenberg's own plain-text file for a work that has
// already been confirmed public domain, strips Gutenberg's boilerplate
// header/footer, and splits what remains into chapters for the reader.
//
// If Gutenberg is unreachable or the text can't be parsed, callers get an
// empty chapter list so the reading room falls back to its normal
// "not available yet" notice rather than showing anything invented.

export type GutenbergChapter = { position: number; title: string | null; text: string };

const START_MARKERS = [/\*{3}\s*START OF (?:THE|THIS) PROJECT GUTENBERG EBOOK[^*]*\*{3}/i];
const END_MARKERS = [/\*{3}\s*END OF (?:THE|THIS) PROJECT GUTENBERG EBOOK[^*]*\*{3}/i];

function stripBoilerplate(raw: string): string {
  let text = raw.replace(/\r\n/g, "\n");
  for (const marker of START_MARKERS) {
    const match = marker.exec(text);
    if (match) {
      text = text.slice(match.index + match[0].length);
      break;
    }
  }
  for (const marker of END_MARKERS) {
    const match = marker.exec(text);
    if (match) {
      text = text.slice(0, match.index);
      break;
    }
  }
  return text.trim();
}

// Splits on lines that look like chapter/section headings (e.g. "CHAPTER I",
// "I.", "BOOK TWO"). Falls back to one single chapter if no heading pattern
// is found, so the text is still shown rather than dropped.
const HEADING_LINE = /^\s{0,3}(chapter|book|part|section)\b[^\n]{0,80}$|^\s{0,3}[IVXLCDM]{1,8}\.?\s{0,3}$/i;

function splitChapters(body: string): GutenbergChapter[] {
  const lines = body.split("\n");
  const chapters: { title: string | null; lines: string[] }[] = [];
  let current: { title: string | null; lines: string[] } | null = null;

  for (const line of lines) {
    if (HEADING_LINE.test(line.trim()) && line.trim().length < 80) {
      current = { title: line.trim() || null, lines: [] };
      chapters.push(current);
      continue;
    }
    if (!current) {
      current = { title: null, lines: [] };
      chapters.push(current);
    }
    current.lines.push(line);
  }

  return chapters
    .map((chapter, index) => ({
      position: index + 1,
      title: chapter.title,
      text: chapter.lines.join("\n").replace(/\n{3,}/g, "\n\n").trim(),
    }))
    .filter((chapter) => chapter.text.length > 0);
}

export async function fetchGutenbergChapters(gutenbergId: number): Promise<GutenbergChapter[]> {
  try {
    const response = await fetch(`https://www.gutenberg.org/cache/epub/${gutenbergId}/pg${gutenbergId}.txt`, {
      next: { revalidate: 60 * 60 * 24 },
      headers: { "User-Agent": "Archivara/1.0 (public-domain reader; contact via project repository)" },
    });
    if (!response.ok) return [];
    const raw = await response.text();
    const body = stripBoilerplate(raw);
    if (!body) return [];
    const chapters = splitChapters(body);
    // Guard against a single oversized "chapter" when heading detection fails
    // on an unfamiliar layout: better to show nothing than one wall of text
    // mislabelled as a chapter list.
    return chapters.length > 0 && chapters.length < 400 ? chapters : [];
  } catch {
    return [];
  }
}
