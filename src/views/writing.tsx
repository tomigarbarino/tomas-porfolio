import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { MotionPreference } from "@/components/MotionPreference";
import { StructuredData } from "@/components/StructuredData";
import { WritingDirectory } from "@/components/WritingDirectory";
import { writingMetadata, writingStructuredData } from "@/lib/writing-seo";
import "@/components/writing-research.css";

export const metadata = writingMetadata(false);

export default function WritingPage() {
  return <MotionPreference>
    <StructuredData data={writingStructuredData(false)} />
    <a className="skip-link" href="#writing-main">Skip to writing catalogue</a>
    <SiteHeader context="writing" backHref="/#writing" />
    <main className="wr-page" id="writing-main">
      <header className="wr-heading"><h1>Writing <span>&amp; Research.</span></h1></header>
      <WritingDirectory />
      <footer className="wr-footer"><Link href="/#work">Explore my work →</Link><Link href="/#contact">Discuss a product or role ↗</Link></footer>
    </main>
  </MotionPreference>;
}
