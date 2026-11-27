import "@/app/en/case-loading.css";

export default function CaseLoading() {
  // React streams case HTML in hidden containers until its completion script runs.
  return (
    <>
      <noscript>
        <style>{`
          .case-loading { display: none !important; }
          @layer base {
            div[hidden]:has(main[data-portfolio-case]) { display: contents !important; }
          }
        `}</style>
      </noscript>
      <main className="case-loading" aria-busy="true" aria-labelledby="case-loading-title">
        <p className="case-loading__label">Tomás Garbarino / Case studies</p>
        <p id="case-loading-title" className="case-loading__title">Opening<br /><span>the case.</span></p>
        <p className="case-loading__status" role="status"><span aria-hidden="true" />Loading the case study…</p>
      </main>
    </>
  );
}
