import { ProductEngineeringProfile } from "@/localized/es/components/ProductEngineeringProfile";
import { productEngineeringProfile } from "@/content/product-engineering-profile";
import { contentPageMetadata } from "@/lib/seo";
import { professionalIdentity } from "@/i18n/professional-identity";
import { languagePaths } from "@/i18n/routes";

const copy = productEngineeringProfile.es;
const title = `${copy.title} | ${professionalIdentity.name}`;
export const metadata = {
  ...contentPageMetadata({ path: languagePaths(professionalIdentity.profilePath).es, title, description: copy.description, language: "es" }),
  title: { absolute: title },
};
export default function Page() { return <ProductEngineeringProfile language="es" />; }
