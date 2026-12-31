"use client";
export default function Error({reset}:{error:Error;reset:()=>void}){return <main className="libraryInner"><h1>Something went wrong.</h1><p>Please try again.</p><button className="cta" onClick={reset}>Retry</button></main>;}
