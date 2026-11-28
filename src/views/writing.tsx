import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { MotionPreference } from "@/components/MotionPreference";
import { StructuredData } from "@/components/StructuredData";
import { JEV_PUBLICATION } from "@/lib/publications";
import { writingMetadata, writingStructuredData } from "@/lib/writing-seo";
import "@/components/writing-research.css";

export const metadata = writingMetadata(false);

export default function WritingPage() {
  return <MotionPreference>
    <StructuredData data={writingStructuredData(false)} />
    <a className="skip-link" href="#writing-main">Skip to writing catalogue</a>
    <SiteHeader context="writing" backHref="/#writing" />
    <main className="wr-page" id="writing-main">
      <header className="wr-heading"><h1>Writing <span>&amp; Research.</span></h1></header>
      <div className="wr-entries">
        <article className="wr-entry">
          <p className="eyebrow">Published study</p>
          <h2>How JEV decides in Agora</h2>
          <p>How closely did interview scores match the reference panel, and which CV decisions should go to human review?</p>
          <p className="wr-entry__credit">{JEV_PUBLICATION.author} · <time dateTime={JEV_PUBLICATION.publishedAt}>{JEV_PUBLICATION.displayDate}</time></p>
          <Link className="wr-ink-link" href="/writing/jev">Read the full study →</Link>
        </article>
        <article className="wr-entry">
          <p className="eyebrow">Reproducible experiments</p>
          <h2>AI Engineering Research Lab</h2>
          <p>Inspect the code, synthetic data and tests behind three experiments on evaluation, retrieval and agent workflows.</p>
          <Link className="wr-ink-link" href="/research">Explore the experiments →</Link>
        </article>
        <article className="wr-entry">
          <p className="eyebrow">Agora</p>
          <h2>Testing interview scores</h2>
          <p>I added a request for a higher score to a fictional interview and checked how the evaluator scored both versions.</p>
          <Link className="wr-ink-link" href="/en/agora#eval">See the evaluator test →</Link>
        </article>
        <article className="wr-entry">
          <p className="eyebrow">Trainly</p>
          <h2>When a slide contradicts the manual</h2>
          <p>In a demo, I changed one number on a slide and asked the tutor and the slide chat the same question. Which value did each one use?</p>
          <Link className="wr-ink-link" href="/en/trainly#audit">See the course audit →</Link>
        </article>
      </div>
      <footer className="wr-footer"><Link href="/#work">Explore my work →</Link><Link href="/#contact">Discuss a product or role ↗</Link></footer>
    </main>
  </MotionPreference>;
}
