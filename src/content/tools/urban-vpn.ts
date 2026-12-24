import type { ToolContent } from "./types";

/**
 * Urban VPN rewrite at the Batch 6 standard (rollout step 5).
 * PROTECTED page: it already ranks and clicks (pos 9.45, 3 clicks),
 * so the Batch 4 title stays and the H1 intent is unchanged.
 * Prices re-verified on Urban VPN's official Premium page
 * https://www.urban-vpn.com/get-premium/, checked 24 Dec 2026:
 * Premium $4.95/mo billed $59.40/year, $12.99 monthly, $3.99 weekly,
 * 30-day money-back guarantee on the yearly plan, 8 devices,
 * WireGuard, AES-256, Double VPN, kill switch, no-logs claim.
 * This replaces the Batch 3 figure ($2.56/mo billed $71.79), which
 * was not shown on the official page on re-check, so the meta
 * description price is corrected to match. Free Windows app and
 * browser extensions with no bandwidth limit for non-commercial use
 * per urban-vpn.com reviews/products pages, checked 24 Dec 2026.
 * Server and country counts differ across Urban's own pages
 * (85 x 10Gbps servers / 87 countries on the Premium page, 652
 * servers / 89 countries in its FAQ), so no single count is stated
 * as fact here. No testing claim, no trust score, no rating.
 */
export const urbanVpnContent: ToolContent = {
  slug: "urban-vpn",
  h1: "Urban VPN",
  directAnswer:
    "Urban VPN is a free VPN for Windows and browser extensions with no bandwidth limit for non-commercial use, while Mac, iOS and Android are Premium territory. Premium costs $4.95 a month billed $59.40 a year, or $12.99 monthly, and adds WireGuard, Double VPN, a kill switch and 8 devices. Prices checked 24 Dec 2026.",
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
      description: "Windows app and Chrome/Edge/Firefox extensions, no bandwidth limit, non-commercial use.",
    },
    {
      tier: "Premium 1 Year",
      price: 4.95,
      period: "mo",
      description: "Billed $59.40/year. WireGuard, Double VPN, kill switch, 8 devices, 30-day money-back guarantee on yearly plan.",
    },
    {
      tier: "Premium Monthly",
      price: 12.99,
      period: "mo",
      description: "Billed monthly. Same Premium features, no yearly discount.",
    },
    {
      tier: "Premium Weekly",
      price: 3.99,
      period: "wk",
      description: "Billed $3.99 every week. Short-term option, most expensive over a year.",
    },
  ],
  sections: [
    {
      heading: "Who Urban VPN is for",
      paragraphs: [
        "Urban VPN fits Windows users who want a free VPN without a data cap. Urban states the Windows app and browser extensions are free with no bandwidth limit and no time limit, for non-commercial use, and the extension needs no account to try. For occasional use on public Wi-Fi or checking how a site looks from another country, that free tier is the whole appeal.",
        "Premium fits people who also need phones and Mac covered. One Premium account covers up to 8 devices, and Urban lists WireGuard with AES-256 encryption, Double VPN, a kill switch and a no-logs policy on Premium. The yearly plan at $59.40 carries a 30-day money-back guarantee.",
      ],
    },
    {
      heading: "Who should skip Urban VPN",
      paragraphs: [
        "Skip the free tier for work. Urban limits free use to non-commercial purposes, and free cover is Windows and browser extensions; Mac, iOS and full Android use sit behind Premium. Urban's own pages also differ on Android free limits, so check the app before relying on free Android use.",
        "Skip Premium at the monthly or weekly price. $12.99 a month and $3.99 a week are poor value next to standalone VPNs checked on this site on 20 Dec 2026, such as Surfshark Starter at $2.09/mo and NordVPN or ExpressVPN Basic at $2.99/mo on long plans. Even the yearly $4.95/mo equivalent is above those, so Premium only makes sense if you specifically want Urban's apps on 8 devices.",
        "Also read the fine print before paying. Server and country counts differ across Urban's own pages, and offers rotate, so confirm the plan, total and renewal terms at checkout rather than trusting any single page, including this one.",
      ],
    },
    {
      heading: "Free vs Premium: what each plan includes",
      paragraphs: [
        "Prices checked on Urban VPN's official Premium page on 24 Dec 2026. The yearly figure is billed at once for the year, not monthly.",
      ],
      table: {
        headers: ["Plan", "Price", "What you get"],
        rows: [
          [
            "Free",
            "Free",
            "Windows app and Chrome, Edge and Firefox extensions. No bandwidth limit and no time limit per Urban, non-commercial use only. Mac, iOS and full Android are not included.",
          ],
          [
            "Premium 1 Year",
            "$4.95/mo billed $59.40/year",
            "Everything in Free plus Mac, iOS and Android apps, WireGuard, AES-256 encryption, Double VPN, kill switch, up to 8 devices, 30-day money-back guarantee.",
          ],
          [
            "Premium Monthly",
            "$12.99/mo billed monthly",
            "Same Premium features without the yearly discount. Cancel anytime to stop future charges.",
          ],
          [
            "Premium Weekly",
            "$3.99 billed every week",
            "Same Premium features for short-term use. Over a year this costs far more than the yearly plan.",
          ],
        ],
      },
      note: "Source: urban-vpn.com Premium page, checked 24 Dec 2026. An earlier two-year offer at $71.79 was not shown on the official page on re-check, so it is not listed here. The honest summary: the free Windows and extension tier is the product. Premium yearly is acceptable if you need mobile cover, monthly and weekly are not good value.",
    },
    {
      heading: "Key features, in plain words",
      bullets: [
        "Free Windows app and extensions: no bandwidth cap and no time limit for non-commercial use, per Urban's own pages.",
        "WireGuard and AES-256 encryption on Premium, with Double VPN routing traffic through two servers.",
        "Kill switch on Premium, so traffic stops if the VPN connection drops.",
        "8 devices on one Premium account, covering phone, laptop, tablet and household machines.",
        "No-logs policy claimed by Urban on Premium. That is the vendor's statement; we have not audited it.",
        "30-day money-back guarantee on the yearly plan, and cancel anytime to stop recurring charges.",
      ],
      note: "Feature descriptions are Urban VPN's own, from urban-vpn.com, checked 24 Dec 2026. We have not speed-tested Urban VPN, so this page makes no speed or streaming-unblocking claim, whatever the marketing pages promise.",
    },
    {
      heading: "Urban VPN alternatives worth comparing",
      paragraphs: [
        "Prices checked 20 Dec 2026 from each vendor's official pricing page, except Urban VPN itself checked 24 Dec 2026. Each alternative links to its own page on this site.",
      ],
      table: {
        headers: ["Alternative", "Free plan", "Paid starting price", "Why people compare it"],
        rows: [
          [{ text: "Proton VPN", href: "/software/protonvpn" }, "Yes", "Plus $3.49/mo", "Free tier that also covers phones, privacy focus"],
          [{ text: "Surfshark", href: "/software/surfshark" }, "No", "Starter $2.09/mo", "Cheaper than Urban Premium yearly, unlimited devices"],
          [{ text: "NordVPN", href: "/software/nordvpn" }, "No", "Basic $2.99/mo", "Standalone specialist, streaming and privacy"],
          [{ text: "ExpressVPN", href: "/software/expressvpn" }, "No", "Basic $2.99/mo", "Simple apps, travel use"],
          [{ text: "Norton VPN", href: "/software/norton-vpn" }, "No", "Standard $2.66/mo equivalent, checked 24 Dec 2026", "Bundle with password manager and backup on higher tiers"],
        ],
      },
      note: "Full comparison: best VPN services compared. If free is the requirement, compare Urban's Windows-only free tier with Proton VPN's free plan before paying anyone.",
    },
  ],
  faqs: [
    {
      q: "Is Urban VPN really free?",
      a: "The Windows app and browser extensions are free with no bandwidth limit and no time limit, for non-commercial use, per Urban's own pages checked 24 Dec 2026. Mac, iOS and full Android use require Premium.",
    },
    {
      q: "How much does Urban VPN Premium cost?",
      a: "$4.95 a month billed $59.40 for one year, $12.99 billed monthly, or $3.99 billed weekly, checked 24 Dec 2026 on urban-vpn.com. The yearly plan carries a 30-day money-back guarantee.",
    },
    {
      q: "What does Urban VPN Premium add over free?",
      a: "Mac, iOS and Android apps, WireGuard with AES-256 encryption, Double VPN, a kill switch, dedicated Premium servers and cover for up to 8 devices on one account.",
    },
    {
      q: "Does Urban VPN work on iPhone and Mac for free?",
      a: "No. Urban lists free cover for Windows and browser extensions, while Mac, iOS and Android are Premium platforms. Android free limits differ across Urban's pages, so check the app.",
    },
    {
      q: "How many devices does Urban VPN Premium cover?",
      a: "Up to 8 devices at once on one Premium account, per Urban's Premium page checked 24 Dec 2026.",
    },
    {
      q: "Does Urban VPN keep logs?",
      a: "Urban claims a no-logs policy on Premium. That is the vendor's own statement on urban-vpn.com; we have not audited it, so treat it as a claim, not a verified fact.",
    },
    {
      q: "Is there a money-back guarantee?",
      a: "Yes, 30 days on the yearly plan, per Urban's Premium page. You can also cancel anytime to stop future recurring charges.",
    },
    {
      q: "Which Urban VPN plan is best value?",
      a: "The yearly plan at $59.40, a $4.95 monthly equivalent. Monthly at $12.99 and weekly at $3.99 cost far more over a year, and standalone VPNs on this site start lower on long plans.",
    },
    {
      q: "Can I use Urban VPN free for work?",
      a: "Urban limits free use to non-commercial purposes. For business use, buy Premium or choose a VPN whose terms allow commercial use.",
    },
    {
      q: "Does Urban VPN have a kill switch?",
      a: "Yes, on Premium. Urban lists a kill switch alongside WireGuard, AES-256 encryption and Double VPN in the Premium feature set.",
    },
    {
      q: "How many servers does Urban VPN have?",
      a: "Urban's own pages give different counts, from 85 high-speed servers in 87 countries on the Premium page to 652 servers in 89 countries in its FAQ, checked 24 Dec 2026. Because the vendor's numbers conflict, we do not state one count as fact.",
    },
    {
      q: "Urban VPN or Proton VPN: which free tier is better?",
      a: "Urban free covers Windows and browser extensions with no bandwidth limit. Proton VPN's free plan also covers phones. If you only need Windows, Urban is simpler; for mobile free use, compare Proton first.",
    },
    {
      q: "Does Urban VPN work for streaming?",
      a: "Urban markets Premium streaming servers, but we have not tested unblocking and no VPN can guarantee access to a specific service. The yearly plan's 30-day guarantee is your test window.",
    },
    {
      q: "How do I cancel Urban VPN Premium?",
      a: "Urban states you can cancel anytime to stop future recurring charges. Cancel before the renewal date and keep the confirmation, especially on weekly and monthly plans.",
    },
    {
      q: "Why did the Urban VPN price change on this page?",
      a: "An earlier two-year offer worked out to $2.56/mo billed $71.79 when checked on 20 Dec 2026. On re-check on 24 Dec 2026 the official Premium page showed $4.95/mo billed $59.40 a year instead, so this page now shows the current official price.",
    },
    {
      q: "When were these Urban VPN prices checked?",
      a: "24 Dec 2026, on Urban VPN's official Premium page at urban-vpn.com. Offers rotate, so confirm the total and renewal terms at checkout.",
    },
  ],
};
