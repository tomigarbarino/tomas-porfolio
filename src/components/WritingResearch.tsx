import Link from "next/link";
import { WritingDirectory } from "./WritingDirectory";
import "./writing-research.css";

export function WritingResearch() {
  return <section className="writing-preview" id="writing" aria-labelledby="writing-title" tabIndex={-1}>
    <header className="writing-preview__heading">
      <h2 id="writing-title">Writing <span>&amp; Research.</span></h2>
      <Link href="/writing">Open the catalogue →</Link>
    </header>
    <WritingDirectory />
  </section>;
}
