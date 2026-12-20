import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { Software } from "@/lib/types";
import { deriveRealCategories } from "@/lib/categories";

export const useSoftwareList = (initialData?: Software[]) =>
  useQuery({
    ...(initialData ? { initialData } : {}),
    queryKey: ["software-list"],
    queryFn: async (): Promise<Software[]> => {
      const { data, error } = await (supabase as any).from("tools").select("*").order("name");
      if (error) throw error;
      return (data ?? []) as unknown as Software[];
    },
  });

export const useSoftware = (slug?: string, initialData?: Software | null) =>
  useQuery({
    ...(initialData !== undefined ? { initialData } : {}),
    queryKey: ["software", slug],
    enabled: !!slug,
    queryFn: async (): Promise<Software | null> => {
      const { data, error } = await (supabase as any).from("tools").select("*").eq("slug", slug!).maybeSingle();
      if (error) throw error;
      return (data as unknown as Software) ?? null;
    },
  });

export const useTrending = (limit = 6) =>
  useQuery({
    queryKey: ["software-trending", limit],
    queryFn: async (): Promise<Software[]> => {
      const { data, error } = await (supabase as any)
        .from("tools")
        .select("*")
        .eq("is_trending", true)
        .order("trust_score", { ascending: false, nullsFirst: false })
        .limit(limit);
      if (error) throw error;
      return (data ?? []) as unknown as Software[];
    },
  });

export const useNewArrivals = (limit = 4) =>
  useQuery({
    queryKey: ["software-new", limit],
    queryFn: async (): Promise<Software[]> => {
      const { data, error } = await (supabase as any)
        .from("tools")
        .select("*")
        .eq("is_new", true)
        .order("created_at", { ascending: false })
        .limit(limit);
      if (error) throw error;
      return (data ?? []) as unknown as Software[];
    },
  });

export type Category = {
  id: string;
  slug: string;
  name: string;
  icon: string | null;
  description: string | null;
  sort_order: number;
};

/**
 * Real categories only: derived from the tools, so categories with zero
 * tools are linked nowhere and tool category_slugs with no categories row
 * (ai-image, ai-chatbots, design-tools) still get a crawlable category.
 * See src/lib/categories.ts.
 */
export const useCategories = (initialData?: Category[]) =>
  useQuery({
    ...(initialData ? { initialData } : {}),
    queryKey: ["categories"],
    queryFn: async (): Promise<Category[]> => {
      const [catsRes, toolsRes] = await Promise.all([
        (supabase as any)
          .from("categories")
          .select("id,slug,name,icon,sort_order")
          .order("sort_order", { ascending: true }),
        (supabase as any).from("tools").select("category_slug,category"),
      ]);
      if (catsRes.error) {
        console.error("Categories query error:", catsRes.error);
        throw catsRes.error;
      }
      if (toolsRes.error) throw toolsRes.error;
      return deriveRealCategories(catsRes.data ?? [], toolsRes.data ?? []) as Category[];
    },
  });

export const useCategoryCounts = (initialData?: Record<string, number>) =>
  useQuery({
    ...(initialData ? { initialData } : {}),
    queryKey: ["category-counts"],
    queryFn: async (): Promise<Record<string, number>> => {
      const { data, error } = await (supabase as any).from("tools").select("category_slug");
      if (error) throw error;
      const counts: Record<string, number> = {};
      for (const row of data ?? []) {
        counts[row.category_slug] = (counts[row.category_slug] ?? 0) + 1;
      }
      return counts;
    },
  });

export const useShortcutsForSoftware = (slug?: string, initialData?: any[]) =>
  useQuery({
    ...(initialData ? { initialData } : {}),
    queryKey: ["shortcuts-for-software", slug],
    enabled: !!slug,
    queryFn: async () => {
      const { data, error } = await (supabase as any)
        .from("shortcuts")
        .select("*")
        .eq("tool_slug", slug!)
        .order("category");
      if (error) return [];
      return (data ?? []) as unknown as any[];
    },
  });
  export const useSoftwareByCategory = (categorySlug?: string, initialData?: Software[]) =>
  useQuery({
    ...(initialData ? { initialData } : {}),
    queryKey: ["software-category", categorySlug],
    enabled: !!categorySlug,
    queryFn: async (): Promise<Software[]> => {
      const { data, error } = await (supabase as any)
        .from("tools")
        .select("*")
        .eq("category_slug", categorySlug!)
        .order("trust_score", { ascending: false, nullsFirst: false });
      if (error) throw error;
      return (data ?? []) as unknown as Software[];
    },
  });