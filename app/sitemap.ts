import type { MetadataRoute } from "next";
import { execFileSync } from "node:child_process";
import { readdirSync } from "node:fs";
import path from "node:path";
import { getNews } from "@/app/news/utils";
import { getProjects } from "@/app/projects/utils";

export const dynamic = "force-static";

const SITE_URL = "https://ann-naser-nabil.github.io";
const BUILT = new Date();

// Each page is dated by the last commit that touched its source (the build checks out the full history);
// without git history, the build date.
function lastCommit(...files: string[]): Date {
  try {
    const out = execFileSync("git", ["log", "-1", "--format=%cI", "--", ...files], { encoding: "utf8" }).trim();
    return out ? new Date(out) : BUILT;
  } catch {
    return BUILT;
  }
}

// the source file of an MDX item (slugs are the lower-cased file name without spaces, see lib/mdx-utils.ts)
function source(dir: string, slug: string): string {
  const f = readdirSync(dir).find((n) => path.basename(n, path.extname(n)).replace(/ /g, "").toLowerCase() === slug);
  return f ? path.join(dir, f) : dir;
}

const PAGES: [string, string][] = [
  ["/", "app/page.tsx"],
  ["/experience/", "app/experience/page.tsx"],
  ["/publications/", "app/publications/page.tsx"],
  ["/news/", "app/news"],
  ["/projects/", "app/projects"],
];

export default function sitemap(): MetadataRoute.Sitemap {
  const at = (p: string, lastModified: Date) => ({ url: `${SITE_URL}${p}`, lastModified });
  return [
    ...PAGES.map(([p, src]) => at(p, lastCommit(src, p === "/news/" ? "data/news" : p === "/projects/" ? "data/projects" : src))),
    ...getProjects().map((x) => at(`/projects/${x.slug}/`, lastCommit(source(path.join("data", "projects"), x.slug)))),
    ...getNews().map((x) => at(`/news/${x.slug}/`, lastCommit(source(path.join("data", "news"), x.slug)))),
  ];
}
