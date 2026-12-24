import type { ToolContent } from "./types";

/**
 * NordVPN rewrite at the Batch 6 standard (rollout step 8).
 * Prices re-verified on NordVPN's official pricing page
 * https://nordvpn.com/pricing/, checked 24 Dec 2026, headline
 * unchanged from Batch 3 (20 Dec 2026): Basic $2.99/mo billed
 * $80.73 for the first 27 months (2 years + 3 extra months),
 * renews $139.08/year; Complete $3.99/mo billed $107.73/27mo,
 * renews $219.48/year; Prime $6.99/mo billed $188.73/27mo,
 * renews $296.28/year. All plans: 10 devices at once, 30-day
 * money-back guarantee, thousands of servers in 225+ locations,
 * per the pricing page. No free tier. Monthly and 1-year rates
 * were not shown on the default pricing view checked, so they
 * are not published here. No testing claim, no trust score,
 * no rating, no affiliate link.
 */
export const nordvpnContent: ToolContent = {
  slug: "nordvpn",
  h1: "NordVPN",
  directAnswer:
    "NordVPN is a paid VPN with no free tier. Basic costs $2.99 a month billed $80.73 for the first 27 months, then renews at $139.08 a year, covering 10 devices at once with a 30-day money-back guarantee. Complete and Prime add antivirus, a password manager and identity tools. Prices checked 24 Dec 2026.",
  hideTrustScore: true,
  hideShortcutsCard: true,
  headlinePrice: "$2.99/mo",
  freeTier: "No free tier",
  priceCheckedLabel: "24 Dec 2026",
  pricing: [
    {
      tier: "Basic, 2 years + 3 months",
      price: 2.99,
      period: "mo",
      description: "Billed $80.73 for the first 27 months. Renews at $139.08/year. Secure, fast VPN, 10 devices at once.",
    },
    {
      tier: "Complete, 2 years + 3 months",
      price: 3.99,
      period: "mo",
      description: "Billed $107.73 for the first 27 months. Renews at $219.48/year. Adds anti-malware, password manager, 1 TB cloud storage.",
    },
    {
      tier: "Prime, 2 years + 3 months",
      price: 6.99,
      period: "mo",
      description: "Billed $188.73 for the first 27 months. Renews at $296.28/year. Adds Coveron identity protection. Extra terms apply.",
    },
  ],
  sections: [
    {
      heading: "Who NordVPN is for",
      paragraphs: [
        "NordVPN fits people who want one mainstream VPN for privacy, public Wi-Fi and streaming libraries, with apps on every platform and 10 devices connected at once on a single account. NordVPN's pricing page lists thousands of servers covering 225+ locations, so there is usually a nearby server wherever you are.",
        "It also fits buyers who want the extras bundled. Complete adds anti-malware and browsing protection, a cross-platform password manager and 1 TB of encrypted cloud storage. Prime adds Coveron identity protection on top. If you would buy those tools separately anyway, the bundle can make sense; if you only want the VPN, Basic is the honest pick.",
      ],
    },
    {
      heading: "Who should skip NordVPN",
      paragraphs: [
        "Skip NordVPN if you need a free plan. There is no free tier, only a 30-day money-back guarantee on paid plans. Proton VPN and Urban VPN both have real free tiers checked on this site.",
        "Skip it, or at least set a renewal reminder, if the renewal price would hurt. Basic jumps from $80.73 for the first 27 months to $139.08 every year after that, roughly $11.59 a month. The intro price is not the long-term price, and the same applies to Complete at $219.48 a year and Prime at $296.28 a year.",
        "Also compare before buying if device count is your main need. Surfshark Starter at $2.09/mo on its long plan allows unlimited simultaneous devices, while NordVPN caps every plan at 10. Prices checked 20 to 24 Dec 2026.",
      ],
    },
    {
      heading: "Plans compared: Basic, Complete and Prime",
      paragraphs: [
        "Prices re-verified on NordVPN's official pricing page on 24 Dec 2026. All three plans include the VPN, 10 devices at once and the 30-day money-back guarantee. The monthly figures are the first-term total divided by 27 months (2 years plus 3 extra months), billed upfront, with sales tax possibly added.",
      ],
      table: {
        headers: ["Plan", "Price", "What you get"],
        rows: [
          [
            "Basic",
            "$2.99/mo billed $80.73 for 27 months, renews $139.08/year",
            "Secure, fast VPN on 10 devices. The right plan if you only want the VPN.",
          ],
          [
            "Complete",
            "$3.99/mo billed $107.73 for 27 months, renews $219.48/year",
            "Everything in Basic plus anti-malware and browsing protection, password manager, 1 TB encrypted cloud storage, bank transaction monitoring and Dark Web Monitor Pro.",
          ],
          [
            "Prime",
            "$6.99/mo billed $188.73 for 27 months, renews $296.28/year",
            "Everything in Complete plus Coveron advanced identity protection. Additional terms apply, per NordVPN.",
          ],
        ],
      },
      note: "Source: nordvpn.com pricing page, checked 24 Dec 2026. The renewal is the number to budget on: one renewal year of Basic costs more than the whole first 27 months. Turn off auto-renewal or set a reminder before the first term ends.",
    },
    {
      heading: "Key features, in plain words",
      bullets: [
        "10 devices secured at once on every plan, per the pricing page compare table.",
        "Thousands of servers covering 225+ locations, per NordVPN.",
        "Scam and phishing protection, ad and tracker blocker listed in the plan comparison.",
        "Dark Web Monitor for up to 5 email addresses; the Pro version on higher plans covers up to 8 emails plus phone, card and ID numbers.",
        "Complete and Prime add anti-malware powered by next-gen antivirus, a password manager and 1 TB of encrypted cloud storage.",
        "Dedicated IP available as a paid add-on at checkout.",
        "30-day money-back guarantee on all plans: full refund if you ask within 30 days of buying.",
      ],
      note: "Feature descriptions are NordVPN's own, from nordvpn.com, checked 24 Dec 2026. We have not speed-tested NordVPN for this page, so there is no speed or streaming claim here beyond what NordVPN itself states.",
    },
    {
      heading: "NordVPN alternatives worth comparing",
      paragraphs: [
        "Prices checked 20 to 24 Dec 2026 from each vendor's official pricing page. Each alternative links to its own page on this site. For the three-way verdict, read our NordVPN vs ExpressVPN vs Surfshark comparison.",
      ],
      table: {
        headers: ["Alternative", "Free plan", "Paid starting price", "Why people compare it"],
        rows: [
          [{ text: "ExpressVPN", href: "/software/expressvpn" }, "No", "Basic $2.99/mo billed $83.72 for 28 months, checked 24 Dec 2026", "Same headline price, simple apps, servers in 126 countries"],
          [{ text: "Surfshark", href: "/software/surfshark" }, "No", "Starter $2.09/mo billed $56.43 for 27 months, checked 24 Dec 2026", "Cheaper long plan and unlimited devices"],
          [{ text: "Proton VPN", href: "/software/protonvpn" }, "Yes", "Plus $3.49/mo, checked 20 Dec 2026", "Real free tier plus privacy focus"],
          [{ text: "CyberGhost", href: "/software/cyberghost" }, "No", "$2.19/mo, checked 20 Dec 2026", "Budget long-plan rate, no free tier"],
          [{ text: "Mullvad", href: "/software/mullvad" }, "No", "€5/mo flat, checked 20 Dec 2026", "Flat monthly price, no long-plan lock-in"],
          [{ text: "Astrill", href: "/software/astrill" }, "No", "$12.50/mo billed $300 for 2 years, checked 24 Dec 2026", "Anti-blocking protocols for heavily filtered networks, at a premium"],
        ],
      },
      note: "Full comparison: NordVPN vs ExpressVPN vs Surfshark, and best VPN services compared in the VPN category. Choose NordVPN for the bundle and server spread; choose Surfshark for price and devices; choose Proton or Urban for a free tier.",
    },
  ],
  faqs: [
    {
      q: "How much does NordVPN cost?",
      a: "Basic is $2.99 a month billed $80.73 for the first 27 months, Complete is $3.99 a month billed $107.73, and Prime is $6.99 a month billed $188.73, all on the 2-year plan with 3 extra months. Prices re-verified on nordvpn.com on 24 Dec 2026. Sales tax may apply.",
    },
    {
      q: "Does NordVPN have a free plan or free trial?",
      a: "No free tier is listed on the official pricing page checked 24 Dec 2026. Paid plans carry a 30-day money-back guarantee, which is the risk-free way to test it.",
    },
    {
      q: "What does NordVPN renew at?",
      a: "Basic renews at $139.08 a year, Complete at $219.48 a year and Prime at $296.28 a year, per the pricing page. One renewal year costs more than the entire discounted first term, so set a reminder before month 27.",
    },
    {
      q: "How many devices can I use NordVPN on?",
      a: "10 devices secured at once on every plan, per NordVPN's plan comparison checked 24 Dec 2026. If you need more, Surfshark allows unlimited simultaneous devices.",
    },
    {
      q: "Basic, Complete or Prime: which NordVPN plan should I pick?",
      a: "Basic if you only want the VPN. Complete adds anti-malware, a password manager and 1 TB of encrypted cloud storage for $1 a month more on the intro term. Prime adds Coveron identity protection and only makes sense if you want that cover and meet its terms.",
    },
    {
      q: "How many servers and locations does NordVPN have?",
      a: "NordVPN's pricing page states thousands of servers covering 225+ locations, checked 24 Dec 2026. Server counts change as networks grow, so treat any exact number elsewhere with caution.",
    },
    {
      q: "Is the $2.99 NordVPN price really per month?",
      a: "It is the monthly equivalent of one upfront payment: $80.73 covers the first 27 months. You do not pay $2.99 each month, and renewal is $139.08 a year.",
    },
    {
      q: "Can I get a NordVPN refund?",
      a: "Yes. All plans include a 30-day money-back guarantee. NordVPN states you get a full refund if you tell them within 30 days of buying.",
    },
    {
      q: "NordVPN or ExpressVPN: which is better value?",
      a: "Both headline at $2.99 a month on long plans checked 24 Dec 2026. NordVPN Basic is $80.73 for 27 months renewing at $139.08 a year; ExpressVPN Basic is $83.72 for 28 months renewing at $99.95 a year. ExpressVPN is cheaper to renew, NordVPN offers the bigger bundle. Our three-way comparison page breaks it down.",
    },
    {
      q: "NordVPN or Surfshark: which should I choose?",
      a: "Surfshark Starter at $2.09 a month billed $56.43 for 27 months is cheaper and allows unlimited devices. NordVPN counters with 225+ locations and the Complete and Prime bundles. For a household with many devices, Surfshark usually wins on arithmetic.",
    },
    {
      q: "Does NordVPN include a password manager and cloud storage?",
      a: "Only on Complete and Prime: a cross-platform password manager and 1 TB of encrypted cloud storage. Basic is the VPN with scam and phishing protection and Dark Web Monitor for up to 5 emails.",
    },
    {
      q: "What is Dark Web Monitor?",
      a: "A NordVPN feature that watches up to 5 email addresses for data leaks. The Pro version on higher plans covers up to 8 emails plus phone, credit card and national ID numbers, per the pricing page.",
    },
    {
      q: "Can I pay for NordVPN with crypto or PayPal?",
      a: "NordVPN's pricing page is titled for buying with card, crypto or PayPal, so those payment routes are offered. Confirm the options shown for your country at checkout.",
    },
    {
      q: "Does NordVPN offer a dedicated IP?",
      a: "Yes, as a paid add-on you can add at checkout, per the plan comparison. It is not included free in any plan checked.",
    },
    {
      q: "Is NordVPN good for streaming?",
      a: "NordVPN markets its server spread across 225+ locations, which helps with regional libraries, but we have not tested streaming for this page and no VPN can guarantee access to a specific service. The 30-day guarantee lets you test your own services risk-free.",
    },
    {
      q: "When were these NordVPN prices checked?",
      a: "Re-verified 24 Dec 2026 on NordVPN's official pricing page at nordvpn.com, unchanged at the headline from the 20 Dec 2026 check. Confirm the total and renewal price at checkout before paying.",
    },
  ],
};
