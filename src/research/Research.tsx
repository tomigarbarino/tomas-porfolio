import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { MotionPreference } from "@/components/MotionPreference";
import { SiteHeader as SpanishHeader } from "@/localized/es/components/SiteHeader";
import { MotionPreference as SpanishMotion } from "@/localized/es/components/MotionPreference";
import { StructuredData } from "@/components/StructuredData";
import { SITE_URL, WEBSITE_ID, contentPageMetadata } from "@/lib/seo";
import { records, release, slugs, studyPath, type Locale, type Slug } from "./catalog";
import "@/components/writing-research.css";
import "./research.css";

const copy = {
  en: {
    title: "AI Engineering Research Lab",
    intro: "Code, data and tests for three experiments on AI reliability, plus the technical record of their cross-review.",
    trace: "Why the system should have abstained",
    traceText: "Q17 asked where the Fjord telescope batteries were kept. The documents never said. The reader quoted a 75-minute reservation rule. The quote matched the source exactly, but it answered a different question. The expected decision was to abstain.",
    traceLink: "Inspect the Q17 trace", reproduce: "To reproduce all 72 traces, run",
    directory: "in the rag-observability directory of release v1.0.0.",
    data: "Data", method: "Method", result: "Result", limit: "Limits", credit: "Contributions",
    creditText: "Tomás Garbarino set the research agenda. Astra coordinated the Codex agents that implemented, ran and cross-checked the experiments.",
    source: "Inspect the evidence on GitHub", back: "Writing and research", skip: "Skip to research artifacts",
    index: "All research artifacts", contact: "Discuss a role or collaboration",
  },
  es: {
    title: "Laboratorio de ingeniería de IA",
    intro: "Código, datos y pruebas de tres experimentos sobre confiabilidad en IA, junto con el registro técnico de sus revisiones cruzadas.",
    trace: "Por qué el sistema debía abstenerse",
    traceText: "Q17 preguntaba dónde se guardaban las baterías del telescopio Fjord. Los documentos no lo decían. El lector citó una regla de reserva de 75 minutos. La cita era textual, pero respondía otra pregunta. La decisión esperada era abstenerse.",
    traceLink: "Ver la traza Q17", reproduce: "Para reproducir las 72 trazas, ejecutá",
    directory: "en la carpeta rag-observability de la versión v1.0.0.",
    data: "Datos", method: "Método", result: "Resultado", limit: "Límites", credit: "Contribuciones",
    creditText: "Tomás Garbarino definió la agenda de investigación. Astra coordinó a los agentes Codex que implementaron, ejecutaron y revisaron los experimentos.",
    source: "Ver la evidencia en GitHub", back: "Publicaciones e investigación", skip: "Ir a los artefactos de investigación",
    index: "Todos los artefactos", contact: "Conversar sobre un rol o una colaboración",
  },
};

export function labMetadata(lang: Locale, slug?: Slug) {
  const item = slug && records[slug][lang];
  return {
    ...contentPageMetadata({
      path: studyPath(lang, slug), title: item ? item.title : copy[lang].title,
      description: item ? item.data : copy[lang].intro, language: lang,
    }),
    authors: null,
  };
}

export function Research({ lang, slug }: { lang: Locale; slug?: Slug }) {
  const t = copy[lang];
  const item = slug && records[slug][lang];
  const url = SITE_URL + studyPath(lang, slug);
  const title = item ? item.title : t.title;
  const prefix = lang === "es" ? "/es" : "";
  const Header = lang === "es" ? SpanishHeader : SiteHeader;
  const Motion = lang === "es" ? SpanishMotion : MotionPreference;
  const schema = {
    "@context": "https://schema.org", "@type": slug ? "WebPage" : "CollectionPage",
    "@id": url + "#webpage", url, name: title, inLanguage: lang, isPartOf: { "@id": WEBSITE_ID },
    ...(slug ? { about: { "@type": "CreativeWork", url: `${release}/${slug}`, name: title } }
      : { hasPart: slugs.map(key => ({ "@id": SITE_URL + studyPath(lang, key) + "#webpage" })) }),
  };
  return <Motion>
    <StructuredData data={schema} />
    <a className="skip-link" href="#research-main">{t.skip}</a>
    <Header context="writing" backHref={slug ? studyPath(lang) : prefix + "/writing"} backLabel={slug ? t.index : t.back} />
    <main className="wr-page lab-page" id="research-main">
      <header className="wr-heading">
        {slug && <Link className="eyebrow" href={studyPath(lang)}>{t.title}</Link>}
        <h1>{title}</h1>
        {!item && <p>{t.intro}</p>}
      </header>
      {item && slug ? <>
        <dl className="lab-record">
          {(["data", "method", "result", "limit"] as const).map(field => <div key={field}>
            <dt>{t[field]}</dt><dd>{item[field]}</dd>
          </div>)}
          {slug === "rag-observability" && <div id="trace-q17">
            <dt>{t.trace}</dt>
            <dd>
              <p>{t.traceText}</p>
              <a className="lab-source" href={`${release.replace("/tree/", "/blob/")}/rag-observability/traces.jsonl#L71`}>{t.traceLink} ↗</a>
              <p>{t.reproduce} <code>python benchmark.py</code> {t.directory}</p>
            </dd>
          </div>}
          <div><dt>{t.credit}</dt><dd>{t.creditText}</dd></div>
        </dl>
        <a className="lab-source" href={`${release}/${slug}`}>{t.source} · v1.0.0 ↗</a>
      </> : <ul className="lab-index">{slugs.map(key => <li key={key}>
        <h2><Link href={studyPath(lang, key)}>{records[key][lang].title} <span aria-hidden="true">→</span></Link></h2>
        <p>{records[key][lang].data}</p>
      </li>)}</ul>}
      <footer className="wr-footer">
        <Link href={slug ? studyPath(lang) : prefix + "/writing"}>{slug ? t.index : t.back}</Link>
        <Link href={prefix + "/product-engineering#project"}>{t.contact} ↗</Link>
      </footer>
    </main>
  </Motion>;
}
