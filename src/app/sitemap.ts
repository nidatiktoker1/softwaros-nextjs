import type { MetadataRoute } from "next";
import { createClient } from "@supabase/supabase-js";

const SITE_URL = "https://softwareoshub.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: SITE_URL },
    { url: `${SITE_URL}/categories` },
    { url: `${SITE_URL}/about` },
    { url: `${SITE_URL}/pricing` },
    { url: `${SITE_URL}/compare` },
    { url: `${SITE_URL}/compare/nordvpn-vs-expressvpn-vs-surfshark` },
    { url: `${SITE_URL}/shortcuts` },
    { url: `${SITE_URL}/blog` },
    { url: `${SITE_URL}/blog/best-free-video-editing-software-for-pc` },
    { url: `${SITE_URL}/contact` },
  ];

  // Only include categories that actually have tools (empty ones are noindex'd on-page)
  const { data: tools } = await supabase
    .from("tools")
    .select("slug, category_slug, updated_at");

  const categoryCounts = new Map<string, number>();
  for (const t of tools ?? []) {
    categoryCounts.set(t.category_slug, (categoryCounts.get(t.category_slug) ?? 0) + 1);
  }

  // Category routes come from the tools themselves: ai-image, ai-chatbots
  // and design-tools have tools but no categories-table row, so iterating
  // that table left 53 tools under no sitemap category (Batch 5). Empty
  // categories have no tools, so they never appear here.
  const categoryRoutes: MetadataRoute.Sitemap = Array.from(categoryCounts.keys())
    .sort()
    .map((slug) => ({
      url: `${SITE_URL}/category/${slug}`,
    }));

  // Main tool pages only. Pricing/shortcuts/reviews subpages stay indexable
  // where they already rank, but leave the sitemap until their data/content
  // is verified (Batch 3/6), so crawl focuses on the main pages.
  const softwareRoutes: MetadataRoute.Sitemap = (tools ?? []).map((t) => ({
    url: `${SITE_URL}/software/${t.slug}`,
    lastModified: t.updated_at ? new Date(t.updated_at) : undefined,
  }));

  return [...staticRoutes, ...categoryRoutes, ...softwareRoutes];
}
