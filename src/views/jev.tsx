import Link from "next/link";
import { MotionPreference } from "@/components/MotionPreference";
import { SiteHeader } from "@/components/SiteHeader";
import { JevStudy } from "@/localized/en/components/JevStudy";
import { StructuredData } from "@/components/StructuredData";
import report from "@/content/jev-report.json";
import { JEV_PUBLICATION } from "@/lib/publications";
import { writingMetadata, writingStructuredData } from "@/lib/writing-seo";
import "@/components/writing-research.css";

export const metadata = writingMetadata(true);

export default function JEVPage() {
  return <MotionPreference>
    <StructuredData data={writingStructuredData(true)} />
    <a className="skip-link" href="#jev-study">Skip to complete study</a>
    <SiteHeader context="writing" backHref="/writing" backLabel="Writing & Research" />
    <main className="wr-page wr-reader" id="jev-main">
      <JevStudy />
      <details className="wr-optional-notes">
        <summary>Reading notes on the results and their limits</summary>
      <article id="jev-guide" className="wr-printout" aria-labelledby="jev-paper-title">
        <header className="wr-printout__header"><div className="wr-printout__stamp">READING NOTES / 001 <span>JEV / AGORA</span></div><h2 id="jev-paper-title">{JEV_PUBLICATION.englishTitle}</h2><p>By {JEV_PUBLICATION.author} · <time dateTime={JEV_PUBLICATION.publishedAt}>{JEV_PUBLICATION.displayDate}</time></p><p>These notes introduce the complete study above, available in English and Spanish. They highlight the research question and the limits of its findings; the full study retains all methods, comparisons and appendices.</p><a className="wr-ink-link" href="#jev-study">Read the complete study ↑</a></header>
        <div className="wr-reader-hint"><span aria-hidden="true">✳</span> Open the margin notes for context, interpretation and caveats.</div>
        <section className="wr-annotated" aria-labelledby="jev-question"><div><p className="wr-section-no">01 / THE QUESTION</p><h3 id="jev-question">When is a score enough?</h3><p>An evaluation system has two jobs: estimate what the evidence supports, then decide what to do with that estimate. The second job is a product policy. It determines when to advance, reject or ask a person to review.</p><p>I studied JEV’s interview evaluations and Agora’s CV thresholds separately. The corpus contained 496 applications and 48 interviews, with 221 interview questions extracted.</p></div><aside><details className="wr-margin-note"><summary>01 / What was measured? <span aria-hidden="true">+</span></summary><p>The main interview comparison uses 220 questions with a majority reference label. Applications and interviews describe the study corpus, not product adoption. Hiring outcomes were not measured.</p></details></aside></section>
        <section className="wr-annotated" aria-labelledby="jev-agreement"><div><p className="wr-section-no">02 / INTERVIEW EVALUATION</p><h3 id="jev-agreement">Closer to the reference panel.</h3><p>JEV agreed with a blind three-model majority panel on 80.9% of the 220 questions, compared with 54.1% for the previous evaluator: a difference of 26.8 percentage points.</p><dl className="wr-results"><div><dt>JEV</dt><dd>80.9% <span>95% CI 75.0–86.4</span></dd></div><div><dt>Previous evaluator</dt><dd>54.1% <span>95% CI 47.1–60.3</span></dd></div></dl><p>That result supports a narrower claim: stronger agreement with this reference on this dataset.</p></div><aside><details className="wr-margin-note"><summary>02 / Agreement ≠ hiring quality <span aria-hidden="true">+</span></summary><p>The reference was a model panel, not a ground-truth measure of job performance. The result does not establish better hiring or fairness across groups. Confidence intervals resampled interviews rather than treating questions as independent.</p></details></aside></section>
        <section className="wr-annotated" aria-labelledby="jev-threshold"><div><p className="wr-section-no">03 / THE CV TRADE-OFF</p><h3 id="jev-threshold">Review is a product decision.</h3><p>In the retrospective analysis, moving the rejection threshold from 0.30 to 0.05 routed 136 of 496 applications to a person, compared with 32 at the original threshold.</p><p className="wr-threshold">32 <span aria-hidden="true">→</span> 136 <small>applications for human review</small></p><p>More review means more work for people. The decision requires an explicit cost for mistaken rejection and enough human calibration to interpret the scores.</p></div><aside><details className="wr-margin-note"><summary>03 / Was this deployed? <span aria-hidden="true">+</span></summary><p>The alternative threshold was evaluated offline. This study does not establish a production rollout. The displayed threshold was explored on the same labeled sample; cross-validation did not include a reserved holdout set.</p></details></aside></section>
        <section className="wr-annotated" aria-labelledby="jev-limits"><div><p className="wr-section-no">04 / LIMITS + NEXT QUESTIONS</p><h3 id="jev-limits">Keep the scope visible.</h3><p>The CV study covers one client’s call-center sales search in Spanish. Its human reference used 60 applications labeled by one member of the product team; alternative labels affected the estimates. These results cannot establish performance across languages, roles or demographic groups.</p><p>A useful next step would be independent human labeling and a held-out evaluation, followed by a monitored review policy. That is a proposal, not a result of this study.</p><p>I worked on the product being evaluated. That relationship belongs alongside the findings, so readers can judge the evidence with the right context.</p></div><aside><details className="wr-margin-note"><summary>04 / Research vs. product incident <span aria-hidden="true">+</span></summary><p>The missing-requirements incident in the Agora case uses different data and answers a different question. The paper does not validate every production decision described in that case.</p><Link href="/en/agora">See the Agora product case →</Link></details></aside></section>
        <footer className="wr-printout__footer"><p className="wr-section-no">END OF READING NOTES / FULL STUDY ABOVE</p><a className="wr-ink-link" href={report.localPath} download>Download original · Spanish PDF ↓</a><Link href="/en/agora">Related work: Agora →</Link></footer>
      </article>
      </details>
      <footer className="wr-footer"><Link href="/writing">← Back to the catalogue</Link><Link href="/product-engineering#project">Discuss evaluation or product engineering ↗</Link></footer>
    </main>
  </MotionPreference>;
}
