import { professionalEvidence, professionalIdentity } from "@/i18n/professional-identity";
import jevReport from "@/content/jev-report.json";

// Study metadata. The portfolio is the primary reading and download destination.
export const JEV_PUBLICATION = {
  url: professionalEvidence.jev.path,
  documentUrl: jevReport.localPath,
  englishTitle: "How JEV decides in Agora: probabilities, thresholds and human review",
  title: "Cómo decide JEV en Agora: probabilidades, umbrales y revisión humana",
  publishedAt: jevReport.publishedAt,
  displayDate: "October 4, 2026",
  author: professionalIdentity.name,
} as const;
