import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  if (!process.env.GEMINI_API_KEY) return NextResponse.json({ error: "Archivara AI is not configured yet." }, { status: 503 });
  if (Number(request.headers.get("content-length") || 0) > 16000) return NextResponse.json({ error: "Message too large." }, { status: 413 });
  let body: { message?: unknown };
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }
  const message = typeof body.message === "string" ? body.message.trim().slice(0, 4000) : "";
  if (!message) return NextResponse.json({ error: "Enter a question." }, { status: 400 });
  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
  if (!/^[a-zA-Z0-9._-]+$/.test(model)) return NextResponse.json({ error: "Invalid model configuration." }, { status: 503 });
  try {
    const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/" + model + ":generateContent", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: "You are Archivara AI, an educational librarian. Explain clearly and accurately. Distinguish general knowledge from verified source material. Do not claim to have read a book not supplied to you, invent quotations, or provide unauthorized full texts. When asked about an unseen book or chapter, ask for an excerpt or edition details. Encourage critical thinking and cite sources when known, without inventing citations." }] },
        contents: [{ role: "user", parts: [{ text: message }] }],
        generationConfig: { temperature: 0.4, maxOutputTokens: 1500 }
      }),
      signal: AbortSignal.timeout(25000),
      cache: "no-store"
    });
    if (!response.ok) return NextResponse.json({ error: "The AI service is temporarily unavailable." }, { status: 502 });
    const data = await response.json() as { candidates?: { content?: { parts?: { text?: string }[] } }[] };
    const answer = data.candidates?.[0]?.content?.parts?.map(part => part.text || "").join("") || "No response was returned. Please try again.";
    return NextResponse.json({ answer }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: "The AI request could not be completed. Please try again." }, { status: 502 });
  }
}
