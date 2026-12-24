import type { ToolContent } from "./types";

/**
 * Filen rewrite at the Batch 6 standard (rollout step 6).
 * Prices verified on Filen's official pricing page
 * https://filen.io/pricing (monthly Pro tiers rendered live) and
 * Filen's official hub post of 26 Nov 2026 listing regular annual
 * prices, both checked 24 Dec 2026: Starter 100 GiB €11.99/year
 * (annual only), Pro I 200 GiB €1.99/mo or €19.99/year, Pro II
 * 500 GiB €3.99/mo or €39.99/year, Pro III 2 TiB €8.99/mo or
 * €89.99/year, Pro X 10 TiB €39.99/mo or €399.99/year. Prices in
 * euros only. Free account: Filen's terms describe a lifetime free
 * trial, data deleted after 3 months of inactivity; the pricing
 * page lists 10 GiB free storage, with free storage possibly
 * excluded for VPN, Tor or proxy signups. Lifetime plans were
 * discontinued and Filen says they will not return. Features from
 * filen.io homepage and pricing page, checked 24 Dec 2026.
 * No testing claim, no trust score, no rating.
 */
export const filenContent: ToolContent = {
  slug: "filen",
  h1: "Filen",
  directAnswer:
    "Filen is end-to-end encrypted cloud storage from Germany, with files encrypted on your device before upload so Filen cannot read them. A free account exists, and paid plans run from Starter 100 GiB at €11.99 a year to Pro III 2 TiB at €8.99 a month or €89.99 a year. Prices checked 24 Dec 2026.",
  hideTrustScore: true,
  hideShortcutsCard: true,
  headlinePrice: "Free",
  freeTier: "Free tier available",
  priceCheckedLabel: "24 Dec 2026",
  pricing: [
    {
      tier: "Free",
      price: 0,
      period: "mo",
      currency: "EUR",
      description: "10 GiB free storage listed on Filen's pricing page. Data deleted after 3 months of inactivity per Filen's terms.",
    },
    {
      tier: "Starter 100 GiB",
      price: 11.99,
      period: "yr",
      currency: "EUR",
      description: "Billed €11.99/year, annual billing only. 100 GiB encrypted storage.",
    },
    {
      tier: "Pro I 200 GiB",
      price: 1.99,
      period: "mo",
      currency: "EUR",
      description: "€1.99/mo billed monthly, or €19.99 billed yearly. 200 GiB storage.",
    },
    {
      tier: "Pro II 500 GiB",
      price: 3.99,
      period: "mo",
      currency: "EUR",
      description: "€3.99/mo billed monthly, or €39.99 billed yearly. 500 GiB storage.",
    },
    {
      tier: "Pro III 2 TiB",
      price: 8.99,
      period: "mo",
      currency: "EUR",
      description: "€8.99/mo billed monthly, or €89.99 billed yearly. 2 TiB storage.",
    },
    {
      tier: "Pro X 10 TiB",
      price: 39.99,
      period: "mo",
      currency: "EUR",
      description: "€39.99/mo billed monthly, or €399.99 billed yearly. 10 TiB storage. Plans stack on one account.",
    },
  ],
  sections: [
    {
      heading: "Who Filen is for",
      paragraphs: [
        "Filen fits people who want cloud storage the provider cannot read. Filen states files are encrypted on your device with AES 256-bit client-side encryption under a zero-knowledge design, so neither Filen nor anyone else with server access can open them. The company and its servers are in Germany under GDPR, and Filen says all of its apps are open source.",
        "It also fits small budgets. Starter gives 100 GiB for €11.99 a year, and Pro I gives 200 GiB for €1.99 a month or €19.99 a year, with every feature and full encryption included in the price rather than sold as an upgrade. Plans stack, so you can combine plans on one account and grow past 10 TiB.",
      ],
    },
    {
      heading: "Who should skip Filen",
      paragraphs: [
        "Skip the free account as a forget-it archive. Filen's terms say free data is deleted after 3 months of inactivity, and Filen warns that registrations via VPN, Tor, proxies or hosting networks may be excluded from free storage. Sign up on a normal connection and log in regularly if you stay free.",
        "Skip Filen if you need dollar pricing, lifetime plans or a big-company ecosystem. Prices are listed in euros only, lifetime plans were discontinued and Filen says they will not return, and there is no office suite of Filen's own. If your work lives inside Google Workspace or Microsoft 365 documents all day, a mainstream drive will feel smoother.",
        "Also weigh company size honestly. Filen is a small German provider, not Google. That is the privacy appeal, but it means you are trusting a smaller team with long-term storage, so keep your own backup of anything irreplaceable, as you should with any cloud.",
      ],
    },
    {
      heading: "Free vs paid: what each plan includes",
      paragraphs: [
        "Prices checked on Filen's official pricing page and its 26 Nov 2026 hub post listing regular annual prices, checked 24 Dec 2026. All prices are in euros. Every paid tier lists the same feature set: unlimited bandwidth, unlimited uploads, client-side encryption, zero-knowledge technology, syncing, network drive, file sharing, unlimited notes and unlimited chats. You are paying for storage size, not features.",
      ],
      table: {
        headers: ["Plan", "Price", "Storage and notes"],
        rows: [
          [
            "Free",
            "Free",
            "10 GiB free storage listed on the pricing page. Terms: lifetime free trial, data deleted after 3 months of inactivity. VPN, Tor or proxy signups may be excluded from free storage.",
          ],
          [
            "Starter",
            "€11.99/year, annual only",
            "100 GiB. The cheapest paid step, about €1 a month equivalent.",
          ],
          [
            "Pro I",
            "€1.99/mo or €19.99/year",
            "200 GiB. Annual billing saves against twelve monthly payments.",
          ],
          [
            "Pro II",
            "€3.99/mo or €39.99/year",
            "500 GiB for larger photo and document libraries.",
          ],
          [
            "Pro III",
            "€8.99/mo or €89.99/year",
            "2 TiB, the family-archive size tier.",
          ],
          [
            "Pro X",
            "€39.99/mo or €399.99/year",
            "10 TiB. Plans stack on one account with no upper limit, per Filen.",
          ],
        ],
      },
      note: "Source: filen.io pricing page and Filen hub, checked 24 Dec 2026. The honest summary: encryption is not an upsell here, it is the product at every tier. Starter and Pro I are the value picks; Pro X only makes sense for genuinely large encrypted archives.",
    },
    {
      heading: "Key features, in plain words",
      bullets: [
        "Client-side AES 256-bit encryption with zero-knowledge design: files are encrypted before upload, and Filen states it cannot access them.",
        "Sync across devices with five sync modes, plus a network drive and Smart Sync so cloud files can be worked on like a local disk.",
        "Encrypted notes and end-to-end encrypted chats built in, with collaboration on shared files.",
        "Open source apps, GDPR compliance, and company headquarters and servers in Germany, per Filen.",
        "No speed restriction: Filen states it does not limit upload or download speed, and paid tiers list unlimited bandwidth and uploads.",
        "Developer tools including a CLI, SDKs and self-hosted WebDAV or S3 access that keeps encryption intact.",
      ],
      note: "Feature descriptions are Filen's own, from filen.io, checked 24 Dec 2026. We have not speed-tested Filen or audited its encryption, so this page makes no performance or security-audit claim beyond what Filen itself states.",
    },
    {
      heading: "Filen alternatives worth comparing",
      paragraphs: [
        "Alternative prices are not shown here because their pricing has not been vendor-verified on this site yet. Each alternative links to its own page on this site.",
      ],
      table: {
        headers: ["Alternative", "Why people compare it"],
        rows: [
          [{ text: "Proton Drive", href: "/software/proton-drive" }, "Encrypted storage from the Proton privacy suite"],
          [{ text: "Tresorit", href: "/software/tresorit" }, "End-to-end encrypted storage aimed at business teams"],
          [{ text: "MEGA", href: "/software/mega" }, "Large free tier with end-to-end encryption"],
          [{ text: "Dropbox", href: "/software/dropbox" }, "Mainstream sync and sharing, not zero-knowledge by default"],
          [{ text: "Google Drive", href: "/software/google-drive" }, "Deep Google Workspace integration, provider can access files"],
        ],
      },
      note: "Full list: cloud storage tools compared. If provider-blind encryption is the requirement, compare Filen with Proton Drive and Tresorit first. If office collaboration matters more, compare Dropbox and Google Drive.",
    },
  ],
  faqs: [
    {
      q: "Is Filen really free?",
      a: "Yes, a free account exists. Filen's pricing page lists 10 GiB of free storage, and its terms describe a lifetime free trial. Two catches: free data is deleted after 3 months of inactivity, and signups via VPN, Tor or proxy may be excluded from free storage.",
    },
    {
      q: "How much does Filen cost?",
      a: "Starter 100 GiB is €11.99 a year. Pro I 200 GiB is €1.99 a month or €19.99 a year, Pro II 500 GiB is €3.99 or €39.99, Pro III 2 TiB is €8.99 or €89.99, and Pro X 10 TiB is €39.99 or €399.99. Prices checked 24 Dec 2026 on filen.io, in euros only.",
    },
    {
      q: "Can Filen read my files?",
      a: "Filen states it cannot. Files are encrypted on your device with AES 256-bit client-side encryption under a zero-knowledge design before upload, so the provider holds encrypted data without the keys. That is Filen's stated design; we have not audited it.",
    },
    {
      q: "Where are Filen's servers?",
      a: "In Germany. Filen states its headquarters and all servers are located in Germany under German data protection law and GDPR.",
    },
    {
      q: "Does Filen still sell lifetime plans?",
      a: "No. Filen discontinued lifetime plans after its 2025 Black Friday sale and stated in November 2026 that they will not return. Previously purchased lifetime plans remain valid.",
    },
    {
      q: "Can I combine Filen plans?",
      a: "Yes. Filen states plans stack on a single account with no upper limit, each keeping its own billing cycle, so two Pro X plans give 20 TiB on one account.",
    },
    {
      q: "What happens if I stop logging in to a free Filen account?",
      a: "Filen's terms say data on free accounts is deleted after 3 months of inactivity. Log in at least once every three months, and keep your own copy of anything important.",
    },
    {
      q: "Why did I not get free storage when signing up?",
      a: "Filen warns that registrations via VPNs, Tor, proxies, relays or hosting networks may be excluded from free storage, an anti-abuse check at signup. Register on a normal residential connection if the free 10 GiB matters to you.",
    },
    {
      q: "Is Filen open source?",
      a: "Filen states all of its apps are open source, and it publishes SDKs and a CLI for developers. The server side is operated by Filen in Germany.",
    },
    {
      q: "Does Filen limit upload speed or bandwidth?",
      a: "Filen states it does not restrict speed, and paid tiers list unlimited bandwidth and unlimited uploads on the pricing page checked 24 Dec 2026.",
    },
    {
      q: "Can I mount Filen as a network drive?",
      a: "Yes. Filen offers a network drive feature with Smart Sync on desktop, plus CLI mounting and self-hosted WebDAV or S3 access for developers.",
    },
    {
      q: "Which Filen plan is best value?",
      a: "Starter at €11.99 a year for 100 GiB if that is enough space, or Pro I at €19.99 a year for 200 GiB. Annual billing is cheaper than twelve monthly payments on every Pro tier.",
    },
    {
      q: "Filen or Proton Drive: which encrypted storage?",
      a: "Both encrypt on your device. Filen's paid storage per euro is hard to beat and plans stack; Proton Drive sits inside the wider Proton suite with mail and VPN. Compare current prices on each vendor's site before deciding.",
    },
    {
      q: "Does Filen have notes and chat?",
      a: "Yes. Filen lists unlimited notes and unlimited chats on paid tiers, with encrypted notes supporting rich text, code, markdown and checklists, and end-to-end encrypted chats for collaboration.",
    },
    {
      q: "Are Filen prices in dollars?",
      a: "No, Filen lists prices in euros only and leaves currency conversion to payment providers. Your card statement will show the converted amount.",
    },
    {
      q: "When were these Filen prices checked?",
      a: "24 Dec 2026, on Filen's official pricing page at filen.io and its November 2026 hub post listing regular annual prices. Confirm the total at checkout before paying.",
    },
  ],
};
