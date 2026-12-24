import type { MetadataRoute } from "next";
import { docs, site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/` },
    { url: `${site.url}/download/` },
    { url: `${site.url}/docs/` },
    ...docs.map((d) => ({ url: `${site.url}/docs/${d.slug}/` })),
  ];
}
