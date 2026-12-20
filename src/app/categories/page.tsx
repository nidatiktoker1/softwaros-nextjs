import type { Metadata } from "next";
import { createClient } from "@supabase/supabase-js";
import CategoriesClient from "./CategoriesClient";
import { deriveRealCategories } from "@/lib/categories";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Software Categories: Compare Tools by Category | SoftwareOS",
  description: "Browse software categories on SoftwareOS, from VPN and antivirus to AI chatbots and design tools. Compare tools side by side with pricing and shortcuts.",
  alternates: { canonical: "https://softwareoshub.com/categories" },
  openGraph: {
    title: "All Software Categories: SoftwareOS",
    description: "Browse software categories on SoftwareOS. Compare paid and open-source tools side by side.",
    url: "https://softwareoshub.com/categories",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "All Software Categories: SoftwareOS",
    description: "Browse software categories on SoftwareOS. Compare paid and open-source tools side by side.",
  },
};

export default async function CategoriesPage() {
  let initialCategories: any[] | undefined;
  let initialCounts: Record<string, number> | undefined;
  try {
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );
    const [catsRes, toolsRes] = await Promise.all([
      supabase
        .from("categories")
        .select("id,slug,name,icon,sort_order")
        .order("sort_order", { ascending: true }),
      supabase.from("tools").select("category_slug,category"),
    ]);
    if (!catsRes.error && catsRes.data && !toolsRes.error && toolsRes.data) {
      // Real categories only, server-rendered links in raw HTML. Empty
      // categories are not listed; ai-image / ai-chatbots / design-tools
      // are, even with no categories-table row.
      const real = deriveRealCategories(catsRes.data, toolsRes.data);
      initialCategories = real;
      initialCounts = Object.fromEntries(real.map((c) => [c.slug, c.count]));
    }
  } catch {
    initialCategories = undefined;
    initialCounts = undefined;
  }
  return <CategoriesClient initialCategories={initialCategories} initialCounts={initialCounts} />;
}
