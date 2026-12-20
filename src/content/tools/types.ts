/**
 * Batch 6 content system (Option A, passed sample 21 Dec 2026).
 *
 * One module per rewritten tool in src/content/tools/{slug}.ts. A tool
 * with a content module renders the full standard: direct answer, intent
 * sections, comparison tables and visible FAQs with matching FAQPage
 * schema. Tools without a module render exactly as before.
 *
 * Copy rules for every module: official vendor sources only, prices with
 * source and checked date, no invented facts, ratings or testing claims,
 * no em dashes.
 */

export type ContentCell = string | { text: string; href: string };

export interface ContentSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  table?: {
    headers: string[];
    rows: ContentCell[][];
  };
  note?: string;
}

export interface ContentFaq {
  q: string;
  a: string;
}

export interface ContentPricingTier {
  tier: string;
  price: number;
  period: string;
  description?: string;
  currency?: string;
}

export interface ToolContent {
  slug: string;
  /** H1 override when the DB name is shorter than the search intent. */
  h1?: string;
  /** 50 to 70 word direct answer, first paragraph under the H1. */
  directAnswer: string;
  sections: ContentSection[];
  faqs: ContentFaq[];
  /** Hide the trust score stat until a methodology exists (Batch 7). */
  hideTrustScore?: boolean;
  /** Hide the shortcuts card until real shortcuts are verified. */
  hideShortcutsCard?: boolean;
  /**
   * Verified pricing tiers from the vendor's official pricing page.
   * When set, these replace DB pricing_data on the tool page so no
   * unverified placeholder price can render.
   */
  pricing?: ContentPricingTier[];
  headlinePrice?: string;
  freeTier?: string;
  /** Display label, e.g. "21 Dec 2026", shown with the pricing section. */
  priceCheckedLabel?: string;
}

export interface ShortcutRow {
  action: string;
  windows: string;
  mac: string;
}

export interface ShortcutGroup {
  heading: string;
  rows: ShortcutRow[];
}

/**
 * Verified shortcut set from the vendor's official documentation.
 * Overrides the generic DB shortcut rows for that tool until DB cleanup.
 */
export interface VerifiedShortcuts {
  directAnswer: string;
  groups: ShortcutGroup[];
  notes: string[];
  faqs: ContentFaq[];
  sourceLabel: string;
}
