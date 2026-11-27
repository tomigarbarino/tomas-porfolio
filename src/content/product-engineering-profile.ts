import { languagePaths } from "@/i18n/routes";
import { professionalEvidence, professionalIdentity, teamProjectExperience } from "@/i18n/professional-identity";

type ProofCard = {
  title: string;
  claim: string;
  attribution: string;
  limitation: string;
  experience?: string;
  href: string;
  linkLabel: string;
};

type ProfileCopy = {
  title: string;
  description: string;
  identity: string;
  proofHeading: string;
  experienceLabel: string;
  contactHeading: string;
  backLabel: string;
  skipLabel: string;
  lead: string;
  scope: {
    heading: string;
    items: { label: string; text: string }[];
  };
  proofCards: ProofCard[];
  fit: { heading: string; text: string };
  contactPrompt: { text: string; emailLabel: string; emailSubject: string; linkedInLabel: string };
};

const identity = `${professionalIdentity.name} · ${professionalIdentity.location} · ${professionalIdentity.employer.name}`;

export const productEngineeringProfile: Record<"en" | "es", ProfileCopy> = {
  en: {
    title: "Product engineering for web products and AI",
    description: "Tomás Garbarino, AI Product Engineer in Buenos Aires. Explore case studies on agentic workflows, source-grounded AI features and AI evaluation with human review.",
    identity,
    proofHeading: "Decisions, implementation and evidence",
    experienceLabel: "Self-reported experience",
    contactHeading: "Discuss a role, collaboration or project",
    backLabel: "Back to portfolio",
    skipLabel: "Skip to profile",
    lead: professionalIdentity.profileLead.en,
    scope: {
      heading: "From the problem to a working feature",
      items: [
        {
          label: "Product",
          text: "Shape a workflow around its real users, decision points, evidence and next actions.",
        },
        {
          label: "Implementation",
          text: "Build features across interfaces, backend logic and integrations, with scope and acceptance criteria agreed for the project.",
        },
        {
          label: "AI and systems",
          text: "Integrate AI into product workflows, connect outputs to source material and review, and contribute to architecture decisions.",
        },
      ],
    },
    proofCards: [
      {
        title: "Agora · make missing requirements reviewable",
        claim: "At Flock I+D, I helped define a bounded guardrail: route searches with no structured skills to human review and extend the education catalog to recognize English degree names. The case records a team-reported post-release check of the affected case and a control search.",
        attribution: "A Flock I+D product contribution; the case separates my role from the team's validation.",
        limitation: "The validation is reported by the team, and the public case is anonymized. It does not establish quantified business impact.",
        experience: teamProjectExperience.agora.en,
        href: professionalEvidence.agora.path,
        linkLabel: "Read the Agora case",
      },
      {
        title: "Trainly · keep AI generation tied to its sources",
        claim: "At Flock I+D, my scope includes product flow, frontend and AI integration. One example is a reviewable learning plan that traces chapters to source material and pauses generation when sources conflict, so a person can decide what to do.",
        attribution: "Trainly is a Flock I+D product built by a team; my case names my contribution and the team's initial platform work.",
        limitation: "The published interface captures use fictional data in a local demo. The case reports no quantified learning outcomes.",
        experience: teamProjectExperience.trainly.en,
        href: professionalEvidence.trainly.path,
        linkLabel: "Read the Trainly case",
      },
      {
        title: "JEV · evaluate model decisions against a stated reference",
        claim: "I authored a retrospective study of JEV in Agora: how to evaluate interview answers, choose CV decision thresholds and make the cost of human review explicit.",
        attribution: "Research authored by Tomás Garbarino, published by Flock Labs on October 4, 2026.",
        limitation: "The study separates retrospective evaluation from the production incident described in the Agora case.",
        href: professionalEvidence.jev.path,
        linkLabel: "Read the study and its methods",
      },
    ],
    fit: {
      heading: "Where I can be useful",
      text: "A good fit is a team with a real workflow to improve—such as learning from scattered company knowledge, making AI-supported decisions reviewable, or turning a manual process into a usable web product—and a need for someone who can connect product decisions with end-to-end implementation.",
    },
    contactPrompt: {
      text: "For an AI product engineering role, send the role and team context. For a collaboration or project, share the workflow, who uses it and the outcome you want to improve.",
      emailLabel: "Email Tomás",
      emailSubject: "AI product engineering inquiry",
      linkedInLabel: "Contact Tomás on LinkedIn",
    },
  },
  es: {
    title: "Ingeniería de producto para aplicaciones web e IA",
    description: "Tomás Garbarino, ingeniero de producto de IA en Buenos Aires. Casos de flujos con agentes, generación vinculada a fuentes y evaluación de IA con revisión humana.",
    identity,
    proofHeading: "Decisiones, implementación y evidencia",
    experienceLabel: "Experiencia declarada",
    contactHeading: "Conversemos sobre un rol, una colaboración o un proyecto",
    backLabel: "Volver al portfolio",
    skipLabel: "Ir al perfil",
    lead: professionalIdentity.profileLead.es,
    scope: {
      heading: "Del problema a una funcionalidad en uso",
      items: [
        {
          label: "Producto",
          text: "Dar forma al flujo según sus usuarios, puntos de decisión, evidencia y acciones siguientes.",
        },
        {
          label: "Implementación",
          text: "Construir features de interfaz, lógica de backend e integraciones, con un alcance y criterios de aceptación acordados para el proyecto.",
        },
        {
          label: "IA y sistemas",
          text: "Integrar IA en flujos de producto, vincular resultados con sus fuentes y revisión, y participar en decisiones de arquitectura.",
        },
      ],
    },
    proofCards: [
      {
        title: "Agora · permitir revisar requisitos faltantes",
        claim: "En Flock I+D, ayudé a definir una protección acotada: enviar a revisión humana las búsquedas sin habilidades estructuradas y ampliar el catálogo educativo para reconocer títulos en inglés. El caso registra una comprobación posterior del equipo sobre el caso afectado y una búsqueda de control.",
        attribution: "Una contribución a un producto de Flock I+D; el caso distingue mi participación de la validación del equipo.",
        limitation: "La validación está reportada por el equipo y el caso público es anónimo. No demuestra un impacto comercial cuantificado.",
        experience: teamProjectExperience.agora.es,
        href: languagePaths(professionalEvidence.agora.path).es,
        linkLabel: "Leer el caso Agora",
      },
      {
        title: "Trainly · vincular la generación de IA con sus fuentes",
        claim: "En Flock I+D, mi alcance incluye flujo de producto, frontend e integración de IA. Un ejemplo es un plan de aprendizaje revisable que vincula capítulos con sus fuentes y pausa la generación cuando hay contradicciones para que una persona decida.",
        attribution: "Trainly es un producto de Flock I+D construido por un equipo; el caso detalla mi contribución y el trabajo inicial del equipo.",
        limitation: "Las interfaces publicadas usan datos ficticios en una demo local. El caso no informa resultados de aprendizaje cuantificados.",
        experience: teamProjectExperience.trainly.es,
        href: languagePaths(professionalEvidence.trainly.path).es,
        linkLabel: "Leer el caso Trainly",
      },
      {
        title: "JEV · evaluar decisiones del modelo frente a una referencia explícita",
        claim: "Soy autor de un estudio retrospectivo sobre JEV en Agora: cómo evaluar respuestas de entrevistas, elegir umbrales de decisión sobre CVs y hacer explícito el costo de la revisión humana.",
        attribution: "Estudio de Tomás Garbarino, publicado por Flock Labs el 4 de octubre de 2026.",
        limitation: "El estudio distingue la evaluación retrospectiva del incidente de producción que se cuenta en el caso de Agora.",
        href: languagePaths(professionalEvidence.jev.path).es,
        linkLabel: "Leer el estudio y sus métodos",
      },
    ],
    fit: {
      heading: "Dónde puedo aportar",
      text: "Tiene sentido conversar si tu equipo tiene un flujo real para mejorar —por ejemplo, aprender desde conocimiento disperso, hacer revisables decisiones apoyadas por IA o convertir un proceso manual en un producto web usable— y necesita a alguien que conecte las decisiones de producto con la implementación de punta a punta.",
    },
    contactPrompt: {
      text: "Si buscás a alguien para un rol de ingeniería de producto de IA, compartime el rol y el contexto del equipo. Si querés colaborar o tenés un proyecto, contame quién usa el flujo y qué resultado querés mejorar.",
      emailLabel: "Escribirle a Tomás",
      emailSubject: "Consulta de ingeniería de producto de IA",
      linkedInLabel: "Contactar a Tomás por LinkedIn",
    },
  },
};
