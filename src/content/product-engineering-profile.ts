import { studyPath } from "@/research/catalog";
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
  research: {
    heading: string;
    intro: string;
    items: { label: string; text: string; href: string }[];
  };
  fit: { heading: string; text: string };
  contactPrompt: { text: string; emailLabel: string; emailSubject: string; linkedInLabel: string };
};

const identity = `${professionalIdentity.name} · ${professionalIdentity.location} · ${professionalIdentity.employer.name}`;

export const productEngineeringProfile: Record<"en" | "es", ProfileCopy> = {
  en: {
    title: "Applied AI Product Engineer in Argentina",
    description: "Product Engineer in Buenos Aires, Argentina. Explore applied AI at Flock I+D, RAG retrieval traces, agent workflows and AI evaluation with human review.",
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
    ],
    research: {
      heading: "Applied AI studies and reproducible examples",
      intro: "I studied interview evaluation and CV review in Agora. For the separate lab experiments, I defined the research questions and Codex agents coordinated by Astra implemented and checked the runs.",
      items: [
        {
          label: "AI evaluation and human review in Agora",
          text: "In my retrospective JEV study, lowering the CV rejection threshold from 0.30 to 0.05 sent 136 of 496 applications to review, up from 32. Hiring outcomes were outside the study.",
          href: languagePaths(professionalEvidence.jev.path).en,
        },
        {
          label: "RAG observability and retrieval evaluation",
          text: "The retriever found the evidence for all 14 answerable questions. The system made 15 correct decisions across 18 questions. Trace Q17 shows why a valid citation can still miss the question.",
          href: studyPath("en", "rag-observability"),
        },
        {
          label: "Testing when to ask for human review",
          text: "On 1,200 held-out synthetic cases, the policy automated 786 decisions and referred 414 for review. The experiment measured queue size, leaving reviewer time unmeasured.",
          href: studyPath("en", "ai-evaluation"),
        },
        {
          label: "Multi-agent workflows under a fixed token budget",
          text: "Compare a single model call with sequential, parallel and routed workflows on eight synthetic tasks. Inspect the runs and the limits of a small sample.",
          href: studyPath("en", "multi-agent-architectures"),
        },
      ],
    },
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
    title: "Product Engineer de IA aplicada en Argentina",
    description: "Ingeniero de producto en Buenos Aires, Argentina. Casos de IA aplicada en Flock I+D, trazas de RAG, flujos con agentes y evaluación de IA con revisión humana.",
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
    ],
    research: {
      heading: "Estudios y ejemplos reproducibles de IA aplicada",
      intro: "En Agora estudié la evaluación de entrevistas y la revisión de CV. Para los experimentos independientes del laboratorio definí las preguntas de investigación. Astra coordinó a los agentes Codex que implementaron y verificaron las pruebas.",
      items: [
        {
          label: "Evaluación de IA y revisión humana en Agora",
          text: "En mi análisis retrospectivo de JEV, al bajar el umbral de rechazo de CV de 0,30 a 0,05, los casos para revisar pasaron de 32 a 136 sobre 496 postulaciones. El estudio no midió resultados de contratación.",
          href: languagePaths(professionalEvidence.jev.path).es,
        },
        {
          label: "Observabilidad de RAG y evaluación de la recuperación",
          text: "El buscador encontró la evidencia en las 14 preguntas con respuesta. El sistema acertó 15 de 18 decisiones. La traza Q17 muestra cómo una cita fiel puede ser irrelevante.",
          href: studyPath("es", "rag-observability"),
        },
        {
          label: "Cuándo derivar una decisión a revisión humana",
          text: "Sobre 1.200 casos sintéticos reservados para la prueba, la política automatizó 786 decisiones y derivó 414 a revisión. Se midió el tamaño de la cola. Quedó pendiente medir el tiempo de revisión.",
          href: studyPath("es", "ai-evaluation"),
        },
        {
          label: "Sistemas multiagente con un límite fijo de tokens",
          text: "Compará una llamada al modelo con flujos en secuencia, en paralelo y con enrutador sobre ocho tareas sintéticas. Podés revisar cada ejecución y los límites de la muestra.",
          href: studyPath("es", "multi-agent-architectures"),
        },
      ],
    },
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
