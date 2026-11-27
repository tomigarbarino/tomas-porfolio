import { ProductEngineeringProfile } from "@/localized/es/components/ProductEngineeringProfile";
import { productEngineeringProfile } from "@/content/product-engineering-profile";
import { contentPageMetadata } from "@/lib/seo";
import { professionalIdentity } from "@/i18n/professional-identity";
import { languagePaths } from "@/i18n/routes";

const copy = productEngineeringProfile.es;
export const metadata = contentPageMetadata({ path: languagePaths(professionalIdentity.profilePath).es, title: `${copy.title} | ${professionalIdentity.name}`, description: copy.description, language: "es" });
export default function Page() { return <ProductEngineeringProfile language="es" />; }
