import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createClient } from "@supabase/supabase-js";
import ShortcutsClient from "./ShortcutsClient";

import { SITE_URL, buildMetadata, subpageTitleMeta } from "@/lib/seo";
import { getVerifiedShortcuts } from "@/content/tools";

export const dynamic = "force-dynamic";

async function fetchToolAndShortcuts(slug: string) {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
  const [toolRes, shortcutsRes] = await Promise.all([
    supabase.from("tools").select("*").eq("slug", slug).maybeSingle(),
    supabase.from("shortcuts").select("*").eq("tool_slug", slug).order("category"),
  ]);
  return {
    tool: toolRes.error ? undefined : (toolRes.data ?? null),
    shortcuts: !shortcutsRes.error && shortcutsRes.data ? shortcutsRes.data : undefined,
  };
}

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
  const { slug } = await params;
  let tool: any;
  try {
    tool = (await fetchToolAndShortcuts(slug)).tool;
  } catch {
    tool = undefined;
  }
  const meta = subpageTitleMeta("shortcuts", tool ?? { slug, name: slug });
  return buildMetadata({
    ...meta,
    canonical: `${SITE_URL}/software/${slug}/shortcuts`,
    ogType: "tool",
  });
}

export default async function ShortcutsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  let initialTool: any = undefined;
  let initialShortcuts: any[] | undefined;
  try {
    const { tool, shortcuts } = await fetchToolAndShortcuts(slug);
    initialTool = tool;
    initialShortcuts = shortcuts;
  } catch {
    // Server fetch unavailable: client falls back to its browser fetch.
    initialTool = undefined;
    initialShortcuts = undefined;
  }
  if (initialTool === null) notFound();
  const verified = getVerifiedShortcuts(slug);
  const faqSchema =
    verified && verified.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: verified.faqs.map((faq) => ({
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
      <ShortcutsClient initialTool={initialTool} initialShortcuts={initialShortcuts} />
    </>
  );
}
