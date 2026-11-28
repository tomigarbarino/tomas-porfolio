import type { Metadata } from "next";
import { languageAlternates, languagePaths } from "@/i18n/routes";
import { SITE_URL } from "@/i18n/site";
import { professionalCapabilities, professionalEvidence, professionalIdentity } from "@/i18n/professional-identity";

export { SITE_URL } from "@/i18n/site";
export const HOME_PATH = "/";
export const HOME_LANGUAGE = HOME_PATH.startsWith("/es") ? "es" : "en";
const RESEARCH_PATH = languagePaths(professionalEvidence.jev.path)[HOME_LANGUAGE];
export const SITE_NAME = professionalIdentity.name;
export const HOME_TITLE = `${SITE_NAME} — ${professionalIdentity.titleRole[HOME_LANGUAGE]}`;
export const TITLE_TEMPLATE = ["%s", SITE_NAME].join(" | ");
export const PERSON_ID = professionalIdentity.id;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const HOME_DESCRIPTION = professionalIdentity.homeDescription[HOME_LANGUAGE];

export const HOME_SOCIAL_IMAGE = {
  url: `${SITE_URL}/media/portfolio-home-20261029.jpg`,
  width: 1521,
  height: 667,
  alt: "Tomás Garbarino — Observatory portfolio",
} as const;

const person = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: professionalIdentity.name,
  alternateName: professionalIdentity.alternateName,
  url: professionalIdentity.url,
  image: professionalIdentity.portrait,
  jobTitle: professionalIdentity.role,
  description: professionalIdentity.summary[HOME_LANGUAGE],
  worksFor: { "@type": "Organization", ...professionalIdentity.employer },
  knowsAbout: professionalCapabilities.map(capability => capability[HOME_LANGUAGE]),
  sameAs: Object.values(professionalIdentity.profiles),
} as const;

const website = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: `${SITE_URL}/`,
  name: SITE_NAME,
  inLanguage: ["en", "es"],
  publisher: { "@id": PERSON_ID },
} as const;

const cases = {
  orquestador: {
    title: "Orquestador — an AI Day challenge at Flock",
    description: "A challenge built by Tomás Garbarino for Flock’s AI Day: public-source inputs, a recorded local AI run, evidence checks, a blocked unsupported claim and a draft for human review.",
    shareTitle: "Orquestador — Your progress update, with the evidence attached",
    shareDescription: "Inspect a source-linked progress draft, download the Markdown and test the evidence check in a recorded workflow replay.",
    image: {
      url: "/media/orquestador/guided-demo.jpg", width: 1536, height: 730,
      alt: "Actual Orquestador guided demo with public source evidence and a reviewable draft",
    },
  },
  agora: {
    title: "Agora — product ownership and applied AI",
    description:
      "Agora case study by Tomás Garbarino at Flock I+D: product ownership, reviewable AI decisions, real interfaces and published JEV evaluation research.",
    shareTitle: "Agora — Hiring decisions need context",
    shareDescription:
      "Product ownership, hands-on AI implementation and published JEV evaluation research. A recruiting case by Tomás Garbarino at Flock I+D.",
    image: {
      url: "/media/agora/agora-03-evidencia-por-requisito.png",
      width: 1440,
      height: 900,
      alt: "Agora criterion evidence and human review — actual interface with fictional demo data",
    },
    citation:
      `${SITE_URL}${RESEARCH_PATH}`,
  },
  trainly: {
    title: "Trainly — learning validation system",
    description:
      "Trainly case study by Tomás Garbarino at Flock I+D: product flow, frontend and AI integration connecting structured learning and conversational assessment.",
    shareTitle: "Trainly — From documents to evidence of competence",
    shareDescription:
      "A product engineering case by Tomás Garbarino at Flock I+D. Learning, evaluation and improvement in one connected system.",
    image: {
      url: "/media/trainly/trainly-02-plan-decision-bloqueante@2x.png",
      width: 2880,
      height: 1800,
      alt: "Trainly source-linked plan and a blocking human decision — actual interface with fictional demo data",
    },
  },
} as const;

type CaseStudy = keyof typeof cases;

type ContentPageMetadata = {
  path: string;
  title: string;
  description: string;
  language: "en" | "es";
};

/** Copy and locale belong to the visible page; this helper adds no claims. */
export function contentPageMetadata({ path, title, description, language }: ContentPageMetadata): Metadata {
  const url = `${SITE_URL}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      type: "website",
      locale: language === "es" ? "es_AR" : "en_US",
      alternateLocale: [language === "es" ? "en_US" : "es_AR"],
      images: [HOME_SOCIAL_IMAGE],
    },
    twitter: { card: "summary_large_image", title, description, images: [HOME_SOCIAL_IMAGE] },
  };
}

export function caseStudyMetadata(key: CaseStudy): Metadata {
  const item = cases[key];
  const path = languagePaths(professionalEvidence[key].path)[HOME_LANGUAGE];
  return {
    title: item.title,
    description: item.description,
    alternates: { canonical: `${SITE_URL}${path}`, languages: languageAlternates(path) },
    openGraph: {
      url: `${SITE_URL}${path}`,
      siteName: SITE_NAME,
      title: item.shareTitle,
      description: item.shareDescription,
      type: "article",
      images: [item.image],
    },
    twitter: {
      card: "summary_large_image",
      title: item.shareTitle,
      description: item.shareDescription,
      images: [{ url: item.image.url, alt: item.image.alt }],
    },
  };
}

export function profilePageStructuredData(path: string, title: string, description: string, language: "en" | "es") {
  const url = `${SITE_URL}${path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      person,
      website,
      {
        "@type": "ProfilePage",
        "@id": `${url}#profile`,
        url,
        name: title,
        description,
        inLanguage: language,
        primaryImageOfPage: professionalIdentity.portrait,
        mainEntity: { "@id": PERSON_ID },
        isPartOf: { "@id": WEBSITE_ID },
      },
    ],
  } as const;
}

export const profileStructuredData = profilePageStructuredData(
  HOME_PATH, HOME_TITLE, HOME_DESCRIPTION, HOME_LANGUAGE,
);

export function caseStudyStructuredData(key: CaseStudy) {
  const item = cases[key];
  const evidence = professionalEvidence[key];
  const url = `${SITE_URL}${languagePaths(evidence.path)[HOME_LANGUAGE]}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      person,
      website,
      {
        // Authorship describes this case narrative, not sole product authorship.
        "@type": "CreativeWork",
        "@id": `${url}#case-study`,
        url,
        name: item.title,
        description: item.description,
        inLanguage: "en",
        author: { "@id": PERSON_ID },
        about: { "@type": "Thing", name: evidence.name },
        keywords: professionalCapabilities.filter(capability => capability.evidence.includes(key))
          .map(capability => capability[HOME_LANGUAGE]),
        mainEntityOfPage: url,
        isPartOf: { "@id": WEBSITE_ID },
        image: `${SITE_URL}${item.image.url}`,
        ...("citation" in item ? { citation: item.citation } : {}),
      },
    ],
  } as const;
}
