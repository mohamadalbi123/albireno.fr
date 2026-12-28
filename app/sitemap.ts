import {localePath} from "@/lib/i18n";
import {languageUrls} from "@/lib/language-routes";
import type { MetadataRoute } from "next";
import { isIndexable, siteUrl } from "@/lib/site";
import { publicLanguagePaths } from "@/lib/language-routes";
export default function sitemap(): MetadataRoute.Sitemap {
  if (!isIndexable || !siteUrl) return [];
  const origin=siteUrl;
  return publicLanguagePaths.flatMap((path) => (["fr","en","ar"] as const).map(locale=>({
    url: `${siteUrl}${localePath(path||"/",locale)}`,
    alternates:{languages:languageUrls(path||"/",origin)},
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.6,
  })));
}
