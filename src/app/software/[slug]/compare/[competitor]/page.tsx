import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createClient } from "@supabase/supabase-js";
import CompareClient from "./CompareClient";

import { SITE_URL, buildMetadata, compareTitleMeta } from "@/lib/seo";

export const dynamic = "force-dynamic";

async function fetchTool(slug: string) {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
  const { data, error } = await supabase.from("tools").select("*").eq("slug", slug).maybeSingle();
  if (error) return undefined;
  return data ?? null;
}

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string; competitor: string }> }
): Promise<Metadata> {
  const { slug, competitor } = await params;
  let a: any, b: any;
  try {
    [a, b] = await Promise.all([fetchTool(slug), fetchTool(competitor)]);
  } catch {
    a = undefined;
    b = undefined;
  }
  const nameA = a?.name ?? slug;
  const nameB = b?.name ?? competitor;
  // Compare subpage content is not wired to verified data yet (Batch 6),
  // so these stay out of the index until then. The Batch 4 intent page
  // under /compare/ is separate and indexable.
  return buildMetadata({
    ...compareTitleMeta(nameA, nameB),
    canonical: `${SITE_URL}/software/${slug}/compare/${competitor}`,
    ogType: "compare",
    noindex: true,
  });
}

export default async function ComparePage({
  params,
}: {
  params: Promise<{ slug: string; competitor: string }>;
}) {
  const { slug, competitor } = await params;
  let initialA: any = undefined;
  let initialB: any = undefined;
  try {
    [initialA, initialB] = await Promise.all([fetchTool(slug), fetchTool(competitor)]);
  } catch {
    initialA = undefined;
    initialB = undefined;
  }
  if (initialA === null || initialB === null) notFound();
  return <CompareClient initialA={initialA} initialB={initialB} />;
}
