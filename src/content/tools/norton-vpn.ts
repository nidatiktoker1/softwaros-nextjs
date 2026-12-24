import type { ToolContent } from "./types";

/**
 * Norton VPN rewrite at the Batch 6 standard (rollout step 3).
 * Prices and features verified on Norton's official store page
 * https://shop.norton.com/norton-vpn-content-anywhere, checked
 * 24 Dec 2026: Standard $71.76 first 27 months ($2.66/mo equivalent),
 * renews $99.99/year, 10 devices; Plus $83.76 ($3.10/mo), renews
 * $119.99/year; Ultimate $102.96 ($3.81/mo), renews $149.99/year,
 * 20 devices. 60-day money-back guarantee on annual subscriptions.
 * No testing claim, no trust score, no rating.
 */
export const nortonVpnContent: ToolContent = {
  slug: "norton-vpn",
  h1: "Norton VPN",
  directAnswer:
    "Norton VPN Standard costs $2.66 a month equivalent, billed $71.76 for the first 27 months, then renews at $99.99 a year. It covers up to 10 devices with a no-log policy, kill switch, IP rotation and Double VPN. Plus and Ultimate add scam protection, a password manager and cloud backup. Prices checked 24 Dec 2026 on Norton's official store.",
  hideTrustScore: true,
  hideShortcutsCard: true,
  headlinePrice: "$2.66/mo",
  freeTier: "No free tier",
  priceCheckedLabel: "24 Dec 2026",
  pricing: [
    {
      tier: "Standard",
      price: 2.66,
      period: "mo",
      description: "Billed $71.76 for the first 27 months, renews $99.99/year. Up to 10 devices.",
    },
    {
      tier: "Plus",
      price: 3.1,
      period: "mo",
      description: "Billed $83.76 for the first 27 months, renews $119.99/year. Adds scam protection, Dark Web Monitoring, Password Manager, 10GB cloud backup.",
    },
    {
      tier: "Ultimate",
      price: 3.81,
      period: "mo",
      description: "Billed $102.96 for the first 27 months, renews $149.99/year. Up to 20 devices, 50GB cloud backup, Parental Control.",
    },
  ],
  sections: [
    {
      heading: "Who Norton VPN is for",
      paragraphs: [
        "Norton VPN fits people who already trust the Norton name and want a VPN plus extras in one subscription. Standard covers up to 10 devices, which is generous for a household, and Norton lists a no-log policy, kill switch, IP rotation and Double VPN on every plan. Content Anywhere, included in all plans, routes supported sites automatically while other traffic stays on your chosen VPN location.",
        "It also fits buyers who want the bundle. Plus adds AI-powered scam, phishing and malware protection, Dark Web Monitoring, a password manager and 10GB of cloud backup on Windows. If you would buy those separately anyway, one Norton subscription is simpler than three.",
      ],
    },
    {
      heading: "Who should skip Norton VPN",
      paragraphs: [
        "Skip it if you want a free VPN. Norton has no free tier; the entry point is a paid subscription, with a 60-day money-back guarantee on annual plans as the safety net instead of a trial.",
        "Skip it if the renewal price matters more than the first term. Standard renews at $99.99 a year after the first 27 months, which is far above the $2.66 monthly equivalent in the headline. Standalone VPN services checked on this site on 20 Dec 2026, such as Surfshark at $2.09/mo and NordVPN or ExpressVPN at $2.99/mo on long plans, are worth comparing before the renewal lands.",
        "Also check platform limits before buying Plus or Ultimate for the extras. Cloud Backup is Windows only, Dark Web Monitoring is not available in all countries, and Parental Control does not cover macOS. Norton states feature availability varies by device and platform.",
      ],
    },
    {
      heading: "Plans and prices: what each tier includes",
      paragraphs: [
        "Prices checked on Norton's official store on 24 Dec 2026. Monthly figures are equivalents: the first term is billed as one initial payment for 27 months, then the plan renews yearly at the higher price.",
      ],
      table: {
        headers: ["Plan", "Price", "What you get"],
        rows: [
          [
            "Standard",
            "$2.66/mo equivalent, $71.76 first 27 months, renews $99.99/year",
            "VPN with IP masking and Content Anywhere on supported sites, ad blocker in desktop browsers, no-log policy, kill switch, IP rotation, Double VPN. Up to 10 devices.",
          ],
          [
            "Plus",
            "$3.10/mo equivalent, $83.76 first 27 months, renews $119.99/year",
            "Everything in Standard, plus AI-powered scam, phishing and malware protection, Dark Web Monitoring, Password Manager and 10GB cloud backup (Windows only). Up to 10 devices.",
          ],
          [
            "Ultimate",
            "$3.81/mo equivalent, $102.96 first 27 months, renews $149.99/year",
            "Everything in Plus, plus 50GB cloud backup, Parental Control and location tracking for Android and iOS child devices. Up to 20 devices.",
          ],
        ],
      },
      note: "Source: shop.norton.com Norton VPN plans page, checked 24 Dec 2026. Renewal prices are subject to change and annual renewals can be billed up to 35 days before renewal. The honest summary: Standard is the VPN. Plus only makes sense if you will use the password manager, dark web monitoring and backup. Ultimate is for families who need 20 devices and parental controls.",
    },
    {
      heading: "Key features, in plain words",
      bullets: [
        "No-log policy and kill switch: Norton lists both on every plan, so traffic stops if the VPN connection drops.",
        "IP rotation and Double VPN: extra privacy options beyond a single VPN hop, included in Standard.",
        "Content Anywhere: supported sites route automatically while other traffic stays on your selected location. Norton is clear it works with a growing list of supported sites, not every website, and does not change streaming catalogs.",
        "Ad blocker: desktop browsers only (Chrome, Edge for Windows, Firefox).",
        "Compatibility: Windows 11/10 except S mode, Windows 8/8.1 and 7 SP1, current and previous two macOS and iOS versions, Android 10+, Fire TV FireOS 8+.",
        "60-day money-back guarantee on annual subscriptions, with a full refund within 60 days of payment.",
      ],
      note: "Feature descriptions are Norton's own, from shop.norton.com, checked 24 Dec 2026. We have not speed-tested Norton VPN, so this page makes no speed or streaming-unblocking claim. Norton itself states it does not guarantee access to any specific service.",
    },
    {
      heading: "Norton VPN alternatives worth comparing",
      paragraphs: [
        "Prices checked 20 Dec 2026 from each vendor's official pricing page. Each alternative links to its own page on this site.",
      ],
      table: {
        headers: ["Alternative", "Free plan", "Paid starting price", "Why people compare it"],
        rows: [
          [{ text: "Surfshark", href: "/software/surfshark" }, "No", "Starter $2.09/mo", "Cheaper long plan, unlimited devices"],
          [{ text: "NordVPN", href: "/software/nordvpn" }, "No", "Basic $2.99/mo", "Standalone VPN specialist, streaming and privacy focus"],
          [{ text: "ExpressVPN", href: "/software/expressvpn" }, "No", "Basic $2.99/mo", "Simple apps, travel use"],
          [{ text: "Proton VPN", href: "/software/protonvpn" }, "Yes", "Plus $3.49/mo", "Real free tier if you do not want to pay at all"],
          [{ text: "Urban VPN", href: "/software/urban-vpn" }, "Yes, Windows and extensions", "Premium $4.95/mo billed yearly, checked 24 Dec 2026", "Free Windows app, Premium for mobile"],
        ],
      },
      note: "Full comparison: best VPN services compared, and our NordVPN vs ExpressVPN vs Surfshark page for the three standalone specialists. Compare renewal prices, not only first-term prices: that is where Norton gets expensive.",
    },
  ],
  faqs: [
    {
      q: "How much does Norton VPN cost?",
      a: "Standard is $71.76 for the first 27 months, a $2.66 monthly equivalent, then renews at $99.99 a year. Plus is $83.76 first term renewing $119.99 a year, Ultimate $102.96 renewing $149.99 a year. Checked 24 Dec 2026 on Norton's official store.",
    },
    {
      q: "Is there a free version of Norton VPN?",
      a: "No. Norton VPN has no free tier. Annual subscriptions carry a 60-day money-back guarantee instead. If free is essential, Proton VPN and Urban VPN on this site have real free plans.",
    },
    {
      q: "How many devices does Norton VPN cover?",
      a: "Standard and Plus cover up to 10 devices. Ultimate covers up to 20 devices. Compatibility includes Windows, Mac, Android, iOS and Fire TV, with version limits listed on Norton's store page.",
    },
    {
      q: "What is the difference between Norton VPN Standard, Plus and Ultimate?",
      a: "Standard is the VPN itself with no-log policy, kill switch, IP rotation and Double VPN. Plus adds scam protection, Dark Web Monitoring, Password Manager and 10GB cloud backup. Ultimate raises the limit to 20 devices and adds 50GB backup and Parental Control.",
    },
    {
      q: "Does Norton VPN keep logs?",
      a: "Norton lists a no-log policy on every Norton VPN plan. That is Norton's own statement on its store page, checked 24 Dec 2026; we have not audited it.",
    },
    {
      q: "What is Norton Content Anywhere?",
      a: "A feature in all Norton VPN plans that routes supported sites automatically while other traffic stays on your chosen VPN location. Norton states it works with a growing list of supported sites, not every website, and does not change streaming catalogs.",
    },
    {
      q: "Does Norton VPN work for streaming?",
      a: "Norton does not guarantee access to any specific service, and Content Anywhere does not change which shows appear on global streaming services. Treat any site promising guaranteed unblocking with caution.",
    },
    {
      q: "Is Norton VPN worth it?",
      a: "Standard at $2.66/mo equivalent for 10 devices is competitive for the first term if you want the Norton bundle. The renewal at $99.99 a year is the catch, so compare standalone VPNs before renewing.",
    },
    {
      q: "Can I get a refund on Norton VPN?",
      a: "Annual subscriptions have a 60-day money-back guarantee. Norton states a full refund is available within 60 days of payment for annual subscriptions.",
    },
    {
      q: "When does Norton VPN renew and at what price?",
      a: "After the first 27 months, yearly: Standard $99.99/year, Plus $119.99/year, Ultimate $149.99/year, unless cancelled. Annual renewal payments can be billed up to 35 days before renewal, and Norton emails the renewal price beforehand.",
    },
    {
      q: "Does Norton VPN include antivirus?",
      a: "Plus and Ultimate add AI-powered scam, phishing and malware protection, but Norton VPN is not the full Norton 360 antivirus suite. Check the plan comparison on Norton's store if full antivirus is what you need.",
    },
    {
      q: "What is Double VPN in Norton VPN?",
      a: "Double VPN routes your traffic through two VPN servers instead of one for extra privacy. Norton includes it, along with IP rotation, in every plan including Standard.",
    },
    {
      q: "Does Norton VPN work on Fire TV and phones?",
      a: "Norton lists Fire TV FireOS 8+, Android 10+, current and previous two iOS versions, Windows 11/10 except S mode, and current and previous two macOS versions.",
    },
    {
      q: "Norton VPN or NordVPN: which should I pick?",
      a: "Norton if you want the bundle and 10 devices under a name you know, watching the $99.99 renewal. NordVPN Basic was $2.99/mo on a long plan checked 20 Dec 2026 if you want a standalone VPN specialist.",
    },
    {
      q: "How do I cancel Norton VPN auto-renewal?",
      a: "Subscriptions renew automatically unless cancelled before billing. Norton states you can cancel in your account. Do it before the renewal billing window, which can start up to 35 days early.",
    },
    {
      q: "When were these Norton VPN prices checked?",
      a: "24 Dec 2026, on Norton's official store page at shop.norton.com. Introductory prices and renewal prices change, so confirm at checkout.",
    },
  ],
};
