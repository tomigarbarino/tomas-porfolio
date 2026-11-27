import { ProductEngineeringProfile } from "@/components/ProductEngineeringProfile";
import { productEngineeringProfile } from "@/content/product-engineering-profile";
import { contentPageMetadata } from "@/lib/seo";
import { professionalIdentity } from "@/i18n/professional-identity";

const copy = productEngineeringProfile.en;
const title = `${copy.title} | ${professionalIdentity.name}`;
export const metadata = {
  ...contentPageMetadata({ path: professionalIdentity.profilePath, title, description: copy.description, language: "en" }),
  title: { absolute: title },
};
export default function Page() { return <ProductEngineeringProfile language="en" />; }
