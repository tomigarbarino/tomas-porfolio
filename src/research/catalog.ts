export type Locale = "en" | "es";

type RecordCopy = {
  title: string;
  data: string;
  method: string;
  result: string;
  limit: string;
};

export const records = {
  "ai-evaluation": {
    en: {
      title: "When should an evaluation system defer to a reviewer?",
      data: "2,400 synthetic answer-verification cases with simulated scores and reference labels.",
      method: "Calibrate on 600 cases, tune the decision thresholds on another 600, then freeze the policy before testing it on 1,200 held-out cases.",
      result: "The selective policy automated 786 of 1,200 decisions, made 50 errors among those 786 and sent 414 cases to the review queue. Full automation made 152 errors across all 1,200 cases.",
      limit: "The queue models demand for review. Human decisions and review time were unmeasured. Of 141 automated decisions on ambiguous cases, 46 were wrong.",
    },
    es: {
      title: "¿Cuándo conviene derivar una evaluación a revisión humana?",
      data: "2.400 casos sintéticos de verificación de respuestas, con puntajes y etiquetas de referencia simulados.",
      method: "Se usaron 600 casos para calibrar los puntajes y otros 600 para ajustar los umbrales. La política quedó fija antes de evaluarla sobre los 1.200 casos reservados para la prueba.",
      result: "La política automatizó 786 de 1.200 decisiones, cometió 50 errores entre esas 786 y derivó 414 casos a revisión. Con automatización total hubo 152 errores en 1.200 decisiones.",
      limit: "La cola representa demanda de revisión. No se midieron decisiones humanas ni tiempos de revisión. Entre las 141 decisiones automatizadas sobre casos ambiguos hubo 46 errores.",
    },
  },
  "rag-observability": {
    en: {
      title: "RAG observability: why a valid citation can miss the question",
      data: "Seven fictional documents, 18 fixed questions and labeled evidence for the 14 answerable questions.",
      method: "Compare document and section retrieval using word overlap or BM25. An extractive reader records the retrieved text, source offset and decision for each question.",
      result: "Each configuration made 15 of 18 correct decisions. Section-level BM25 retrieved the labeled evidence for all 14 answerable questions. On a battery question, the reader returned an exact quote about booking a telescope.",
      limit: "The corpus is small and in English. The reader extracts text directly. A matching quote verifies its source but does not establish that it answers the question.",
    },
    es: {
      title: "Observabilidad de RAG: por qué una cita válida puede ser irrelevante",
      data: "Siete documentos ficticios, 18 preguntas fijas y evidencia etiquetada para las 14 preguntas con respuesta.",
      method: "Se compararon búsquedas por documento y por sección mediante coincidencia de palabras o BM25. Un lector extractivo registró el texto recuperado, su posición en la fuente y la decisión.",
      result: "Cada configuración acertó 15 de 18 decisiones. BM25 por sección recuperó la evidencia etiquetada en las 14 preguntas con respuesta. Para una consulta sobre baterías, el lector citó literalmente cómo reservar un telescopio.",
      limit: "El corpus es pequeño y está en inglés. El lector extrae texto de la fuente. La coincidencia literal permite verificar el origen de una cita, pero su pertinencia requiere otra comprobación.",
    },
  },
  "multi-agent-architectures": {
    en: {
      title: "Four workflows under the same output-token budget",
      data: "Eight synthetic telemetry tasks, each requiring two labels. Four workflows produced 32 local model runs. A separate deterministic arm injected faults.",
      method: "Run one call, sequential specialists, parallel specialists and a routed workflow with local Qwen3.5 4B. Each has a 96-token generation ceiling per clean task. Score both labels together.",
      result: "The routed workflow returned both correct labels on 4 of 8 tasks. One call solved 3 of 8. Sequential and parallel specialists each solved 2 of 8.",
      limit: "One model, one host and one run per task and workflow. The router includes a hand-coded rule. These counts cannot isolate the effect of the number of agents.",
    },
    es: {
      title: "Cuatro flujos con el mismo límite de tokens de salida",
      data: "Ocho tareas sintéticas de telemetría con dos etiquetas por tarea. Los cuatro flujos sumaron 32 ejecuciones del modelo local. Una prueba determinística independiente inyectó fallos.",
      method: "Se compararon una llamada, especialistas en secuencia, especialistas en paralelo y un flujo con enrutador usando Qwen3.5 4B local. Cada flujo tuvo un máximo de 96 tokens de salida por tarea sin fallos. Se exigió acertar ambas etiquetas.",
      result: "El flujo con enrutador acertó ambas etiquetas en 4 de 8 tareas. Una sola llamada resolvió 3 de 8. Los especialistas secuenciales y los paralelos resolvieron 2 de 8 cada uno.",
      limit: "Se evaluó un modelo en un equipo y se ejecutó cada combinación una vez. El enrutador incluye una regla programada. El resultado no permite aislar el efecto de la cantidad de agentes.",
    },
  },
  "astra-orchestration": {
    en: {
      title: "Astra orchestration record",
      data: "Technical register for one lab build covering three experiments, one coordinator and three specialist workstreams.",
      method: "Map the study assignments and review rotation to the retained programs, tests and results.",
      result: "Three cross-checks documented two fixes, one to citation validation and one to workflow execution order. A reviewer also reconstructed the held-out evaluation decisions.",
      limit: "A single observational record. Total labor, orchestration cost and time saved were unmeasured.",
    },
    es: {
      title: "Registro de orquestación de Astra",
      data: "Registro técnico de una ejecución del laboratorio con tres experimentos, un coordinador y tres frentes especializados.",
      method: "Se vincularon las asignaciones y la rotación de revisores con los programas, las pruebas y los resultados conservados.",
      result: "Tres revisiones cruzadas documentaron dos correcciones, una en la validación de citas y otra en el orden de ejecución de los flujos. Un revisor también reconstruyó las decisiones de evaluación sobre el conjunto de prueba.",
      limit: "Registro observacional de una sola ejecución. No se midieron el trabajo total, el costo de orquestación ni el tiempo ahorrado.",
    },
  },
} satisfies Record<string, Record<Locale, RecordCopy>>;

export type Slug = keyof typeof records;
export const slugs = Object.keys(records) as Slug[];
export const release = "https://github.com/tomigarbarino/ai-engineering-research-lab/tree/v1.0.0";

export function studyPath(lang: Locale, slug?: Slug) {
  const hub = lang === "es" ? "/es/research" : "/research";
  return slug ? `${hub}/${slug}` : hub;
}
