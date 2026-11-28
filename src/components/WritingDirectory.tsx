import Link from "next/link";
import { JEV_PUBLICATION } from "@/lib/publications";
import "./portfolio-directory.css";

const readings = [
  {
    label: "Agora",
    title: "Testing interview scores",
    summary: "Can asking for a higher score change an interview evaluation?",
    href: "/en/agora#eval",
  },
  {
    label: "Trainly",
    title: "When a slide contradicts the manual",
    summary: "I changed a figure in a demo course and compared the tutor’s answer with the slide chat’s answer.",
    href: "/en/trainly#audit",
  },
  {
    label: "Published study",
    title: "How JEV decides in Agora",
    summary: "How closely did interview scores match the reference panel, and which CV decisions should go to human review?",
    href: "/writing/jev",
    publication: JEV_PUBLICATION,
  },
  {
    label: "Reproducible experiments",
    title: "AI Engineering Research Lab",
    summary: "Explore the code, data and results behind experiments on evaluation, retrieval and agent workflows.",
    href: "/research",
  },
];

export function WritingDirectory() {
  return (
    <nav className="portfolio-directory writing-directory" aria-label="Writing & Research">
      {readings.map(({ label, title, summary, href, publication }) => (
        <Link key={href} href={href}>
          <span>{label}</span>
          <strong>{title}</strong>
          <small>
            {summary}
            {publication && <span className="writing-directory__credit">{publication.author} · <time dateTime={publication.publishedAt}>{publication.displayDate}</time></span>}
          </small>
          <b aria-hidden="true">↗</b>
        </Link>
      ))}
    </nav>
  );
}
