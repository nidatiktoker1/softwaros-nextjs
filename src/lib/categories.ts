/**
 * Real categories, derived from the tools themselves.
 *
 * The categories table and the tools table disagree: tools carry
 * category_slug values (ai-image, ai-chatbots, design-tools) that have no
 * categories row, so 53 tools sat under no crawlable category page, while
 * 20 categories rows have zero tools and were still linked sitewide
 * (Batch 5 audit, verified 20 Dec 2026: 197 tools, 53 uncovered).
 *
 * Everywhere categories are linked (nav, homepage grid, /categories,
 * sitemap), the list comes from here: only categories that actually have
 * tools, named from the categories row when one exists, otherwise from
 * the category label the tools already carry. Empty categories stay
 * noindex on their own page and are linked from nowhere.
 */

export type CategoryRow = {
  id: string;
  slug: string;
  name: string;
  icon: string | null;
  description?: string | null;
  sort_order: number;
};

export type RealCategory = CategoryRow & { count: number };

type ToolCategoryRef = {
  category_slug?: string | null;
  category?: string | null;
};

/** Display names for category slugs with no categories-table row. */
export const DERIVED_CATEGORY_NAMES: Record<string, string> = {
  "ai-image": "AI Image Generators",
  "ai-chatbots": "AI Chatbots",
  "design-tools": "Design Tools",
};

const DERIVED_CATEGORY_ICONS: Record<string, string> = {
  "ai-image": "🖼️",
  "ai-chatbots": "💬",
  "design-tools": "🎨",
};

export function prettifyCategorySlug(slug: string): string {
  return (
    DERIVED_CATEGORY_NAMES[slug] ??
    slug
      .split("-")
      .map((w) => (w === "ai" ? "AI" : w.charAt(0).toUpperCase() + w.slice(1)))
      .join(" ")
  );
}

export function deriveRealCategories(
  categories: CategoryRow[] | null | undefined,
  tools: ToolCategoryRef[] | null | undefined,
): RealCategory[] {
  const counts = new Map<string, number>();
  const toolLabels = new Map<string, string>();
  for (const t of tools ?? []) {
    if (!t.category_slug) continue;
    counts.set(t.category_slug, (counts.get(t.category_slug) ?? 0) + 1);
    if (t.category && !toolLabels.has(t.category_slug)) {
      toolLabels.set(t.category_slug, t.category);
    }
  }

  const bySlug = new Map<string, RealCategory>();
  for (const c of categories ?? []) {
    const count = counts.get(c.slug) ?? 0;
    if (count === 0) continue; // empty category: noindex page, linked nowhere
    bySlug.set(c.slug, { ...c, count });
  }
  for (const [slug, count] of counts) {
    if (bySlug.has(slug)) continue;
    bySlug.set(slug, {
      id: slug,
      slug,
      name: DERIVED_CATEGORY_NAMES[slug] ?? toolLabels.get(slug) ?? prettifyCategorySlug(slug),
      icon: DERIVED_CATEGORY_ICONS[slug] ?? null,
      description: null,
      sort_order: 100,
      count,
    });
  }

  return Array.from(bySlug.values()).sort(
    (a, b) => a.sort_order - b.sort_order || b.count - a.count || a.name.localeCompare(b.name),
  );
}
