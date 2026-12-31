"use client";
import { FormEvent, useState } from "react";

const prompts = [
  "Recommend a beginner-friendly Linux book.",
  "Explain cybersecurity fundamentals.",
  "Help me understand a chapter.",
  "Create a study quiz about artificial intelligence."
];

export default function Librarian() {
  const [message, setMessage] = useState("");
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function ask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const question = message.trim();
    if (!question || loading) return;
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: question })
      });
      const data = await response.json() as { answer?: string; error?: string };
      if (!response.ok || !data.answer) {
        setError(data.error || "Something went wrong. Please try again.");
        return;
      }
      setAnswer(data.answer);
    } catch {
      setError("Unable to reach Archivara AI. Please check your connection and retry.");
    } finally {
      setLoading(false);
    }
  }

  return <div className="aiConsole">
    <form onSubmit={ask}>
      <label htmlFor="ai-question">Ask your librarian</label>
      <textarea id="ai-question" rows={4} maxLength={4000} value={message}
        onChange={e => setMessage(e.target.value)}
        placeholder="Explain a concept, recommend a book, or help me study…" required />
      <small>{message.length} / 4000</small>
      <button type="submit" disabled={loading || !message.trim()}>{loading ? "Thinking…" : "Ask Archivara AI ✧"}</button>
    </form>
    <div aria-label="Suggested questions">
      <p>Explore with AI</p>
      {prompts.map(prompt => <button type="button" key={prompt} disabled={loading}
        onClick={() => setMessage(prompt)}>{prompt}</button>)}
    </div>
    {error && <p role="alert">{error}</p>}
    <div aria-live="polite" className="aiAnswer" style={{ whiteSpace: "pre-wrap" }}>
      {answer || "Your answer will appear here."}
    </div>
    <small>AI can make mistakes. Verify important information and book quotations.</small>
  </div>;
}
