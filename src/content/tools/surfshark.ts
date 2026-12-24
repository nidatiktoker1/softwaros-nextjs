import type { ToolContent } from "./types";

/**
 * Surfshark rewrite at the Batch 6 standard (rollout step 10).
 * Headline price re-verified 24 Dec 2026: Surfshark's official
 * order page shows Starter 24 months + 3 months extra at
 * $2.09/mo, $56.43 total, unchanged from Batch 3 (20 Dec 2026).
 * The pricing page itself renders plan prices via script, so
 * tier detail is cross-checked against December 2026 readings
 * of surfshark.com/pricing: One $2.39/mo billed $64.53/27mo,
 * One+ $3.99/mo billed $107.73/27mo, Starter 12-month $2.99/mo
 * billed $44.85/15mo, Starter monthly $18.95. Renewals per
 * Surfshark's terms: Starter $79/year, One $99/year, One+
 * $139/year; the pricing page links to a renewal price page
 * rather than printing these beside the intro prices, and
 * Surfshark notes displayed renewal prices may be part of
 * price testing, so confirm at checkout. Official pricing page
 * checked 24 Dec 2026 confirms: unlimited simultaneous devices,
 * 4500+ servers in 100 countries, audited no-logs policy claim,
 * 30-day money-back guarantee, apps for Windows, macOS, Linux,
 * Android, iOS, Android TV, Apple TV and Fire TV plus Chrome,
 * Firefox and Edge extensions. No free tier; free trial capped
 * at 3 devices per the pricing page FAQ. No testing claim, no
 * trust score, no rating, no affiliate link.
 */
export const surfsharkContent: ToolContent = {
  slug: "surfshark",
  h1: "Surfshark",
  directAnswer:
    "Surfshark is a paid VPN with no free tier, best known for unlimited simultaneous devices on one subscription. Starter costs $2.09 a month billed $56.43 for the first 27 months, then renews at $79 a year per Surfshark's terms, with 4500+ servers in 100 countries and a 30-day money-back guarantee. Prices checked 24 Dec 2026.",
  hideTrustScore: true,
  hideShortcutsCard: true,
  headlinePrice: "$2.09/mo",
  freeTier: "No free tier",
  priceCheckedLabel: "24 Dec 2026",
  pricing: [
    {
      tier: "Starter, 2 years + 3 months",
      price: 2.09,
      period: "mo",
      description: "Billed $56.43 for the first 27 months. Renews at $79/year per Surfshark terms. Unlimited devices.",
    },
    {
      tier: "One, 2 years + 3 months",
      price: 2.39,
      period: "mo",
      description: "Billed $64.53 for the first 27 months. Renews at $99/year. Adds Antivirus, Alert and Search tools.",
    },
    {
      tier: "One+, 2 years + 3 months",
      price: 3.99,
      period: "mo",
      description: "Billed $107.73 for the first 27 months. Renews at $139/year. Adds Incogni data removal, country limits apply.",
    },
    {
      tier: "Starter, 1 year + 3 months",
      price: 2.99,
      period: "mo",
      description: "Billed $44.85 for the first 15 months. Renews at $79/year. Shorter commitment, higher monthly rate.",
    },
    {
      tier: "Starter, monthly",
      price: 18.95,
      period: "mo",
      description: "Billed every month. Poor value next to the long plans; only for a short test.",
    },
  ],
  sections: [
    {
      heading: "Who Surfshark is for",
      paragraphs: [
        "Surfshark fits households. Every plan allows unlimited simultaneous device connections, per Surfshark's pricing page, so one subscription covers every phone, laptop, tablet and TV in the home without counting to 10 like NordVPN and ExpressVPN Basic. For a family, that single policy usually settles the comparison.",
        "It also fits budget buyers who will commit to a long plan. Starter at $2.09 a month billed $56.43 for 27 months is the cheapest long-plan rate among the mainstream VPNs checked on this site, below NordVPN and ExpressVPN Basic at $2.99. Surfshark lists 4500+ servers in 100 countries and an audited no-logs policy claim on its pricing page.",
      ],
    },
    {
      heading: "Who should skip Surfshark",
      paragraphs: [
        "Skip Surfshark if you need a free plan. There is no free tier. Surfshark mentions a free trial capped at 3 devices on its pricing page, and paid plans carry a 30-day money-back guarantee, but a permanent free option means Proton VPN or Urban VPN, both checked on this site.",
        "Skip the monthly plan. Starter month to month at $18.95 costs nine times the long-plan monthly rate; three monthly payments already exceed the whole 27-month deal. If you will not commit upfront, a flat-rate VPN like Mullvad at €5 a month is the honest alternative.",
        "Also budget for renewal. Starter renews at $79 a year per Surfshark's terms, about $6.58 a month, and the pricing page does not print that figure beside the $2.09 intro price. It is still the cheapest renewal of the three big rivals checked here, but it is not $2.09 forever.",
      ],
    },
    {
      heading: "Plans compared: Starter, One and One+",
      paragraphs: [
        "Headline price re-verified 24 Dec 2026 on Surfshark's official order page: Starter 24 months plus 3 extra months at $2.09/mo, $56.43 total. Tier detail cross-checked against December 2026 readings of surfshark.com/pricing. Renewal prices are from Surfshark's terms; confirm yours at checkout, since Surfshark notes displayed renewal prices may be part of price testing.",
      ],
      table: {
        headers: ["Plan", "Price", "What you get"],
        rows: [
          [
            "Starter",
            "$2.09/mo billed $56.43 for 27 months, renews $79/year",
            "The VPN with unlimited devices, ad and malware blocking. The right plan if you only want the VPN.",
          ],
          [
            "One",
            "$2.39/mo billed $64.53 for 27 months, renews $99/year",
            "Everything in Starter plus Antivirus, Alert breach monitoring and Search. Note the antivirus covers fewer devices than the unlimited VPN.",
          ],
          [
            "One+",
            "$3.99/mo billed $107.73 for 27 months, renews $139/year",
            "Everything in One plus Incogni personal data removal. Incogni availability is limited by country.",
          ],
          [
            "Starter, 1 year",
            "$2.99/mo billed $44.85 for 15 months, renews $79/year",
            "Same Starter features with a shorter first term. Costs $11.58 less upfront than the 27-month deal for 12 fewer months.",
          ],
          [
            "Starter, monthly",
            "$18.95 billed monthly",
            "Same features, no commitment, very poor value. Use the 30-day guarantee on a long plan instead.",
          ],
        ],
      },
      note: "Source: surfshark.com pricing and order pages, checked 24 Dec 2026; renewals per Surfshark terms. The step from Starter to One is small on the intro term, $8.10 over 27 months, but renewal rises from $79 to $99 a year. Buy extras you will actually use.",
    },
    {
      heading: "Key features, in plain words",
      bullets: [
        "Unlimited simultaneous device connections on every plan, per Surfshark. A free trial is capped at 3 devices until it ends.",
        "4500+ servers in 100 countries, upgraded to 10Gbps, per the pricing page.",
        "Audited no-logs policy claim: Surfshark states it does not track, log or store your activities.",
        "Apps for Windows, macOS, Linux, Android, iOS, Android TV, Apple TV and Fire TV, plus Chrome, Firefox and Edge extensions; router setup for consoles and smart TVs without apps.",
        "Dedicated IP and Alternative Number available as paid add-ons; dedicated IP in 20 locations.",
        "30-day money-back guarantee: ask for a refund within 30 days of signing up.",
      ],
      note: "Feature descriptions are Surfshark's own, from surfshark.com, checked 24 Dec 2026. We have not speed-tested Surfshark for this page, so there is no speed or streaming claim here beyond what Surfshark itself states.",
    },
    {
      heading: "Surfshark alternatives worth comparing",
      paragraphs: [
        "Prices checked 20 to 24 Dec 2026 from each vendor's official pricing page. Each alternative links to its own page on this site. For the three-way verdict, read our NordVPN vs ExpressVPN vs Surfshark comparison.",
      ],
      table: {
        headers: ["Alternative", "Free plan", "Paid starting price", "Why people compare it"],
        rows: [
          [{ text: "NordVPN", href: "/software/nordvpn" }, "No", "Basic $2.99/mo billed $80.73 for 27 months, checked 24 Dec 2026", "225+ locations and bigger bundles, but 10-device cap and $139.08 renewal"],
          [{ text: "ExpressVPN", href: "/software/expressvpn" }, "No", "Basic $2.99/mo billed $83.72 for 28 months, checked 24 Dec 2026", "Servers in 126 countries, simple apps, 10-device cap"],
          [{ text: "Proton VPN", href: "/software/protonvpn" }, "Yes", "Plus $3.49/mo, checked 20 Dec 2026", "Real free tier plus privacy focus"],
          [{ text: "CyberGhost", href: "/software/cyberghost" }, "No", "$2.19/mo, checked 20 Dec 2026", "Close budget rival, no free tier"],
          [{ text: "Mullvad", href: "/software/mullvad" }, "No", "€5/mo flat, checked 20 Dec 2026", "Flat monthly price if you refuse long plans"],
          [{ text: "Urban VPN", href: "/software/urban-vpn" }, "Yes", "Premium $4.95/mo billed $59.40/year, checked 24 Dec 2026", "Free Windows and extension tier, no bandwidth limit"],
        ],
      },
      note: "Full comparison: NordVPN vs ExpressVPN vs Surfshark, and best VPN services compared in the VPN category. Choose Surfshark for price and unlimited devices; choose NordVPN or ExpressVPN for wider country lists; choose Proton or Urban for a free tier.",
    },
  ],
  faqs: [
    {
      q: "How much does Surfshark cost?",
      a: "Starter is $2.09 a month billed $56.43 for the first 27 months, One is $2.39 a month billed $64.53 and One+ is $3.99 a month billed $107.73, all on the 2-year plan with 3 extra months. Headline re-verified on Surfshark's official order page on 24 Dec 2026.",
    },
    {
      q: "Does Surfshark have a free plan?",
      a: "No free tier. Surfshark's pricing page mentions a free trial capped at 3 devices, and paid plans include a 30-day money-back guarantee. For a permanent free VPN, Proton VPN and Urban VPN have real free tiers checked on this site.",
    },
    {
      q: "What does Surfshark renew at?",
      a: "Per Surfshark's terms, Starter renews at $79 a year, One at $99 and One+ at $139 after the first term. The pricing page links to a renewal price page instead of printing these beside the intro prices, and Surfshark notes displayed renewal prices may be part of price testing, so confirm at checkout.",
    },
    {
      q: "Is Surfshark really unlimited devices?",
      a: "Yes for the VPN: Surfshark states unlimited simultaneous device connections on every plan, so one subscription can protect a whole household. The free trial is capped at 3 devices, and bundled extras like the antivirus on One plans cover fewer devices than the VPN itself.",
    },
    {
      q: "Starter, One or One+: which Surfshark plan should I pick?",
      a: "Starter if you only want the VPN. One adds Antivirus, Alert breach monitoring and Search for $8.10 more over the first 27 months, but renews at $99 instead of $79 a year. One+ adds Incogni data removal with country limits. Buy extras you will use, remembering renewal prices.",
    },
    {
      q: "How many servers and countries does Surfshark have?",
      a: "Surfshark's pricing page states 4500+ servers in 100 countries, upgraded to 10Gbps, checked 24 Dec 2026.",
    },
    {
      q: "Is the $2.09 Surfshark price really per month?",
      a: "It is the monthly equivalent of one upfront payment: $56.43 covers the first 27 months. You do not pay $2.09 each month, Starter month to month is $18.95, and renewal is $79 a year per Surfshark's terms.",
    },
    {
      q: "Can I get a Surfshark refund?",
      a: "Yes. Surfshark offers a 30-day money-back guarantee: ask for a refund within 30 days of signing up if it is not for you.",
    },
    {
      q: "Surfshark or NordVPN: which should I choose?",
      a: "Surfshark Starter is cheaper upfront and at renewal, $56.43 for 27 months then $79 a year, against NordVPN Basic at $80.73 then $139.08 a year, and Surfshark has no device cap. NordVPN counters with 225+ locations and bigger bundles. Prices checked 24 Dec 2026; our three-way comparison page breaks it down.",
    },
    {
      q: "Surfshark or ExpressVPN: which is better value?",
      a: "Surfshark Starter at $2.09 a month with unlimited devices beats ExpressVPN Basic at $2.99 with 10 devices on arithmetic, and renews at $79 against $99.95 a year. ExpressVPN offers servers in 126 countries against Surfshark's 100. Prices checked 24 Dec 2026.",
    },
    {
      q: "Does Surfshark keep logs?",
      a: "Surfshark states an audited no-logs policy on its pricing page: it says it does not track, log or store your activities. That is the vendor's claim, reported as such; we have not audited Surfshark ourselves.",
    },
    {
      q: "What devices does Surfshark work on?",
      a: "Windows, macOS, Linux, Android, iOS, Android TV, Apple TV and Fire TV, plus Chrome, Firefox and Edge browser extensions, per the pricing page. Consoles and smart TVs without apps can connect through a router or manual setup.",
    },
    {
      q: "Does Surfshark offer a dedicated IP?",
      a: "Yes, as a paid add-on in 20 locations, per the pricing page. An Alternative Number add-on for masking your phone number is also offered. Neither is included in the plan prices above.",
    },
    {
      q: "Is Surfshark good for a family?",
      a: "It is the easiest family arithmetic of the VPNs checked here: unlimited simultaneous devices means one Starter subscription covers everyone's phones, laptops and TVs, where NordVPN and ExpressVPN Basic stop at 10. The 30-day guarantee lets the household test it.",
    },
    {
      q: "Why is Surfshark monthly billing so expensive?",
      a: "Starter month to month at $18.95 is priced to push you to long plans, a pattern across the VPN industry. Three monthly payments exceed the entire 27-month Starter deal. If you refuse long commitments, Mullvad at a flat €5 a month is the honest alternative.",
    },
    {
      q: "When were these Surfshark prices checked?",
      a: "Headline re-verified 24 Dec 2026 on Surfshark's official order page, unchanged from 20 Dec 2026; tier detail cross-checked against December 2026 readings of surfshark.com/pricing and renewals from Surfshark's terms. Confirm total, tax and renewal price at checkout before paying.",
    },
  ],
};
