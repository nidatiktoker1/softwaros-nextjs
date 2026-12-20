import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createClient } from "@supabase/supabase-js";
import ReviewsClient from "./ReviewsClient";

import { SITE_URL, buildMetadata, subpageTitleMeta } from "@/lib/seo";

export const dynamic = "force-dynamic";

async function fetchToolAndReviews(slug: string) {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
  const { data: tool, error } = await supabase.from("tools").select("*").eq("slug", slug).maybeSingle();
  if (error) return { tool: undefined, reviews: undefined };
  if (!tool) return { tool: null, reviews: undefined };
  // Reviews are keyed by software_slug in the DB (there is no software_id
  // column; querying it errors and the count reads as unknown).
  const { data: reviews, error: reviewsError } = await supabase
    .from("reviews")
    .select("*")
    .eq("software_slug", slug)
    .order("created_at", { ascending: false });
  if (reviewsError) return { tool, reviews: undefined };
  return { tool, reviews: reviews ?? undefined };
}

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
  const { slug } = await params;
  let tool: any;
  let reviews: any[] | undefined;
  try {
    const r = await fetchToolAndReviews(slug);
    tool = r.tool;
    reviews = r.reviews;
  } catch {
    tool = undefined;
    reviews = undefined;
  }
  const meta = subpageTitleMeta("reviews", tool ?? { slug, name: slug });
  // Empty reviews pages are noindex until real reviews exist. Only when the
  // fetch succeeded and returned zero rows: on DB error reviews is undefined
  // and the page stays indexable, so an outage cannot noindex everything.
  const noReviews = Array.isArray(reviews) && reviews.length === 0;
  return buildMetadata({
    ...meta,
    canonical: `${SITE_URL}/software/${slug}/reviews`,
    ogType: "tool",
    noindex: noReviews,
  });
}

export default async function ReviewsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  let initialTool: any = undefined;
  let initialReviews: any[] | undefined;
  try {
    const r = await fetchToolAndReviews(slug);
    initialTool = r.tool;
    initialReviews = r.reviews;
  } catch {
    initialTool = undefined;
    initialReviews = undefined;
  }
  if (initialTool === null) notFound();
  return <ReviewsClient initialTool={initialTool} initialReviews={initialReviews} />;
}
