import { notFound } from "next/navigation";
import { Research, labMetadata } from "@/research/Research";
import { slugs, type Slug } from "@/research/catalog";

export const dynamicParams = false;
export function generateStaticParams() { return slugs.map(study => ({ study })); }
type Props = { params: Promise<{ study: string }> };
async function resolve(props: Props) {
  const { study } = await props.params;
  if (!slugs.includes(study as Slug)) notFound();
  return study as Slug;
}
export async function generateMetadata(props: Props) { return labMetadata("es", await resolve(props)); }
export default async function Page(props: Props) { return <Research lang="es" slug={await resolve(props)}/>; }
