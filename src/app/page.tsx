import type { Metadata } from "next";
import { createClient } from "@supabase/supabase-js";
import HomeClient from "./HomeClient";
import { deriveRealCategories } from "@/lib/categories";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  alternates: { canonical: "https://softwareoshub.com/" },
};

export default async function HomePage() {
  let initialList: any[] | undefined;
  let initialCategories: any[] | undefined;
  try {
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );
    const [toolsRes, catsRes] = await Promise.all([
      supabase.from("tools").select("*").order("name"),
      supabase
        .from("categories")
        .select("id,slug,name,icon,sort_order")
        .order("sort_order", { ascending: true }),
    ]);
    if (!toolsRes.error && toolsRes.data) initialList = toolsRes.data;
    // Real categories only, server-rendered: empty categories are not
    // linked from the homepage, and ai-image / ai-chatbots / design-tools
    // are present even though they have no categories-table row.
    if (!toolsRes.error && toolsRes.data && !catsRes.error && catsRes.data) {
      initialCategories = deriveRealCategories(catsRes.data, toolsRes.data);
    }
  } catch {
    // Server fetch unavailable: client falls back to its browser fetch.
    initialList = undefined;
    initialCategories = undefined;
  }
  return <HomeClient initialList={initialList} initialCategories={initialCategories} />;
}
