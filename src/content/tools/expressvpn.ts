import type { ToolContent } from "./types";

/**
 * ExpressVPN rewrite at the Batch 6 standard (rollout step 9).
 * Prices re-verified on ExpressVPN's official pricing page
 * https://www.expressvpn.com/pricing, checked 24 Dec 2026,
 * headline unchanged from Batch 3 (20 Dec 2026): Basic $2.99/mo
 * billed $83.72 for the first 28 months (2 years + 4 months),
 * renews $99.95/year, 10 simultaneous devices; Advanced
 * $4.49/mo billed $125.72/28mo, renews $119.95/year, 12 devices;
 * Express Pro $7.49/mo billed $209.72/28mo, renews $199.95/year,
 * 14 devices, dedicated IP included; VIP $8.49/mo billed
 * $237.72/28mo, renews $219.95/year. 30-day money-back
 * guarantee for new users, servers in 126 countries, per the
 * pricing page. No free tier. Monthly and 1-year prices were
 * not shown on the pricing view checked, so they are not
 * published here. No testing claim, no trust score, no rating,
 * no affiliate link.
 */
export const expressvpnContent: ToolContent = {
  slug: "expressvpn",
  h1: "ExpressVPN",
  directAnswer:
    "ExpressVPN is a paid VPN with no free tier. Basic costs $2.99 a month billed $83.72 for the first 28 months, then renews at $99.95 a year, covering 10 devices at once with a 30-day money-back guarantee for new users. Advanced, Pro and VIP add devices and extras. Prices checked 24 Dec 2026.",
  hideTrustScore: true,
  hideShortcutsCard: true,
  headlinePrice: "$2.99/mo",
  freeTier: "No free tier",
  priceCheckedLabel: "24 Dec 2026",
  pricing: [
    {
      tier: "Basic, 2 years + 4 months",
      price: 2.99,
      period: "mo",
      description: "Billed $83.72 for the first 28 months. Renews at $99.95/year. 10 simultaneous devices, Advanced Protection.",
    },
    {
      tier: "Advanced, 2 years + 4 months",
      price: 4.49,
      period: "mo",
      description: "Billed $125.72 for the first 28 months. Renews at $119.95/year. 12 simultaneous devices.",
    },
    {
      tier: "Express Pro, 2 years + 4 months",
      price: 7.49,
      period: "mo",
      description: "Billed $209.72 for the first 28 months. Renews at $199.95/year. 14 simultaneous devices, dedicated IP included.",
    },
    {
      tier: "VIP, 2 years + 4 months",
      price: 8.49,
      period: "mo",
      description: "Billed $237.72 for the first 28 months. Renews at $219.95/year. Adds 24/7 VIP chat support via WhatsApp.",
    },
  ],
  sections: [
    {
      heading: "Who ExpressVPN is for",
      paragraphs: [
        "ExpressVPN fits people who want a mainstream VPN that is simple to live with: install the app, pick a country, connect. ExpressVPN's pricing page lists servers in 126 countries and 10 simultaneous devices on Basic, which covers a typical household's phones, laptops and TV without counting.",
        "It also fits travellers. A wide country list matters when you need a home-country IP abroad or a local server for lower latency, and the 30-day money-back guarantee for new users lets you test it on your own routes and services before the money is committed.",
      ],
    },
    {
      heading: "Who should skip ExpressVPN",
      paragraphs: [
        "Skip ExpressVPN if you need a free plan. There is no free tier, only the 30-day guarantee on paid plans. Proton VPN and Urban VPN both have real free tiers checked on this site.",
        "Skip the higher tiers unless you need what they add. Advanced, Express Pro and VIP mainly raise the device limit to 12, 14 and beyond, add a dedicated IP on Pro, and WhatsApp support on VIP. Basic already includes the VPN and Advanced Protection blocking ads, trackers and malicious sites, per the pricing page. Most households will not use 14 simultaneous connections.",
        "Also do the renewal maths. Basic renews at $99.95 a year after the first 28 months, about $8.33 a month. That is cheaper to renew than NordVPN Basic at $139.08 a year, but still nearly three times the intro monthly rate. Surfshark Starter renews lower again at $79 a year per its terms, checked December 2026.",
      ],
    },
    {
      heading: "Plans compared: Basic, Advanced, Pro and VIP",
      paragraphs: [
        "Prices re-verified on ExpressVPN's official pricing page on 24 Dec 2026. Every tier shown is the 2-year plan with 4 extra months, billed upfront for 28 months, in USD with sales tax applied at checkout where applicable. Monthly and 1-year prices were not displayed on the pricing view checked, so they are not guessed here.",
      ],
      table: {
        headers: ["Plan", "Price", "What you get"],
        rows: [
          [
            "Basic",
            "$2.99/mo billed $83.72 for 28 months, renews $99.95/year",
            "High-speed VPN, 10 simultaneous devices, Advanced Protection. Dedicated IP available as an add-on.",
          ],
          [
            "Advanced",
            "$4.49/mo billed $125.72 for 28 months, renews $119.95/year",
            "Everything in Basic with 12 simultaneous devices. Dedicated IP still an add-on.",
          ],
          [
            "Express Pro",
            "$7.49/mo billed $209.72 for 28 months, renews $199.95/year",
            "Everything in Advanced with 14 simultaneous devices and a dedicated IP included.",
          ],
          [
            "VIP",
            "$8.49/mo billed $237.72 for 28 months, renews $219.95/year",
            "Everything in Express Pro plus 24/7 VIP chat support via WhatsApp and early access to new products.",
          ],
        ],
      },
      note: "Source: expressvpn.com pricing page, checked 24 Dec 2026. The honest summary: Basic is the plan most people should buy. Pay more only for a device limit you will actually hit or a dedicated IP you actually need.",
    },
    {
      heading: "Key features, in plain words",
      bullets: [
        "Servers in 126 countries, per ExpressVPN's pricing page.",
        "10 simultaneous devices on Basic, 12 on Advanced, 14 on Express Pro.",
        "Advanced Protection blocking ads, trackers, malicious sites and adult sites, listed on Basic.",
        "Dedicated IP available as an add-on on Basic and Advanced, included on Express Pro.",
        "30-day money-back guarantee for new users: ask Support within 30 days for a refund.",
        "VIP tier adds a dedicated WhatsApp support channel with senior specialists; ExpressVPN states the phone number is used only for that support, never marketing.",
      ],
      note: "Feature descriptions are ExpressVPN's own, from expressvpn.com, checked 24 Dec 2026. We have not speed-tested ExpressVPN for this page, so its up to 40Gbps server claim is reported as a vendor claim, not our measurement.",
    },
    {
      heading: "ExpressVPN alternatives worth comparing",
      paragraphs: [
        "Prices checked 20 to 24 Dec 2026 from each vendor's official pricing page. Each alternative links to its own page on this site. For the three-way verdict, read our NordVPN vs ExpressVPN vs Surfshark comparison.",
      ],
      table: {
        headers: ["Alternative", "Free plan", "Paid starting price", "Why people compare it"],
        rows: [
          [{ text: "NordVPN", href: "/software/nordvpn" }, "No", "Basic $2.99/mo billed $80.73 for 27 months, checked 24 Dec 2026", "Same headline price, bigger bundle on higher plans, pricier renewal"],
          [{ text: "Surfshark", href: "/software/surfshark" }, "No", "Starter $2.09/mo billed $56.43 for 27 months, checked 24 Dec 2026", "Cheaper long plan and unlimited devices"],
          [{ text: "Proton VPN", href: "/software/protonvpn" }, "Yes", "Plus $3.49/mo, checked 20 Dec 2026", "Real free tier plus privacy focus"],
          [{ text: "CyberGhost", href: "/software/cyberghost" }, "No", "$2.19/mo, checked 20 Dec 2026", "Budget long-plan rate, no free tier"],
          [{ text: "Mullvad", href: "/software/mullvad" }, "No", "€5/mo flat, checked 20 Dec 2026", "Flat monthly price, no long-plan lock-in"],
          [{ text: "Norton VPN", href: "/software/norton-vpn" }, "No", "$2.66/mo, checked 24 Dec 2026", "Standalone VPN from the Norton antivirus family"],
        ],
      },
      note: "Full comparison: NordVPN vs ExpressVPN vs Surfshark, and best VPN services compared in the VPN category. Choose ExpressVPN for simple apps and the cheapest renewal of the two $2.99 rivals; choose Surfshark for price and unlimited devices; choose Proton or Urban for a free tier.",
    },
  ],
  faqs: [
    {
      q: "How much does ExpressVPN cost?",
      a: "Basic is $2.99 a month billed $83.72 for the first 28 months, Advanced $4.49 a month billed $125.72, Express Pro $7.49 a month billed $209.72 and VIP $8.49 a month billed $237.72, all on the 2-year plan with 4 extra months. Prices re-verified on expressvpn.com on 24 Dec 2026, USD before sales tax.",
    },
    {
      q: "Does ExpressVPN have a free plan or free trial?",
      a: "No free tier is listed on the official pricing page checked 24 Dec 2026. New users get a 30-day money-back guarantee, which is the risk-free way to test it.",
    },
    {
      q: "What does ExpressVPN renew at?",
      a: "Basic renews at $99.95 a year, Advanced at $119.95, Express Pro at $199.95 and VIP at $219.95, per the pricing page. Basic renewal works out to about $8.33 a month, nearly three times the intro rate.",
    },
    {
      q: "How many devices can I use ExpressVPN on?",
      a: "10 simultaneous devices on Basic, 12 on Advanced and 14 on Express Pro, per the pricing page checked 24 Dec 2026. If you need more, Surfshark allows unlimited simultaneous devices.",
    },
    {
      q: "Basic, Advanced, Pro or VIP: which ExpressVPN plan should I pick?",
      a: "Basic for almost everyone: the full VPN, 10 devices and Advanced Protection. Advanced only raises devices to 12. Pro adds 14 devices and an included dedicated IP. VIP adds WhatsApp support. Pay for those only if you will use them.",
    },
    {
      q: "How many countries does ExpressVPN have servers in?",
      a: "ExpressVPN's pricing page states servers in 126 countries, checked 24 Dec 2026. That wide spread is its main strength for travel and regional content.",
    },
    {
      q: "Is the $2.99 ExpressVPN price really per month?",
      a: "It is the monthly equivalent of one upfront payment: $83.72 covers the first 28 months. You do not pay $2.99 each month, and Basic then renews at $99.95 a year.",
    },
    {
      q: "Can I get an ExpressVPN refund?",
      a: "New users can ask Support for a refund within the first 30 days under the money-back guarantee stated on the pricing page.",
    },
    {
      q: "ExpressVPN or NordVPN: which is better value?",
      a: "Both headline at $2.99 a month on long plans checked 24 Dec 2026. ExpressVPN Basic is $83.72 for 28 months renewing at $99.95 a year; NordVPN Basic is $80.73 for 27 months renewing at $139.08 a year. ExpressVPN is cheaper over time, NordVPN offers bigger bundles. Our three-way comparison page breaks it down.",
    },
    {
      q: "ExpressVPN or Surfshark: which should I choose?",
      a: "Surfshark Starter at $2.09 a month billed $56.43 for 27 months is cheaper and allows unlimited devices. ExpressVPN counters with servers in 126 countries and simple apps. On price alone, Surfshark wins; on country spread, ExpressVPN does.",
    },
    {
      q: "What is Advanced Protection in ExpressVPN?",
      a: "ExpressVPN lists it on Basic as blocking ads, trackers, malicious sites and adult sites. It is included in the plan, not a separate add-on, per the pricing page.",
    },
    {
      q: "Does ExpressVPN include a dedicated IP?",
      a: "Only on Express Pro, where it is included. On Basic and Advanced a dedicated IP is available as a paid add-on, per the pricing page checked 24 Dec 2026.",
    },
    {
      q: "Is ExpressVPN fast?",
      a: "ExpressVPN claims high-speed servers up to 40Gbps on its pricing page. We have not speed-tested it for this page, so treat that as a vendor claim and use the 30-day guarantee to test your own connection.",
    },
    {
      q: "Is ExpressVPN good for travel?",
      a: "Servers in 126 countries and simple apps make it a common travel pick, and 10 devices on Basic covers a family's kit. No VPN can guarantee access in every country or to every service, so test during the guarantee window.",
    },
    {
      q: "Why does ExpressVPN show a crossed-out $419.72?",
      a: "That is the undiscounted total for 28 months at the monthly rate. The page presents Basic as save 80 percent against that figure. Judge the deal on the $83.72 you pay and the $99.95 yearly renewal, not the crossed-out number.",
    },
    {
      q: "When were these ExpressVPN prices checked?",
      a: "Re-verified 24 Dec 2026 on ExpressVPN's official pricing page at expressvpn.com, headline unchanged from the 20 Dec 2026 check. Confirm the total, tax and renewal price at checkout before paying.",
    },
  ],
};
