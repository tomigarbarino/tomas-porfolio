import Link from "next/link";
import "./writing-research.css";

export function WritingResearch() {
  return <section className="writing-preview" id="writing" aria-labelledby="writing-title" tabIndex={-1}>
    <h2 id="writing-title">Writing <span>&amp; Research.</span></h2>
    <div>
      <p>Read the JEV study, explore the experiments or see how I tested Agora and Trainly.</p>
      <nav className="writing-preview__cases" aria-label="Product case studies">
        <Link href="/en/agora#eval">Agora · Interview scores</Link>
        <Link href="/en/trainly#audit">Trainly · Course audit</Link>
      </nav>
      <Link href="/writing">Open the catalogue →</Link>
    </div>
  </section>;
}
