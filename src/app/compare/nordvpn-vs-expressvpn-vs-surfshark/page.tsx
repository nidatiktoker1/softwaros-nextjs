import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL, buildMetadata } from "@/lib/seo";

const PAGE_URL = `${SITE_URL}/compare/nordvpn-vs-expressvpn-vs-surfshark`;

export const metadata: Metadata = buildMetadata({
  title: "NordVPN vs ExpressVPN vs Surfshark 2026: Prices Compared",
  description:
    "NordVPN vs ExpressVPN vs Surfshark compared on verified 2026 pricing: Surfshark $2.09/mo, NordVPN and ExpressVPN $2.99/mo. Devices, pros and cons inside.",
  canonical: PAGE_URL,
  ogType: "compare",
});

const faqs: { question: string; answer: string }[] = [
  {
    question: "Which is cheaper, NordVPN, ExpressVPN or Surfshark?",
    answer:
      "Surfshark Starter is $2.09/mo on its long plan. NordVPN Basic and ExpressVPN Basic are both $2.99/mo on long plans. Prices checked 20 Dec 2026 on each vendor's official pricing page.",
  },
  {
    question: "Does NordVPN have a free plan?",
    answer: "No. NordVPN has no free tier. It offers a 30-day money-back guarantee instead.",
  },
  {
    question: "Does ExpressVPN have a free tier?",
    answer:
      "No. ExpressVPN has no free tier. New users get a 30-day money-back guarantee on website purchases.",
  },
  {
    question: "Is Surfshark really unlimited devices?",
    answer:
      "Yes. Surfshark states that one subscription allows unlimited simultaneous connections, so a whole household can share one account.",
  },
  {
    question: "How many devices does ExpressVPN allow?",
    answer:
      "ExpressVPN Basic allows 10 simultaneous connections. Higher tiers allow more, up to 14 on Express Pro.",
  },
  {
    question: "What does ExpressVPN Basic cost in total?",
    answer:
      "ExpressVPN Basic is billed $83.72 for the first 28 months, which works out to $2.99/mo, then renews at $99.95/year. Checked 20 Dec 2026.",
  },
  {
    question: "Which VPN is best for streaming?",
    answer:
      "NordVPN and ExpressVPN are both positioned for streaming on their SoftwareOS pages. We make no speed or unblocking test claim here, so use the money-back window to test your own services.",
  },
  {
    question: "Which is best for travel?",
    answer:
      "ExpressVPN is positioned for travel, with simple apps across phones, laptops, TVs and routers. Check the vendor's current server list for your destination before you buy.",
  },
  {
    question: "How many servers does NordVPN have?",
    answer:
      "NordVPN states it runs 6,800+ servers covering 150 countries. That is the vendor's published network size.",
  },
  {
    question: "Which has a verified no-logs policy?",
    answer:
      "NordVPN states its no-logs policy has passed six independent assurance engagements, most recently by Deloitte Lithuania. Read the vendor's audit summary for the exact scope.",
  },
  {
    question: "What is the monthly price with no long plan?",
    answer:
      "Monthly billing costs several times the long-plan rate at all three vendors, and the exact monthly figure was not shown on every official pricing page we checked. Confirm the monthly price at checkout before paying.",
  },
  {
    question: "Do prices renew higher?",
    answer:
      "Yes. NordVPN Basic renews at $139.08/year and ExpressVPN Basic at $99.95/year after the first term. Surfshark renews at the then-current renewal price after its first term. Checked 20 Dec 2026.",
  },
  {
    question: "Which is best for privacy?",
    answer:
      "Compare sourced features rather than slogans: NordVPN publishes its no-logs audit history, and all three state no-logs policies. Check each vendor's privacy policy and audit scope before deciding.",
  },
  {
    question: "Can I get a refund?",
    answer:
      "All three offer a 30-day money-back guarantee on direct purchases, checked 20 Dec 2026. App store purchases follow the store's refund rules instead.",
  },
  {
    question: "Which is best for beginners?",
    answer:
      "Existing SoftwareOS pages describe NordVPN as easy to use and ExpressVPN as a simple app. Surfshark suits beginners who want one account for every device at home.",
  },
  {
    question: "What if I want a free VPN instead?",
    answer:
      "ProtonVPN has a real free tier, with VPN Plus from $3.49/mo on the long plan. Mullvad is 5 EUR/mo flat with no free plan. Both checked 20 Dec 2026.",
  },
];

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "VPN", item: `${SITE_URL}/category/vpn` },
      {
        "@type": "ListItem",
        position: 3,
        name: "NordVPN vs ExpressVPN vs Surfshark",
        item: PAGE_URL,
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "NordVPN vs ExpressVPN vs Surfshark",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "NordVPN", url: `${SITE_URL}/software/nordvpn` },
      { "@type": "ListItem", position: 2, name: "ExpressVPN", url: `${SITE_URL}/software/expressvpn` },
      { "@type": "ListItem", position: 3, name: "Surfshark", url: `${SITE_URL}/software/surfshark` },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  },
];

const rows: [string, string, string, string][] = [
  [
    "Starting price",
    "$2.99/mo, Basic, $80.73 for first 27 months",
    "$2.99/mo, Basic, billed $83.72 for first 28 months",
    "$2.09/mo, Starter, $56.43 for first 27 months",
  ],
  ["Free tier", "No", "No", "No, free trial mentioned by vendor"],
  ["Devices", "10 simultaneous connections", "10 on Basic, up to 14 on Express Pro", "Unlimited simultaneous connections"],
  ["Servers", "6,800+ in 150 countries (vendor stated)", "227 server locations (vendor stated)", "4,500+ in 100 countries (vendor stated)"],
  ["Renewal", "$139.08/year after first term", "$99.95/year after first term", "Then-current renewal price after first term"],
  ["Money-back", "30 days", "30 days, new users", "30 days"],
  ["Best for", "Streaming, privacy, remote work", "Streaming, travel, simple apps", "Unlimited devices, one subscription"],
];

export default function NordVsExpressVsSurfsharkPage() {
  return (
    <div className="container py-12 max-w-5xl">
      {schema.map((s, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }}
        />
      ))}

      <nav className="text-xs font-mono text-muted-foreground mb-4 flex flex-wrap gap-2">
        <Link href="/" className="hover:text-primary">Home</Link>
        <span>›</span>
        <Link href="/category/vpn" className="hover:text-primary">VPN</Link>
        <span>›</span>
        <span className="text-white">NordVPN vs ExpressVPN vs Surfshark</span>
      </nav>

      <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-6">
        NordVPN vs ExpressVPN vs Surfshark: Which VPN Is Best in 2026?
      </h1>

      <p className="text-lg text-muted-foreground max-w-3xl mb-3">
        NordVPN, ExpressVPN and Surfshark all start close on price in 2026: Surfshark Starter
        is $2.09/mo, while NordVPN Basic and ExpressVPN Basic are $2.99/mo on long plans checked
        20 Dec 2026. Surfshark suits unlimited devices, NordVPN suits streaming and privacy, and
        ExpressVPN suits travel and simple apps, so the best pick depends on devices and use.
      </p>
      <p className="text-sm text-muted-foreground font-mono mb-10">
        Prices checked 20 Dec 2026 on each vendor&apos;s official pricing page. Long-plan rates
        are billed upfront for the first term and renew higher.
      </p>

      <section className="mb-12 overflow-x-auto">
        <table className="w-full text-sm border border-border/60 rounded-lg">
          <thead>
            <tr className="border-b border-border/60 text-left">
              <th className="p-3 font-semibold"></th>
              <th className="p-3 font-semibold">
                <Link href="/software/nordvpn" className="text-primary hover:underline">NordVPN</Link>
              </th>
              <th className="p-3 font-semibold">
                <Link href="/software/expressvpn" className="text-primary hover:underline">ExpressVPN</Link>
              </th>
              <th className="p-3 font-semibold">
                <Link href="/software/surfshark" className="text-primary hover:underline">Surfshark</Link>
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([label, nord, express, surf]) => (
              <tr key={label} className="border-b border-border/40">
                <th className="p-3 text-left font-medium text-muted-foreground">{label}</th>
                <td className="p-3">{nord}</td>
                <td className="p-3">{express}</td>
                <td className="p-3">{surf}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="text-xs text-muted-foreground mt-3">
          Source: each vendor&apos;s official pricing page, checked 20 Dec 2026. Server counts
          are vendor stated. No speed test or rating claim is made on this page.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-3">Price compared</h2>
        <p className="text-muted-foreground mb-3">
          Surfshark Starter is the cheapest entry at $2.09/mo, $56.43 for the first 27 months.
          NordVPN Basic and ExpressVPN Basic both start at $2.99/mo, billed $80.73 for the first
          27 months and $83.72 for the first 28 months. None of the three has a free tier.
        </p>
        <p className="text-muted-foreground">
          Renewals are higher: NordVPN Basic renews at $139.08/year, ExpressVPN Basic at
          $99.95/year, and Surfshark at its then-current renewal price. Monthly billing without a
          long plan costs several times more, so confirm the exact figure at checkout. Full plan
          detail: <Link href="/software/nordvpn/pricing" className="text-primary hover:underline">NordVPN pricing</Link>,{" "}
          <Link href="/software/expressvpn/pricing" className="text-primary hover:underline">ExpressVPN pricing</Link>,{" "}
          <Link href="/software/surfshark/pricing" className="text-primary hover:underline">Surfshark pricing</Link>.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-3">Devices and apps</h2>
        <p className="text-muted-foreground">
          Surfshark allows unlimited simultaneous connections on one subscription, which suits a
          household. NordVPN covers 10 simultaneous connections. ExpressVPN Basic covers 10,
          rising to 14 on Express Pro. All three publish apps for the common phone, computer and
          TV platforms; check the vendor list for your exact devices.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-3">Streaming and travel</h2>
        <p className="text-muted-foreground">
          Existing SoftwareOS pages position NordVPN and ExpressVPN for streaming, and ExpressVPN
          for travel with simple apps. Streaming access changes often and we make no unblocking
          test claim here. All three offer a 30-day money-back guarantee on direct purchases, so
          test your own services inside that window.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-3">Privacy</h2>
        <p className="text-muted-foreground">
          NordVPN states its no-logs policy has passed six independent assurance engagements,
          most recently by Deloitte Lithuania, and that it operates under Panama jurisdiction.
          Read each vendor&apos;s privacy policy and audit scope rather than relying on a slogan,
          and check what account data each service keeps.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-3">Which one should you pick?</h2>
        <ul className="list-disc pl-6 text-muted-foreground space-y-2">
          <li>
            <strong className="text-foreground">Surfshark</strong> if price and unlimited devices
            matter most: $2.09/mo Starter, one account for the whole home.
          </li>
          <li>
            <strong className="text-foreground">NordVPN</strong> if you want the large stated
            network, 6,800+ servers in 150 countries, and a published no-logs audit history at
            $2.99/mo Basic.
          </li>
          <li>
            <strong className="text-foreground">ExpressVPN</strong> if simple apps and travel use
            matter most, at $2.99/mo Basic with 10 devices included.
          </li>
        </ul>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-3">Alternatives if none fit</h2>
        <p className="text-muted-foreground">
          <Link href="/software/protonvpn" className="text-primary hover:underline">ProtonVPN</Link>{" "}
          has a real free tier, with VPN Plus from $3.49/mo on the long plan.{" "}
          <Link href="/software/mullvad" className="text-primary hover:underline">Mullvad</Link> is
          5 EUR/mo flat with no free plan. Both checked 20 Dec 2026. See the full{" "}
          <Link href="/category/vpn" className="text-primary hover:underline">VPN category</Link>{" "}
          for every option with checked prices.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-5">Frequently asked questions</h2>
        <div className="space-y-5">
          {faqs.map((f) => (
            <div key={f.question}>
              <h3 className="font-semibold mb-1">{f.question}</h3>
              <p className="text-muted-foreground">{f.answer}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
