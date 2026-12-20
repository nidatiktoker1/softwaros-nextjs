import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createClient } from "@supabase/supabase-js";
import PricingClient from "./PricingClient";

import { SITE_URL, buildMetadata, subpageTitleMeta } from "@/lib/seo";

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
  { params }: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
  const { slug } = await params;
  let tool: any;
  try {
    tool = await fetchTool(slug);
  } catch {
    tool = undefined;
  }
  const meta = subpageTitleMeta("pricing", tool ?? { slug, name: slug });
  return buildMetadata({
    ...meta,
    canonical: `${SITE_URL}/software/${slug}/pricing`,
    ogType: "tool",
  });
}

export default async function PricingPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  let initialTool: any = undefined;
  try {
    initialTool = await fetchTool(slug);
  } catch {
    initialTool = undefined;
  }
  if (initialTool === null) notFound();
  return <PricingClient initialTool={initialTool} />;
}
