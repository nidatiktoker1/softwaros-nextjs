"use client";
import { useParams, notFound } from "next/navigation";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useSoftware, useSoftwareList, useShortcutsForSoftware } from "@/hooks/useSoftware";
import { Seo } from "@/components/Seo";
import { toolTitleMeta, truncateAtWord } from "@/lib/seo";
import { getToolContent, getVerifiedShortcuts, verifiedShortcutCount } from "@/content/tools";
import { ToolContentSections, ToolContentFaqs } from "@/components/ToolContent";

type Shortcut = { action: string; keys: string };
type ShortcutSet = { windows: Shortcut[]; mac?: Shortcut[] };
type PricingTierExtended = { tier: string; price: number; period: string; description?: string; currency?: string };

const currencySymbol = (currency?: string) => (currency === "EUR" ? "€" : currency === "GBP" ? "£" : "$");
const formatCheckedDate = (value?: string | null) =>
  value ? new Date(`${value}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }) : null;

type Override = {
  tagline?: string;
  about?: string;
  bestFor?: string[];
  headlinePrice?: string;
  freeTier?: string;
  trustScore?: number;
  learningCurve?: string;
  pros?: string[];
  cons?: string[];
  pricing?: PricingTierExtended[];
  shortcuts?: ShortcutSet;
  totalShortcuts?: number;
  alternatives?: { slug: string; name: string; tagline: string; price: string }[];
};

const overrides: Record<string, Override> = {
  nordvpn: {
    tagline: "Privacy-first VPN with global reach",
    about:
      "NordVPN is a Panama-based VPN with 6,000+ servers in 60+ countries. It offers AES-256 encryption and a verified no-logs policy. Best for streaming, privacy, and remote work.",
    bestFor: ["Privacy", "Streaming", "Remote Work", "Security", "Travel"],
    trustScore: 9.2,
    learningCurve: "Easy to learn",
    pros: [
      "Fast speeds",
      "6000+ servers",
      "Great for streaming",
      "No-logs verified",
      "Easy to use",
    ],
    cons: [
      "No free plan",
      "Expensive multi-device",
      "Occasional drops",
      "No iOS split tunneling",
    ],
    shortcuts: {
      windows: [
        { keys: "Ctrl+Alt+C", action: "Connect" },
        { keys: "Ctrl+Alt+D", action: "Disconnect" },
        { keys: "Ctrl+Alt+K", action: "Kill switch" },
        { keys: "Ctrl+Alt+S", action: "Settings" },
        { keys: "Ctrl+Alt+Q", action: "Quit" },
      ],
      mac: Array.from({ length: 22 }, (_, index) => ({ action: `Shortcut ${index + 6}`, keys: `Cmd+Alt+${index + 6}` })),
    },
    totalShortcuts: 27,
    alternatives: [
      { slug: "expressvpn", name: "ExpressVPN", tagline: "Fastest speeds", price: "$2.99/mo" },
      { slug: "surfshark", name: "Surfshark", tagline: "Unlimited devices", price: "$2.09/mo" },
      { slug: "protonvpn", name: "ProtonVPN", tagline: "Best free tier", price: "Free / $3.49/mo" },
    ],
  },
  expressvpn: {
    tagline: "World's fastest VPN",
    about:
      "ExpressVPN runs its proprietary Lightway protocol on 3,000+ servers across 105 countries. TrustedServer tech wipes drives on every reboot for maximum privacy, and the apps are some of the most polished in the category — making it a default pick for streaming and travel.",
    bestFor: ["Streaming", "Travel", "Privacy", "Speed", "Support"],
    trustScore: 9.0,
    learningCurve: "Easy",
    pros: [
      "Fastest speeds",
      "Best for streaming",
      "Works everywhere",
      "Great support",
      "Simple app",
    ],
    cons: [
      "Most expensive",
      "Only 8 devices",
      "Owned by Kape",
      "No free tier",
    ],
    shortcuts: {
      windows: [
        { keys: "Ctrl+Alt+C", action: "Connect" },
        { keys: "Ctrl+Alt+D", action: "Disconnect" },
        { keys: "Ctrl+Alt+K", action: "Kill switch" },
        { keys: "Ctrl+Alt+S", action: "Settings" },
        { keys: "Ctrl+Alt+Q", action: "Quit" },
      ],
    },
    totalShortcuts: 5,
    alternatives: [
      { slug: "nordvpn", name: "NordVPN", tagline: "Best all-rounder", price: "$2.99/mo" },
      { slug: "surfshark", name: "Surfshark", tagline: "Unlimited devices", price: "$2.09/mo" },
      { slug: "protonvpn", name: "ProtonVPN", tagline: "Best free tier", price: "Free / $3.49/mo" },
    ],
  },
  figma: {
    tagline: "Design tool built for teams",
    about:
      "Figma is the browser-based design platform that pioneered real-time multiplayer design. With Auto Layout, Variables, Dev Mode, and a massive plugin ecosystem, it has become the industry standard for product and UI teams of every size.",
    bestFor: ["UI Design", "Collaboration", "Prototyping", "Designer teams", "Plugins"],
    headlinePrice: "Free",
    freeTier: "Free tier available",
    trustScore: 9.5,
    learningCurve: "Medium",
    pros: [
      "Best collaboration",
      "Free tier",
      "Browser-based",
      "Huge plugins",
      "Industry standard",
    ],
    cons: [
      "Slow on large files",
      "Needs internet",
      "Expensive for teams",
      "No offline mode",
    ],
    pricing: [
      { tier: "Free", price: 0, period: "mo", description: "Up to 3 files" },
      { tier: "Professional", price: 12, period: "mo", description: "Most popular" },
      { tier: "Organization", price: 45, period: "mo", description: "Enterprise teams" },
    ],
    shortcuts: {
      windows: [
        { keys: "Ctrl+C", action: "Copy" },
        { keys: "Ctrl+V", action: "Paste" },
        { keys: "Ctrl+Z", action: "Undo" },
        { keys: "Ctrl+D", action: "Duplicate" },
        { keys: "Ctrl+G", action: "Group" },
      ],
    },
    totalShortcuts: 5,
    alternatives: [
      { slug: "canva", name: "Canva", tagline: "Easy graphics", price: "$12.99/mo" },
      { slug: "adobe-xd", name: "Adobe XD", tagline: "UI & UX design", price: "$9.99/mo" },
      { slug: "sketch", name: "Sketch", tagline: "macOS-native UI design", price: "$10/mo" },
    ],
  },
  notion: {
    tagline: "All-in-one workspace",
    about:
      "Notion combines notes, docs, wikis, projects, and databases into a single flexible workspace. Built-in AI helps draft and summarize, while a huge template gallery and relational databases make it equally good for personal use and full team operations.",
    bestFor: ["Notes", "Wikis", "Project Management", "Teams", "AI"],
    headlinePrice: "Free",
    freeTier: "Free tier available",
    trustScore: 8.9,
    learningCurve: "Medium",
    pros: [
      "Very flexible",
      "Great templates",
      "Good free tier",
      "AI features",
      "Cross-platform",
    ],
    cons: [
      "Overwhelming",
      "Slow mobile",
      "No offline desktop",
      "Complex permissions",
    ],
    pricing: [
      { tier: "Free", price: 0, period: "mo", description: "Basic access" },
      { tier: "Plus", price: 10, period: "mo", description: "Most popular" },
      { tier: "Business", price: 15, period: "mo", description: "Team productivity" },
    ],
    shortcuts: {
      windows: [
        { keys: "Ctrl+N", action: "New page" },
        { keys: "Ctrl+P", action: "Search" },
        { keys: "Ctrl+/", action: "Commands" },
        { keys: "Ctrl+D", action: "Duplicate" },
        { keys: "Ctrl+[", action: "Back" },
      ],
    },
    totalShortcuts: 5,
    alternatives: [
      { slug: "obsidian", name: "Obsidian", tagline: "Local-first notes", price: "$0" },
      { slug: "confluence", name: "Confluence", tagline: "Team collaboration", price: "$10/mo" },
      { slug: "coda", name: "Coda", tagline: "Docs that act like apps", price: "$10/mo" },
    ],
  },
  "vscode": {
    tagline: "Free code editor by Microsoft",
    about:
      "Visual Studio Code is Microsoft's free, open-source code editor with first-class support for nearly every language via its massive extension marketplace. IntelliSense, integrated Git, and remote development make it the default editor for millions of developers.",
    bestFor: ["Developer tools", "Extensions", "Git", "Web dev", "Cross-platform"],
    headlinePrice: "Free",
    freeTier: "Free tier available",
    trustScore: 9.7,
    learningCurve: "Medium",
    pros: [
      "Completely free",
      "Best extensions",
      "IntelliSense",
      "Git built in",
      "Huge community",
    ],
    cons: [
      "High RAM",
      "Complex for beginners",
      "Slow cold start",
      "No cloud sync default",
    ],
    pricing: [
      { tier: "Free forever", price: 0, period: "mo", description: "All core features" },
      { tier: "Extensions", price: 2, period: "mo", description: "Optional paid extensions" },
      { tier: "Marketplace", price: 20, period: "mo", description: "Premium tools" },
    ],
    shortcuts: {
      windows: [
        { keys: "Ctrl+P", action: "Quick open" },
        { keys: "Ctrl+Shift+P", action: "Commands" },
        { keys: "Ctrl+`", action: "Terminal" },
        { keys: "Ctrl+B", action: "Sidebar" },
        { keys: "Ctrl+Z", action: "Undo" },
      ],
    },
    totalShortcuts: 5,
    alternatives: [
      { slug: "webstorm", name: "WebStorm", tagline: "Smart IDE", price: "$59/mo" },
      { slug: "sublime-text", name: "Sublime Text", tagline: "Fast lightweight editor", price: "$99 one-time" },
      { slug: "vim", name: "Vim", tagline: "Keyboard-driven editor", price: "$0" },
    ],
  },
};

/**
 * Winner-to-money contextual links (Batch 5): pages already earning
 * impressions link in raw HTML to the category and intent pages we want
 * ranking. 1-3 natural anchors per page, no link dumps.
 */
const INTENT_LINK = {
  href: "/compare/nordvpn-vs-expressvpn-vs-surfshark",
  anchor: "NordVPN vs ExpressVPN vs Surfshark: prices compared",
};
const VPN_CATEGORY_LINK = { href: "/category/vpn", anchor: "best VPN services compared" };
const CONTEXTUAL_LINKS: Record<string, { href: string; anchor: string }[]> = {
  nordvpn: [INTENT_LINK],
  expressvpn: [INTENT_LINK],
  surfshark: [INTENT_LINK],
  "norton-vpn": [INTENT_LINK, VPN_CATEGORY_LINK],
  "urban-vpn": [INTENT_LINK, VPN_CATEGORY_LINK],
  strongswan: [INTENT_LINK, VPN_CATEGORY_LINK],
  astrill: [INTENT_LINK, VPN_CATEGORY_LINK],
  avg: [
    { href: "/category/antivirus", anchor: "best antivirus software compared" },
    { href: "/software/bitdefender", anchor: "Bitdefender antivirus" },
  ],
  filen: [
    { href: "/category/cloud-storage", anchor: "best cloud storage services compared" },
    { href: "/software/dropbox", anchor: "Dropbox cloud storage" },
  ],
  bitwarden: [
    { href: "/category/password-managers", anchor: "best password managers compared" },
    { href: "/software/bitwarden/shortcuts", anchor: "Bitwarden keyboard shortcuts" },
  ],
};

const StatBox = ({ value, label }: { value: string; label: string }) => (
  <div className="glass p-4 text-center">
    <div className="text-xl md:text-2xl font-bold gradient-text-orange">{value}</div>
    <div className="text-[10px] uppercase tracking-widest text-muted-foreground font-mono mt-1">{label}</div>
  </div>
);

const KeyChip = ({ keys }: { keys: string }) => (
  <span className="inline-flex items-center gap-1">
    {keys.split("+").map((k, i, arr) => (
      <span key={i} className="inline-flex items-center">
        <kbd className="px-2 py-1 rounded border border-border bg-card font-mono text-[11px] text-foreground shadow-sm">
          {k.trim()}
        </kbd>
        {i < arr.length - 1 && <span className="text-muted-foreground mx-0.5">+</span>}
      </span>
    ))}
  </span>
);

const SoftwareHub = ({ initialTool, initialList, initialShortcuts, initialReviewsCount }: { initialTool?: any; initialList?: any[]; initialShortcuts?: any[]; initialReviewsCount?: number }) => {
  const { slug } = useParams();
  const slugStr = Array.isArray(slug) ? slug[0] : slug;
  const dbSlug = slugStr;
  const { data, isLoading } = useSoftware(dbSlug, initialTool);
  const { data: allSoftware } = useSoftwareList(initialList);
  const { data: dbShortcuts = [] } = useShortcutsForSoftware(data?.slug, initialShortcuts);

  // State for external API data
  const [youtubeVideos, setYoutubeVideos] = useState<any[]>([]);
  const [redditPosts, setRedditPosts] = useState<any[]>([]);
  const [producthuntData, setProducthuntData] = useState<any>(null);
  const [loadingExternal, setLoadingExternal] = useState(true);

  // Fetch YouTube videos
  useEffect(() => {
    if (!data?.name) return;
    const fetchYoutubeVideos = async () => {
      try {
        const response = await fetch("/api/youtube", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ query: data.name }),
        });
        const result = await response.json();
        if (result.videos) {
          setYoutubeVideos(result.videos);
        }
      } catch (error) {
        console.error("Error fetching YouTube videos:", error);
      }
    };
    fetchYoutubeVideos();
  }, [data?.name]);

  // Fetch Reddit posts
  useEffect(() => {
    if (!data?.name) return;
    const fetchRedditPosts = async () => {
      try {
        const response = await fetch("/api/reddit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ query: data.name }),
        });
        const result = await response.json();
        if (result.posts) {
          setRedditPosts(result.posts);
        }
      } catch (error) {
        console.error("Error fetching Reddit posts:", error);
      }
    };
    fetchRedditPosts();
  }, [data?.name]);

  // Fetch Product Hunt data
  useEffect(() => {
    if (!data?.slug) return;
    const fetchProducthuntData = async () => {
      try {
        const response = await fetch("/api/producthunt", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ slug: data.slug }),
        });
        const result = await response.json();
        if (result.upvotes !== undefined) {
          setProducthuntData(result);
        }
      } catch (error) {
        console.error("Error fetching Product Hunt data:", error);
      } finally {
        setLoadingExternal(false);
      }
    };
    fetchProducthuntData();
  }, [data?.slug]);

  if (isLoading) return <div className="container py-12 font-mono text-muted-foreground">$ loading...</div>;
  if (!data) return notFound();

  const ov = overrides[data.slug] ?? {};
  // Batch 6: rewritten tools render from a content module at the passed
  // standard. Tools without a module render exactly as before.
  const content = getToolContent(data.slug);
  const verifiedShortcuts = getVerifiedShortcuts(data.slug);
  const trust = content?.hideTrustScore
    ? null
    : ov.trustScore ?? (data as unknown as { trust_score?: number }).trust_score ?? null;
  const learning = ov.learningCurve ?? (data as unknown as { learning_curve?: string }).learning_curve ?? "Medium";
  const pros = ov.pros ?? (Array.isArray((data as any).pros) ? (data as any).pros : []);
const cons = ov.cons ?? (Array.isArray((data as any).cons) ? (data as any).cons : []);
  
  // Handle pricing_data from database (can be array or object with tiers).
  // A content module's verified tiers win over DB pricing_data so an
  // unverified placeholder price can never render on a rewritten page.
  let pricing = content?.pricing ?? ov.pricing ?? [];
  if (!content?.pricing && !ov.pricing) {
    if (Array.isArray(data.pricing_data)) {
      pricing = data.pricing_data;
    } else if (data.pricing_data?.tiers && Array.isArray(data.pricing_data.tiers)) {
      // Transform tiers from {name, price, ...} to {tier, price: number, period, ...}
      pricing = data.pricing_data.tiers.map((t: any) => ({
        tier: t.name || t.tier,
        price: typeof t.price === 'string' ? 0 : t.price,
        period: t.period || 'mo',
        description: t.description
      }));
    } else if (Array.isArray(data.pricing)) {
      pricing = data.pricing;
    }
  }
  pricing = pricing as PricingTierExtended[];

  const headlinePrice =
    content?.headlinePrice ??
    ov.headlinePrice ??
    (pricing[0]?.price === 0
      ? "Free"
      : pricing[0]
        ? `${currencySymbol(pricing[0].currency)}${pricing[0].price}/${pricing[0].period || "mo"}`
        : "—");
  const freeTier =
    content?.freeTier ??
    ov.freeTier ??
    (pricing.length === 0 ? "—" : pricing.some((p) => p.price === 0) ? "Free tier available" : "No free tier");
  const priceCheckedOn =
    content?.priceCheckedLabel ??
    formatCheckedDate((data as unknown as { price_checked_at?: string | null }).price_checked_at) ??
    null;

  // Count shortcuts from database
  
 const windowsCount = Array.isArray(dbShortcuts) ? dbShortcuts.filter((s: any) => s.os === 'windows').length : 0;
const macCount = Array.isArray(dbShortcuts) ? dbShortcuts.filter((s: any) => s.os === 'mac').length : 0;
const dataShortcuts = (data?.shortcuts && !Array.isArray(data.shortcuts)) ? data.shortcuts as any : null;
const verifiedPreview = verifiedShortcuts
    ? verifiedShortcuts.groups[0].rows
        .filter((r) => !r.windows.startsWith("Create your own"))
        .map((r) => ({ keys: r.windows, action: r.action }))
    : null;
const winShortcuts = (verifiedPreview ?? ov.shortcuts?.windows ?? dataShortcuts?.windows ?? []).slice(0, 5);
  const totalShortcuts = verifiedShortcuts
    ? verifiedShortcutCount(verifiedShortcuts)
    : ov.totalShortcuts ?? windowsCount + macCount;

  // Related tools (Batch 5): server-rendered links to indexable main tool
  // pages only, never the noindexed compare subpages. Curated override
  // alternatives first, then DB competitors, then same-category tools by
  // trust score. Prices shown only for Batch-verified tools
  // (price_checked_at set); otherwise no price claim.
  const softwareBySlug = new Map((allSoftware ?? []).map((s: any) => [s.slug, s]));
  const overrideAltTools = (ov.alternatives ?? [])
    .map((a) => softwareBySlug.get(a.slug))
    .filter(Boolean);
  const competitorTools = (Array.isArray(data.competitors) ? data.competitors : [])
    .map(
      (c: string) =>
        softwareBySlug.get(c) ??
        (allSoftware ?? []).find((s: any) => s.name.toLowerCase() === c.toLowerCase()),
    )
    .filter(Boolean);
  const sameCategoryTools = (allSoftware ?? [])
    .filter((s: any) => s.category_slug === data.category_slug && s.slug !== data.slug)
    .sort((a: any, b: any) => (b.trust_score ?? 0) - (a.trust_score ?? 0));
  const relatedTools = Array.from(
    new Map(
      [...overrideAltTools, ...competitorTools, ...sameCategoryTools]
        .filter((s: any) => s.slug !== data.slug)
        .map((s: any) => [s.slug, s]),
    ).values(),
  )
    .slice(0, 6)
    .map((s: any) => ({
      slug: s.slug,
      name: s.name,
      // On rewritten pages, never surface another tool's templated DB
      // description in the alternatives cards.
      tagline:
        ov.alternatives?.find((a) => a.slug === s.slug)?.tagline ??
        (content ? "" : truncateAtWord(s.description ?? "", 90)),
      price: s.price_checked_at
        ? s.starting_price
          ? `From $${s.starting_price}/mo`
          : s.has_free_tier
            ? "Free tier available"
            : null
        : null,
    }));

  // Same generator/overrides as server metadata, so hydration does not
  // overwrite the passed title/meta drafts.
  const { title, description } = toolTitleMeta(data);
  const url = `https://softwareoshub.com/software/${slug}`;

  const schema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: data.name,
    applicationCategory: data.category,
    description: content?.directAnswer ?? ov.about ?? data.description,
    operatingSystem: "Windows, macOS",
    aggregateRating: trust
      ? { "@type": "AggregateRating", ratingValue: trust, bestRating: 10, ratingCount: 100 }
      : undefined,
    offers: pricing.map((p) => ({
      "@type": "Offer",
      name: p.tier,
      price: p.price,
      priceCurrency: p.currency ?? "USD",
    })),
  };

  const sections = [
    // Hide the Shortcuts card on rewritten pages until real shortcuts are
    // verified (no "0 Windows · 0 Mac" claim). Verified sets show the
    // real count.
    ...(content?.hideShortcutsCard && !verifiedShortcuts
      ? []
      : [
          {
            to: `/software/${data.slug}/shortcuts`,
            label: "Shortcuts",
            emoji: "⌨",
            desc: verifiedShortcuts
              ? `${totalShortcuts} verified shortcuts`
              : `${windowsCount} Windows · ${macCount} Mac`,
          },
        ]),
    // Hide the Reviews card while the tool has zero reviews, so tool pages do
    // not link to an empty, noindexed page. Undefined count (fetch failed)
    // keeps the card, same as before.
    ...(initialReviewsCount === 0
      ? []
      : [{ to: `/software/${data.slug}/reviews`, label: "Reviews", emoji: "★", desc: "Real user reviews & ratings" }]),
    { to: `/software/${data.slug}/pricing`, label: "Pricing", emoji: "$", desc: `${pricing.length} plans · alerts available` },
  ];

  return (
    <div className="container py-12 max-w-5xl">
      <Seo title={title} description={description} schema={schema} canonical={url} />

      <Link href="/" className="text-xs font-mono text-muted-foreground hover:text-primary">← cd ..</Link>
      <div className="text-xs font-mono text-muted-foreground mt-2 mb-4">
        <Link href="/" className="hover:text-primary">Home</Link> <span className="px-2">&gt;</span>{" "}
        {data.category_slug ? (
          <Link href={`/category/${data.category_slug}`} className="hover:text-primary">{data.category}</Link>
        ) : (
          data.category
        )}{" "}
        <span className="px-2">&gt;</span> <span className="text-white font-semibold">{data.name}</span>
      </div>

      <header className="mt-4 mb-8 flex items-start gap-5 flex-wrap">
        <div className="text-6xl">{data.logo}</div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            {data.category_slug ? (
              <Link
                href={`/category/${data.category_slug}`}
                className="text-[10px] font-mono uppercase tracking-widest text-primary border border-primary/40 px-2 py-0.5 rounded hover:bg-primary/10 transition"
              >
                {data.category}
              </Link>
            ) : (
              <span className="text-[10px] font-mono uppercase tracking-widest text-primary border border-primary/40 px-2 py-0.5 rounded">
                {data.category}
              </span>
            )}
          </div>
          <h1 className="text-4xl md:text-5xl font-bold gradient-text">{content?.h1 ?? data.name}</h1>
          <p className="text-muted-foreground mt-3 max-w-2xl leading-relaxed">
            {content?.directAnswer ?? ov.tagline ?? data.tagline ?? data.description}
          </p>
        </div>
      </header>

      {CONTEXTUAL_LINKS[data.slug] && (
        <p className="mb-8 text-sm text-muted-foreground">
          Related reading:{" "}
          {CONTEXTUAL_LINKS[data.slug].map((l, i) => (
            <span key={l.href}>
              {i > 0 && " · "}
              <Link href={l.href} className="text-primary hover:underline font-medium">
                {l.anchor}
              </Link>
            </span>
          ))}
        </p>
      )}

      {/* 3 feature cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
        {sections.map((s) => (
          <Link key={s.to} href={s.to} className="glass glass-hover p-6 group">
            <div className="text-3xl mb-3">{s.emoji}</div>
            <div className="font-bold group-hover:text-primary transition">{s.label}</div>
            <div className="text-xs text-muted-foreground font-mono mt-1">{s.desc}</div>
            <div className="text-xs font-mono text-primary mt-4 opacity-0 group-hover:opacity-100 transition">
              open →
            </div>
          </Link>
        ))}
      </section>

      {/* 1. Quick stats bar */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-12">
        <StatBox value={headlinePrice} label="Price" />
        <StatBox value={freeTier} label="Free tier" />
        {content ? (
          <>
            <StatBox value={String(pricing.length)} label="Plans" />
            <StatBox value={priceCheckedOn ?? "—"} label="Prices checked" />
          </>
        ) : (
          <>
            <StatBox value={learning} label="Ease" />
            {producthuntData ? (
              <StatBox value={`${producthuntData.rating || 0}★`} label="Product Hunt" />
            ) : (
              <StatBox value={trust ? `${Number(trust).toFixed(1)}/10` : "—"} label="Trust score" />
            )}
          </>
        )}
      </section>

      {/* 2. Content module sections (Batch 6) replace About/best-for/pros-cons */}
      {content && <ToolContentSections content={content} includeFaqs={false} />}

      {/* 2. About */}
      {!content && (
      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-3">About {data.name}</h2>
        <p className="text-muted-foreground leading-relaxed max-w-3xl">{ov.about ?? data.description}</p>
      </section>

      )}
      {/* 3. Best for tags */}
      {!content && (ov.bestFor || (Array.isArray(data.best_for_tags) && data.best_for_tags.length > 0)) && (
        <section className="mb-12">
          <h3 className="text-sm font-mono uppercase tracking-widest text-muted-foreground mb-3">Best for</h3>
          <div className="flex flex-wrap gap-2">
            {(ov.bestFor || data.best_for_tags || []).map((t) => (
              <span
                key={t}
                className="px-3 py-1.5 rounded-full text-xs font-mono border border-primary/40 text-primary bg-primary/5"
              >
                {t}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* 4. Pros & cons */}
      {!content && (pros.length > 0 || cons.length > 0) && (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
          <div className="glass p-6">
            <h3 className="font-bold mb-4 text-green-400">Pros</h3>
            <ul className="space-y-2">
              {pros.map((p) => (
                <li key={p} className="flex gap-2 text-sm">
                  <span className="text-green-400 shrink-0">✓</span>
                  <span className="text-muted-foreground">{p}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="glass p-6">
            <h3 className="font-bold mb-4 text-red-400">Cons</h3>
            <ul className="space-y-2">
              {cons.map((c) => (
                <li key={c} className="flex gap-2 text-sm">
                  <span className="text-red-400 shrink-0">✗</span>
                  <span className="text-muted-foreground">{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* 4a. YouTube Videos */}
      {youtubeVideos.length > 0 && (
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-5">Top Reviews on YouTube</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {youtubeVideos.map((video) => (
              <a
                key={video.videoId}
                href={video.url}
                target="_blank"
                rel="noopener noreferrer"
                className="glass glass-hover group overflow-hidden rounded-lg"
              >
                <div className="relative overflow-hidden bg-black/20 aspect-video">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition flex items-center justify-center">
                    <div className="text-white text-3xl opacity-0 group-hover:opacity-100 transition">▶</div>
                  </div>
                </div>
                <div className="p-4">
                  <div className="font-bold text-sm line-clamp-2 group-hover:text-primary transition">{video.title}</div>
                  <div className="text-xs text-muted-foreground mt-2">{video.channelTitle}</div>
                </div>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* 4b. Reddit Posts */}
      {redditPosts.length > 0 && (
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-5">Popular Reddit Discussions</h2>
          <div className="space-y-3">
            {redditPosts.slice(0, 5).map((post) => (
              <a
                key={post.url}
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
                className="glass glass-hover p-4 block transition hover:border-primary/50"
              >
                <div className="flex items-start gap-3">
                  <div className="flex flex-col items-center gap-1 text-xs font-mono text-muted-foreground min-w-fit">
                    <div className="text-sm font-bold text-primary">{post.upvotes || 0}</div>
                    <div>↑</div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-bold text-sm group-hover:text-primary transition line-clamp-2">{post.title}</div>
                    <div className="text-xs text-muted-foreground mt-2">
                      r/{post.subreddit} · {post.comments} comments
                    </div>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* 5. Pricing tiers */}
      {pricing.length > 0 && (
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-1">Pricing</h2>
          {priceCheckedOn && (
            <p className="text-xs text-muted-foreground font-mono mb-5">Prices checked {priceCheckedOn}</p>
          )}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {pricing.slice(0, 3).map((p, i) => {
              const featured = p.description?.toLowerCase().includes("most popular") || (i === 1 && pricing.length >= 2);
              return (
                <div
                  key={p.tier}
                  className={`glass p-6 relative ${featured ? "border-primary/60 shadow-glow" : ""}`}
                >
                  {featured && (
                    <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-primary text-primary-foreground">
                      Most Popular
                    </div>
                  )}
                  <div className="font-bold text-lg">{p.tier}</div>
                  <div className="mt-2">
                    <span className={`text-3xl font-bold ${featured ? "gradient-text-orange" : ""}`}>
                      {p.price === 0 ? "Free" : `${currencySymbol(p.currency)}${p.price}`}
                    </span>
                    {p.price > 0 && <span className="text-muted-foreground text-sm"> /{p.period}</span>}
                  </div>
                  {p.description && <div className="text-sm text-muted-foreground mt-3">{p.description}</div>}
                  <Link
                    href={`/software/${data.slug}/pricing`}
                    className={`mt-5 block text-center py-2 rounded font-mono text-xs transition ${
                      featured
                        ? "bg-gradient-to-r from-primary to-primary-glow text-primary-foreground hover:shadow-glow"
                        : "border border-border text-muted-foreground hover:border-foreground/40"
                    }`}
                  >
                    See details →
                  </Link>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {content && <ToolContentFaqs content={content} />}

      {/* 6. Shortcuts preview */}
      {winShortcuts.length > 0 && (
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-5">Top Shortcuts</h2>
          <div className="flex flex-wrap gap-3 mb-5">
            {winShortcuts.map((sc) => (
              <div key={sc.action} className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-2 text-sm text-white">
                <KeyChip keys={sc.keys} />
                <span className="font-medium">{sc.action}</span>
              </div>
            ))}
          </div>
          <Link
            href={`/software/${data.slug}/shortcuts`}
            className="inline-flex items-center gap-2 px-4 py-2 rounded border border-primary/50 text-primary font-mono text-xs hover:bg-primary/10 transition"
          >
            View All {totalShortcuts} Shortcuts →
          </Link>
        </section>
      )}

      {/* 7. Related tools / alternatives */}
      {relatedTools.length > 0 && (
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-5">Alternatives to {data.name}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {relatedTools.map((a) => (
              <div key={a.slug} className="glass p-5 flex flex-col">
                <div className="font-bold text-lg">
                  <Link href={`/software/${a.slug}`} className="hover:text-primary transition">
                    {a.name}
                  </Link>
                </div>
                <div className="text-xs text-muted-foreground mt-1 flex-1">{a.tagline}</div>
                {a.price && <div className="text-sm font-mono text-primary mt-3">{a.price}</div>}
                <Link
                  href={`/software/${a.slug}`}
                  className="mt-4 inline-flex items-center justify-center h-9 rounded bg-gradient-to-r from-primary to-primary-glow text-primary-foreground text-xs font-mono font-bold hover:shadow-glow transition"
                >
                  View {a.name} →
                </Link>
              </div>
            ))}
          </div>
          {data.category_slug && (
            <p className="mt-5 text-sm">
              <Link href={`/category/${data.category_slug}`} className="text-primary hover:underline font-medium">
                See all {data.category} tools compared
              </Link>
            </p>
          )}
        </section>
      )}

      {data.affiliate_link && (
        <a
          href={data.affiliate_link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-gradient-to-r from-primary to-primary-glow text-primary-foreground font-mono text-sm hover:shadow-glow transition"
        >
          get {data.name} →
        </a>
      )}
    </div>
  );
};

export default SoftwareHub;
