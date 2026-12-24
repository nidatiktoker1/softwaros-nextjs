import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createClient } from "@supabase/supabase-js";
import SoftwareClient from "./SoftwareClient";
import { SITE_URL, buildMetadata, toolTitleMeta } from "@/lib/seo";
import { getToolContent } from "@/content/tools";

async function getToolBySlug(slug: string) {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
  const { data } = await supabase
    .from("tools")
    .select("slug, name, description, category, category_slug, logo_url, starting_price, has_free_tier, price_checked_at")
    .eq("slug", slug)
    .single();
  return data;
}

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
  const { slug } = await params;
  const tool = await getToolBySlug(slug);

  if (!tool) {
    return { title: "Software — SoftwareOS" };
  }

  const { title, description } = toolTitleMeta(tool);
  return buildMetadata({
    title,
    description,
    canonical: `${SITE_URL}/software/${slug}`,
    ogType: "tool",
  });
}

export const dynamic = "force-dynamic";

export default async function SoftwarePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  let initialTool: any = undefined;
  let initialList: any[] | undefined;
  let initialShortcuts: any[] | undefined;
  let initialReviewsCount: number | undefined;
  let toolMissing = false;
  try {
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );
    const [toolRes, listRes, shortcutsRes] = await Promise.all([
      supabase.from("tools").select("*").eq("slug", slug).maybeSingle(),
      supabase.from("tools").select("*").order("name"),
      supabase.from("shortcuts").select("*").eq("tool_slug", slug).order("category"),
    ]);
    if (!toolRes.error && toolRes.data) initialTool = toolRes.data;
    if (!toolRes.error && !toolRes.data) toolMissing = true;
    if (!listRes.error && listRes.data) initialList = listRes.data;
    if (!shortcutsRes.error && shortcutsRes.data) initialShortcuts = shortcutsRes.data;
    // Reviews count decides whether the Reviews card shows. On error it stays
    // undefined and the card keeps showing, same as before. Reviews are keyed
    // by software_slug in the DB (no software_id column exists).
    const { count, error } = await supabase
      .from("reviews")
      .select("id", { count: "exact", head: true })
      .eq("software_slug", slug);
    if (!error && typeof count === "number") initialReviewsCount = count;
  } catch {
    // Server fetch unavailable: client falls back to its browser fetch.
    initialTool = undefined;
    initialList = undefined;
    initialShortcuts = undefined;
    initialReviewsCount = undefined;
  }
  if (toolMissing) notFound();
  // Batch 6: FAQPage schema server-rendered in raw HTML, matching the
  // visible FAQs exactly (rule 11). Only for rewritten tools.
  const content = getToolContent(slug);
  // Batch 6 chunk 2 payload cleanup: on rewritten pages the templated DB
  // description/pros/cons/tags render nowhere visible, so strip them from
  // the server payload instead of shipping boilerplate in embedded JSON.
  if (content) {
    if (initialTool) {
      initialTool = {
        ...initialTool,
        description: undefined,
        pros: undefined,
        cons: undefined,
        best_for_tags: undefined,
      };
    }
    if (initialList) {
      initialList = initialList.map((t: any) => ({ ...t, description: undefined }));
    }
  }
  const faqSchema =
    content && content.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: content.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.q,
            acceptedAnswer: { "@type": "Answer", text: faq.a },
          })),
        }
      : null;
  return (
    <>
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <SoftwareClient
        initialTool={initialTool}
        initialList={initialList}
        initialShortcuts={initialShortcuts}
        initialReviewsCount={initialReviewsCount}
      />
    </>
  );
}
