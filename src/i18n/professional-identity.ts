import { SITE_URL } from "./site";
import jevReport from "../content/jev-report.json";

export const professionalIdentity = {
  name: "Tomás Garbarino",
  alternateName: "Tomas Garbarino",
  id: `${SITE_URL}/#person`,
  url: `${SITE_URL}/`,
  role: "Product Engineer / Applied AI",
  titleRole: {
    en: "Product Engineer & Applied AI",
    es: "Ingeniería de producto e IA aplicada",
  },
  location: "Buenos Aires, Argentina",
  employer: {
    name: "Flock I+D",
    url: "https://www.flocklabs.ar/labs/producto",
  },
  portrait: "https://www.flocklabs.ar/_next/static/media/Tomas-Garbarino.6553fcb9.png",
  profiles: {
    linkedin: "https://www.linkedin.com/in/tomas-garbarino/",
    github: "https://github.com/tomigarbarino",
  },
  contactEmail: "tomasgarbarino.dev@gmail.com",
  profilePath: "/product-engineering",
  homeDescription: {
    en: "Tomás Garbarino is a Product Engineer at Flock I+D with over five years in software development. Explore applied AI case studies and research.",
    es: "Tomás Garbarino es Product Engineer en Flock I+D y tiene más de cinco años en desarrollo de software. Explorá sus casos e investigación en IA aplicada.",
  },
  summary: {
    en: "I connect customer discovery, product decisions and hands-on AI implementation.",
    es: "Conecto descubrimiento con clientes, decisiones de producto e implementación de IA.",
  },
  profileLead: {
    en: "I help turn complex or manual work into product flows people can understand, review and use. My work connects discovery, scope, implementation and validation across interfaces, backend logic and AI integrations.",
    es: "Ayudo a convertir tareas complejas o manuales en flujos de producto que las personas puedan entender, revisar y usar. Mi trabajo conecta relevamiento, alcance, implementación y validación, desde las interfaces hasta la lógica de backend y las integraciones de IA.",
  },
} as const;

export const teamProjectExperience = {
  agora: {
    en: "In my work on the team, I use multi-agent systems, retrieval-augmented generation (RAG), AI evaluations, tracing, observability and voice agents.",
    es: "En mi trabajo dentro del equipo uso sistemas multiagente, generación aumentada por recuperación (RAG), evaluaciones de IA, trazas, observabilidad y agentes de voz.",
  },
  trainly: {
    en: "In my work on the team, I use retrieval-augmented generation (RAG), AI evaluations, tracing and observability.",
    es: "En mi trabajo dentro del equipo uso generación aumentada por recuperación (RAG), evaluaciones de IA, trazas y observabilidad.",
  },
} as const;

export const professionalEvidence = {
  agora: { name: "Agora", path: "/en/agora" },
  trainly: { name: "Trainly", path: "/en/trainly" },
  orquestador: { name: "Orquestador de entregables", path: "/en/orquestador" },
  jev: {
    name: "JEV",
    path: "/writing/jev",
    publication: jevReport.publicationUrl,
  },
} as const;

type Evidence = keyof typeof professionalEvidence;

export const professionalCapabilities: readonly {
  en: string;
  es: string;
  evidence: readonly Evidence[];
}[] = [
  { en: "Product engineering", es: "Ingeniería de producto", evidence: ["agora", "trainly"] },
  { en: "Applied AI", es: "IA aplicada", evidence: ["agora", "trainly", "orquestador"] },
  { en: "Agent workflows", es: "Flujos con agentes", evidence: ["agora"] },
  { en: "AI evaluation", es: "Evaluación de IA", evidence: ["jev"] },
  { en: "Software architecture", es: "Arquitectura de software", evidence: ["agora", "trainly"] },
  { en: "Source traceability and human review", es: "Trazabilidad de fuentes y revisión humana", evidence: ["trainly", "orquestador", "jev"] },
];
