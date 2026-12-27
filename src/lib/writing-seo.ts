import type { Metadata } from "next";
import { languageAlternates } from "@/i18n/routes";
import { professionalEvidence, professionalIdentity } from "@/i18n/professional-identity";
import { PERSON_ID, SITE_NAME, SITE_URL, WEBSITE_ID } from "./seo";
import { JEV_PUBLICATION } from "./publications";

const writingPath = "/writing";
const articlePath = "/writing/jev";
const labPath = "/research";
const agoraEvalPath = "/en/agora#eval";
const trainlyAuditPath = "/en/trainly#audit";
const writingTitle = "Writing & Research";
const articleTitle = "How JEV decides in Agora: probabilities, thresholds and human review";
const articleImage = { url: "/media/agora/agora-03-evidencia-por-requisito.png", width: 1440, height: 900, alt: "Agora criterion evidence and human review — actual interface with fictional demo data" };

export function writingMetadata(article: boolean): Metadata {
  const path = article ? articlePath : writingPath;
  const title = article ? "AI interview evaluation with human review | JEV in Agora" : writingTitle;
  const description = article ? "A retrospective study of 220 interview questions and 496 applications. See how changing a CV threshold shifted human review from 32 to 136 cases." : "Research and writing by Tomás Garbarino on product engineering, AI evaluation and decisions people can inspect.";
  const image = article ? articleImage : { url: "/media/hero-ascii.png", width: 1152, height: 648, alt: "Tomás Garbarino — Writing & Research" };
  return {
    title,
    description,
    alternates: { canonical: `${SITE_URL}${path}`, languages: languageAlternates(path) },
    openGraph: { title, description, url: `${SITE_URL}${path}`, siteName: SITE_NAME, type: article ? "article" : "website", images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export function writingStructuredData(article: boolean) {
  const url = `${SITE_URL}${article ? articlePath : writingPath}`;
  const author = { "@type": "Person", "@id": PERSON_ID, name: professionalIdentity.name, url: professionalIdentity.url };
  const shared = {
    url,
    name: article ? articleTitle : writingTitle,
    inLanguage: "en",
    author,
    isPartOf: { "@type": "WebSite", "@id": WEBSITE_ID, url: `${SITE_URL}/`, name: SITE_NAME },
  };
  if (!article) {
    return {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": `${url}#collection`,
      ...shared,
      hasPart: [
        { "@id": `${SITE_URL}${articlePath}#article` },
        { "@id": `${SITE_URL}${labPath}#webpage` },
        { "@id": `${SITE_URL}${agoraEvalPath}` },
        { "@id": `${SITE_URL}${trainlyAuditPath}` },
      ],
    };
  }

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        ...shared,
        headline: articleTitle,
        mainEntityOfPage: url,
        image: `${SITE_URL}${articleImage.url}`,
        encoding: { "@type": "MediaObject", contentUrl: `${SITE_URL}/documents/jev-agora-research.pdf`, encodingFormat: "application/pdf", inLanguage: "es" },
        citation: { "@type": "CreativeWork", name: JEV_PUBLICATION.title, url: `${SITE_URL}${JEV_PUBLICATION.documentUrl}`, sameAs: professionalEvidence.jev.publication, inLanguage: "es", datePublished: JEV_PUBLICATION.publishedAt, author },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumbs`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: writingTitle, item: `${SITE_URL}${writingPath}` },
          { "@type": "ListItem", position: 2, name: "JEV", item: url },
        ],
      },
    ],
  };
}
