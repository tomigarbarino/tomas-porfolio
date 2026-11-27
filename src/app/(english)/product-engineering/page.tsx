import { ProductEngineeringProfile } from "@/components/ProductEngineeringProfile";
import { productEngineeringProfile } from "@/content/product-engineering-profile";
import { contentPageMetadata } from "@/lib/seo";
import { professionalIdentity } from "@/i18n/professional-identity";

const copy = productEngineeringProfile.en;
export const metadata = contentPageMetadata({ path: professionalIdentity.profilePath, title: `${copy.title} | ${professionalIdentity.name}`, description: copy.description, language: "en" });
export default function Page() { return <ProductEngineeringProfile language="en" />; }
