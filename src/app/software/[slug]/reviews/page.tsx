import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createClient } from "@supabase/supabase-js";
import ReviewsClient from "./ReviewsClient";

const SITE_URL = "https://softwareoshub.com";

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
  const name = tool?.name ?? slug;
  const title = `${name} Reviews 2026 — User Ratings & Feedback | SoftwareOS`;
  const description = `Real user reviews of ${name}: ratings, pros and cons, team experiences and use cases — read and share reviews on SoftwareOS.`;
  // Empty reviews pages are noindex until real reviews exist. Only when the
  // fetch succeeded and returned zero rows: on DB error reviews is undefined
  // and the page stays indexable, so an outage cannot noindex everything.
  const noReviews = Array.isArray(reviews) && reviews.length === 0;
  return {
    title,
    description,
    ...(noReviews ? { robots: { index: false, follow: true } } : {}),
    alternates: { canonical: `${SITE_URL}/software/${slug}/reviews` },
    openGraph: { title, description, url: `${SITE_URL}/software/${slug}/reviews`, type: "website" },
  };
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
