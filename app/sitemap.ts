import type { MetadataRoute } from "next";
import { getNews } from "@/app/news/utils";
import { getProjects } from "@/app/projects/utils";

export const dynamic = "force-static";

const SITE_URL = "https://ann-naser-nabil.github.io";

const PAGES = ["/", "/experience/", "/publications/", "/news/", "/projects/"];

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => ({ url: `${SITE_URL}${path}` });
  return [
    ...PAGES.map(url),
    ...getProjects().map((p) => url(`/projects/${p.slug}/`)),
    ...getNews().map((n) => url(`/news/${n.slug}/`)),
  ];
}
