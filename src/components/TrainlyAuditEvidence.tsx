import Image from "next/image";

const reviewImage = "/media/trainly/course-audit-review.jpg";

export function TrainlyAuditEvidence() {
  return (
    <article className="td-audit" id="audit" aria-labelledby="trainly-audit-title">
      <header>
        <p className="td-label">Local demo · 16 October 2026</p>
        <h3 id="trainly-audit-title">When a slide contradicts the manual</h3>
        <p>I worked on how Trainly connects course content to its sources and on the plan an expert reviews before generation. To test the finished lesson, I built a fictional course and deliberately changed one number on a slide about anchor points.</p>
      </header>
      <p>I asked the chapter tutor and the slide chat the same question about the minimum load per person. Both used a real model.</p>
      <dl className="td-audit-values">
        <div>
          <dt>Manual and chapter tutor</dt>
          <dd><strong>2,200 kg</strong><p>The tutor retrieved the value from the manual.</p></dd>
        </div>
        <div>
          <dt>Slide and slide chat</dt>
          <dd><strong>1,200 kg</strong><p>The chat repeated the slide’s figure.</p></dd>
        </div>
      </dl>
      <section className="td-audit-review" aria-labelledby="trainly-audit-review-title">
        <div>
          <h4 id="trainly-audit-review-title">Expert review</h4>
          <p>I ran 15 questions through both interfaces and reviewed the answers against the source. I marked the slide chat’s answer as incorrect, corrected the slide and exported the case for future tests.</p>
        </div>
        <figure>
          <Image src={reviewImage} width={800} height={500} sizes="(max-width: 799px) 92vw, 440px" alt="Demo screenshot showing the source value of 2,200 kg, the incorrect verdict and the reviewer’s note identifying the slide’s 1,200 kg error." />
          <figcaption><a href={reviewImage}>Enlarge screenshot</a></figcaption>
        </figure>
      </section>
      <section aria-labelledby="trainly-audit-release-title">
        <h4 id="trainly-audit-release-title">What shipped</h4>
        <p>On 16 October 2026, the audit screen, the service that generates and answers audit questions, and the database migration were deployed. The release flag was off. The 30 answers shown in this test came from the local demo.</p>
      </section>
    </article>
  );
}
