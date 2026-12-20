import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createClient } from "@supabase/supabase-js";
import CategoryClient from "./CategoryClient";
import { SITE_URL, buildMetadata, categoryTitleMeta, CATEGORY_DESCRIPTIONS } from "@/lib/seo";
import { deriveRealCategories, DERIVED_CATEGORY_NAMES } from "@/lib/categories";


function prettyName(slug: string): string {
  const names: Record<string, string> = {
    vpn: "VPN", crm: "CRM", "ai-tools": "AI Tools",
    "password-managers": "Password Managers", "code-editors": "Code Editors",
    "email-marketing": "Email Marketing", "cloud-storage": "Cloud Storage",
    "video-editing": "Video Editing", "photo-editing": "Photo Editing",
    "project-management": "Project Management", "note-taking": "Note-Taking",
    "website-builders": "Website Builders", "seo-tools": "SEO Tools",
    "social-media-management": "Social Media Management",
    "hr-recruiting": "HR & Recruiting", "customer-support": "Customer Support",
    "analytics-bi": "Analytics & BI", "presentation": "Presentation Tools",
    "automation": "No-Code & Automation", "writing": "Writing & Grammar",
    "accounting": "Accounting & Finance", "ecommerce": "E-commerce",
    ...DERIVED_CATEGORY_NAMES,
  };
  return names[slug] ?? slug.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
}

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
  const { slug } = await params;
  const name = prettyName(slug);
  const description = CATEGORY_DESCRIPTIONS[slug]
    ?? `Compare the best ${name} software. Shortcuts, pricing, reviews and AI-powered comparisons on SoftwareOS.`;

  // Empty categories are noindex, decided server-side so the robots meta is
  // in the raw HTML. Only on a successful count of zero: on DB error the
  // page stays indexable.
  let emptyCategory = false;
  try {
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );
    const { count, error } = await supabase
      .from("tools")
      .select("slug", { count: "exact", head: true })
      .eq("category_slug", slug);
    if (!error && count === 0) emptyCategory = true;
  } catch {
    emptyCategory = false;
  }

  const meta = categoryTitleMeta(slug, name, description);
  return buildMetadata({
    title: meta.title,
    description: meta.description,
    canonical: `${SITE_URL}/category/${slug}`,
    ogType: "category",
    noindex: emptyCategory,
  });
}

export const dynamic = "force-dynamic";

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  let initialTools: any[] | undefined;
  let initialCategories: any[] | undefined;
  let categoryMissing = false;
  try {
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );
    const [toolsRes, catsRes, allToolsRes] = await Promise.all([
      supabase
        .from("tools")
        .select("*")
        .eq("category_slug", slug)
        .order("trust_score", { ascending: false, nullsFirst: false }),
      supabase
        .from("categories")
        .select("id,slug,name,icon,sort_order")
        .order("sort_order", { ascending: true }),
      supabase.from("tools").select("category_slug,category"),
    ]);
    if (!toolsRes.error && toolsRes.data) initialTools = toolsRes.data;
    // Real categories derived from the tools, so ai-image / ai-chatbots /
    // design-tools resolve by name and empty categories are not linked.
    if (!catsRes.error && catsRes.data && !allToolsRes.error && allToolsRes.data) {
      initialCategories = deriveRealCategories(catsRes.data, allToolsRes.data);
    }
    if (!toolsRes.error && toolsRes.data && !catsRes.error && catsRes.data) {
      const knownCategory = catsRes.data.some((c: any) => c.slug === slug);
      if (!knownCategory && toolsRes.data.length === 0) categoryMissing = true;
    }
  } catch {
    // Server fetch unavailable (e.g. missing env at build time): the client
    // component falls back to its normal browser fetch.
    initialTools = undefined;
    initialCategories = undefined;
  }
  if (categoryMissing) notFound();
  return <CategoryClient initialTools={initialTools} initialCategories={initialCategories} />;
}
