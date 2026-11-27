import Link from "next/link";
import "./writing-research.css";

export function WritingResearch() {
  return <section className="writing-preview" id="writing" aria-labelledby="writing-title" tabIndex={-1}>
    <h2 id="writing-title">Writing <span>&amp; Research.</span></h2>
    <div><p>Read the JEV study or explore reproducible AI engineering experiments.</p><Link href="/writing">Open the catalogue →</Link></div>
  </section>;
}
