"use client";
import { FormEvent, useState } from "react";
export default function Librarian() {
  const [message,setMessage]=useState("");
  const [answer,setAnswer]=useState("");
  const [loading,setLoading]=useState(false);
  async function ask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!message.trim() || loading) return;
    setLoading(true); setAnswer("");
    try {
      const response=await fetch("/api/ai",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message})});
      const data=await response.json() as {answer?:string;error?:string};
      setAnswer(data.answer || data.error || "Something went wrong.");
    } catch { setAnswer("Unable to reach Archivara AI."); }
    finally { setLoading(false); }
  }
  return <div className="aiConsole"><form onSubmit={ask}><label htmlFor="ai-question">Ask your librarian</label><textarea id="ai-question" rows={4} maxLength={4000} value={message} onChange={e=>setMessage(e.target.value)} placeholder="Explain a concept, recommend a book, or help me study…" required/><button type="submit" disabled={loading || !message.trim()}>{loading ? "Thinking…" : "Ask Archivara AI ✧"}</button></form><div aria-live="polite" className="aiAnswer">{answer || "Your answer will appear here."}</div></div>;
}
