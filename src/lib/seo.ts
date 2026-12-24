import type { Metadata } from "next";

export const SITE_URL = "https://softwareoshub.com";

export type OgType = "tool" | "category" | "compare" | "default";

const OG_IMAGES: Record<OgType, string> = {
  tool: `${SITE_URL}/og/tool.png`,
  category: `${SITE_URL}/og/category.png`,
  compare: `${SITE_URL}/og/compare.png`,
  default: `${SITE_URL}/og/default.png`,
};

/** Cut at the last word boundary before the cap. Never mid-word, no ellipsis. */
export function truncateAtWord(text: string, max: number): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max);
  const lastSpace = cut.lastIndexOf(" ");
  const out = (lastSpace > 0 ? cut.slice(0, lastSpace) : cut).replace(/[\s,;:.\-–—|]+$/, "");
  return out;
}

/** Title cap 60. Drop the brand suffix before truncating the keyword part. */
export function capTitle(title: string): string {
  if (title.length <= 60) return title;
  const noSuffix = title.replace(/\s*\|\s*SoftwareOS\s*$/, "");
  if (noSuffix.length <= 60) return noSuffix;
  return truncateAtWord(noSuffix, 60);
}

/** Meta cap 160, word-boundary only. */
export function capDescription(description: string): string {
  return truncateAtWord(description.replace(/—/g, ","), 160);
}

export function buildMetadata(opts: {
  title: string;
  description: string;
  canonical: string;
  ogType?: OgType;
  noindex?: boolean;
}): Metadata {
  const title = capTitle(opts.title);
  const description = capDescription(opts.description);
  const image = OG_IMAGES[opts.ogType ?? "default"];
  return {
    title,
    description,
    ...(opts.noindex ? { robots: { index: false, follow: true } } : {}),
    alternates: { canonical: opts.canonical },
    openGraph: {
      title,
      description,
      url: opts.canonical,
      type: "website",
      images: [{ url: image, width: 1200, height: 630, alt: "SoftwareOS" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

/**
 * Hand-written title/meta drafts passed by Sayyed in the Batch 4 sample
 * (20 Dec 2026). Stored as a code override map: reversible, no DB schema
 * change. These win over the generator untouched.
 */
export const TOOL_META_OVERRIDES: Record<string, { title: string; description: string }> = {
  avg: {
    title: "AVG Antivirus Review 2026: Free Plan and Pricing",
    description:
      "AVG antivirus review 2026: what the free plan covers, Internet Security at $59.88 for the first year, pros, cons and alternatives compared.",
  },
  "norton-vpn": {
    title: "Norton VPN Review 2026: Price and Is It Worth It",
    description:
      "Norton VPN review 2026: pricing from $2.66/mo checked 20 Dec 2026, what Norton plans include, and how it compares with standalone VPN services.",
  },
  astrill: {
    title: "Astrill VPN Review 2026: Pricing, Pros and Cons",
    description:
      "Astrill VPN review 2026: $12.50/mo on the 2 year plan or $30 monthly, no free tier, pros, cons and alternatives compared. Prices checked 20 Dec 2026.",
  },
  "urban-vpn": {
    title: "UrbanVPN Review 2026: Free Plan and Premium Price",
    description:
      "UrbanVPN review 2026: what the free plan includes, Premium from $4.95/mo billed $59.40 a year checked 24 Dec 2026, pros, cons and alternatives compared.",
  },
  filen: {
    title: "Filen Review 2026: Cloud Storage Pricing and Features",
    description:
      "Filen review 2026: cloud storage features, pricing, pros and cons, and how it compares with other cloud storage tools before you move your files.",
  },
  strongswan: {
    title: "strongSwan Review 2026: Open Source IPsec VPN Guide",
    description:
      "strongSwan review 2026: free open source IPsec VPN for site to site and remote access, setup basics, pros, cons and alternatives compared.",
  },
  // Batch 6 chunk 1: prices verified on bitwarden.com, checked 21 Dec 2026.
  bitwarden: {
    title: "Bitwarden Review 2026: Free Plan and Premium Price",
    description:
      "Bitwarden review 2026: free plan with unlimited devices, Premium $19.80 a year and Families $47.88 checked 21 Dec 2026, pros, cons and alternatives.",
  },
};

export const CATEGORY_META_OVERRIDES: Record<string, { title: string; description: string }> = {
  "code-editors": {
    title: "Best Code Editors 2026: Compared and Ranked",
    description:
      "18 code editors compared for 2026. VS Code best overall, Cursor best for AI coding, Zed fastest, with pricing and shortcuts side by side.",
  },
  vpn: {
    title: "Best VPN Services 2026: Prices Compared",
    description:
      "Compare the best VPN services for 2026 with vendor prices checked 20 Dec 2026 where verified, real free tiers marked honestly, plus privacy notes.",
  },
  antivirus: {
    title: "Best Antivirus Software 2026: Prices Compared",
    description:
      "Compare antivirus software for 2026 with prices checked 20 Dec 2026 where verified, real free plans marked, and yearly prices shown where vendors bill yearly.",
  },
};

export interface ToolSeoFields {
  slug?: string | null;
  name: string;
  category?: string | null;
  starting_price?: number | null;
  has_free_tier?: boolean | null;
  price_checked_at?: string | null;
}

function checkedLabel(iso: string): string {
  const d = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

/**
 * Generator fallback (Batch 4 spec): factual and short, no boilerplate
 * rotation. Price/free claims only from verified fields: a claim is made
 * only when price_checked_at is set by a data batch. starting_price is a
 * vendor-quoted per-month figure by Batch 3 convention (NULL when the
 * vendor quotes annual totals only).
 */
export function toolTitleMeta(tool: ToolSeoFields): { title: string; description: string } {
  const override = tool.slug ? TOOL_META_OVERRIDES[tool.slug] : undefined;
  if (override) return override;
  const title = capTitle(`${tool.name} Review 2026: Pricing, Pros and Cons`);
  const category = (tool.category ?? "software").toLowerCase();
  let description = `${tool.name} ${category} review 2026: pricing, pros, cons and alternatives compared on SoftwareOS.`;
  if (tool.price_checked_at) {
    const when = checkedLabel(tool.price_checked_at);
    if (tool.has_free_tier) {
      description += ` Free tier available, prices checked ${when}.`;
    } else if (tool.starting_price) {
      description += ` From $${tool.starting_price}/mo, prices checked ${when}.`;
    } else {
      description += ` Prices checked ${when}.`;
    }
  }
  return { title, description: capDescription(description) };
}

export function categoryTitleMeta(
  slug: string,
  prettyName: string,
  fallbackDescription: string
): { title: string; description: string } {
  const override = CATEGORY_META_OVERRIDES[slug];
  if (override) return override;
  return {
    title: capTitle(`Best ${prettyName} Software 2026: Compared`),
    description: capDescription(fallbackDescription),
  };
}

export function subpageTitleMeta(
  kind: "pricing" | "shortcuts" | "reviews",
  tool: ToolSeoFields
): { title: string; description: string } {
  if (kind === "pricing") {
    let description = `${tool.name} pricing 2026: plans and costs compared on SoftwareOS.`;
    if (tool.price_checked_at) {
      const when = checkedLabel(tool.price_checked_at);
      if (tool.has_free_tier) description += ` Free tier available, prices checked ${when}.`;
      else if (tool.starting_price)
        description += ` From $${tool.starting_price}/mo, prices checked ${when}.`;
      else description += ` Prices checked ${when}.`;
    }
    return {
      title: capTitle(`${tool.name} Pricing 2026: Plans and Costs`),
      description: capDescription(description),
    };
  }
  if (kind === "shortcuts") {
    // Verified shortcut sets name the real shortcuts in the meta
    // (Batch 6 sample: meta updated once content is live).
    const verifiedMeta: Record<string, string> = {
      bitwarden:
        "Bitwarden keyboard shortcuts verified from official docs: Ctrl+Shift+L autofill, Ctrl+Shift+Y extension, Ctrl+Shift+9 generate, Windows and Mac list.",
    };
    return {
      title: capTitle(`${tool.name} Keyboard Shortcuts 2026: Windows and Mac`),
      description: capDescription(
        (tool.slug && verifiedMeta[tool.slug]) ||
          `${tool.name} keyboard shortcuts for Windows and Mac: key combinations and a quick reference list on SoftwareOS.`
      ),
    };
  }
  return {
    title: capTitle(`${tool.name} Reviews 2026: User Ratings and Feedback`),
    description: capDescription(
      `${tool.name} reviews 2026: user ratings, pros and cons on SoftwareOS.`
    ),
  };
}

export function compareTitleMeta(nameA: string, nameB: string): { title: string; description: string } {
  return {
    title: capTitle(`${nameA} vs ${nameB} 2026: Compared`),
    description: capDescription(
      `${nameA} vs ${nameB} compared on features and pricing, side by side on SoftwareOS.`
    ),
  };
}

export const CATEGORY_DESCRIPTIONS: Record<string, string> = {
  vpn: "Compare the best VPN services for privacy, streaming, and security. Side-by-side pricing, speed, and feature comparisons for both paid and open-source VPNs.",
  design: "Compare the best design tools for UI/UX, illustration, and prototyping. Find the right app with real pricing, shortcuts, and AI-powered comparisons.",
  productivity: "Find the best productivity apps to organize tasks, notes, and workflows. Compare features, pricing, and shortcuts across leading tools.",
  development: "Compare the best development tools, IDEs, and code editors. Real pricing, keyboard shortcuts, and feature comparisons for developers.",
  "ai-tools": "Compare the best AI tools for writing, coding, image generation, and research. Real pricing, use cases, and head-to-head comparisons.",
  "password-managers": "Compare the best password managers for security, sync, and sharing. Side-by-side pricing, features, and zero-knowledge encryption comparisons.",
  "code-editors": "18 code editors compared for 2026 — VS Code best overall, Cursor best for AI coding, Zed fastest. Pricing, shortcuts & features side by side.",
  "email-marketing": "Compare the best email marketing platforms for automation, deliverability, and analytics. Real pricing and feature comparisons.",
  "cloud-storage": "Compare the best cloud storage services for sync, sharing, and backup. Pricing per GB, security, and collaboration feature comparisons.",
  antivirus: "Compare the best antivirus software for real-time protection, performance, and value. Side-by-side test scores and pricing.",
  "video-editing": "Compare the best video editing software for creators and professionals. Pricing, platform support, and feature comparisons.",
  "photo-editing": "Compare the best photo editing tools for retouching, compositing, and design. Real pricing and feature breakdowns.",
  crm: "Compare the best CRM software for sales, marketing, and customer support. Pricing, integration, and feature comparisons.",
  "project-management": "Compare the best project management tools for teams and solo users. Pricing, workflows, and collaboration feature comparisons.",
  communication: "Compare the best communication and collaboration tools for teams. Pricing, video, and messaging feature comparisons.",
  "note-taking": "Compare the best note-taking apps for personal and team knowledge management. Pricing, sync, and feature comparisons.",
  accounting: "Compare the best accounting software for invoicing, bookkeeping, and taxes. Pricing and feature comparisons.",
  ecommerce: "Compare the best e-commerce platforms for building and running online stores. Pricing, features, and integrations compared.",
  "website-builders": "Compare the best website builders for personal sites, portfolios, and businesses. Pricing, templates, and feature comparisons.",
  "seo-tools": "Compare the best SEO tools for keyword research, rank tracking, and site audits. Pricing and feature comparisons.",
  "social-media-management": "Compare the best social media management tools for scheduling, analytics, and engagement. Pricing and feature comparisons.",
  "hr-recruiting": "Compare the best HR and recruiting software for hiring, onboarding, and people management. Pricing and feature comparisons.",
  "customer-support": "Compare the best customer support and helpdesk software for ticketing and live chat. Pricing and feature comparisons.",
  "analytics-bi": "Compare the best analytics and business intelligence platforms for data visualization and reporting. Pricing and feature comparisons.",
  automation: "Compare the best no-code and automation tools for workflow automation and app building. Pricing and feature comparisons.",
  writing: "Compare the best writing and grammar tools for content creation and editing. Pricing and feature comparisons.",
  presentation: "Compare the best presentation tools for building slides and decks. Pricing, templates, and collaboration feature comparisons.",
  "ai-image": "Compare AI image generators side by side, including Midjourney, DALL-E 3 and Leonardo.AI. Pricing, free tiers, features and shortcuts compared.",
  "ai-chatbots": "Compare AI chatbots side by side, including ChatGPT, Claude and Gemini. Pricing, free tiers, features and shortcuts compared.",
  "design-tools": "Compare design tools side by side, including Figma, Canva and Sketch. Pricing, free tiers, features and shortcuts compared.",
};
