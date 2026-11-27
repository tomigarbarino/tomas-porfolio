import type { MetadataRoute } from "next";
import { languagePaths } from "@/i18n/routes";
import { INDEXABLE_ENGLISH_PATHS, SITE_URL } from "@/i18n/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return INDEXABLE_ENGLISH_PATHS.flatMap(path => {
    const pair = languagePaths(path);
    const en = `${SITE_URL}${pair.en}`;
    const es = `${SITE_URL}${pair.es}`;
    const alternates = { languages: { en, es, "x-default": en } };

    return [{ url: en, alternates }, { url: es, alternates }];
  });
}
