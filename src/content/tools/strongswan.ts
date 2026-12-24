import type { ToolContent } from "./types";

/**
 * strongSwan rewrite at the Batch 6 standard (rollout step 4).
 * Facts verified on strongswan.org and docs.strongswan.org, checked
 * 24 Dec 2026: open source IPsec-based VPN solution, GPLv2 license
 * with optional commercial license, version 6.2.0 released 7 Dec 2026
 * fixing ten vulnerabilities, IKEv1 disabled by default since 6.1.0
 * with removal likely in the second half of 2027, swanctl/vici is the
 * modern configuration interface and the old ipsec/stroke interface is
 * deprecated. No price claim beyond free open source software.
 * No testing claim, no trust score, no rating.
 */
export const strongswanContent: ToolContent = {
  slug: "strongswan",
  h1: "strongSwan",
  directAnswer:
    "strongSwan is free, open source IPsec VPN software released under the GPLv2 license, used to build site to site tunnels and remote access gateways rather than a consumer VPN subscription. Version 6.2.0 was released on 7 Dec 2026 and fixed ten vulnerabilities. You run and configure it yourself, typically on Linux, with IKEv2 authentication using certificates or EAP.",
  hideTrustScore: true,
  hideShortcutsCard: true,
  headlinePrice: "Free",
  freeTier: "Free open source",
  priceCheckedLabel: "24 Dec 2026",
  pricing: [
    {
      tier: "Open source (GPLv2)",
      price: 0,
      period: "mo",
      description: "Free to download, use and modify under the GPLv2 license. You provide and run the server.",
    },
  ],
  sections: [
    {
      heading: "Who strongSwan is for",
      paragraphs: [
        "strongSwan is for administrators and developers who need to run their own IPsec VPN. Typical uses are a site to site tunnel between two offices or between an office and a cloud network, and a remote access gateway that laptops and phones connect to with IKEv2. Because it speaks standard IPsec and IKEv2, it interoperates with the native VPN clients built into Windows, macOS, iOS and Android, and with IPsec on firewalls and cloud VPN gateways.",
        "It also fits people who want the code open. strongSwan is distributed under the GPLv2 license, and the project states it will always distribute strongSwan under a GPL license. A commercial, non-GPL license is available for most components if GPL obligations do not suit a product you ship.",
      ],
    },
    {
      heading: "Who should skip strongSwan",
      paragraphs: [
        "Skip strongSwan if you want a consumer VPN subscription. There is no server network to connect to, no one-click app for streaming, and no support desk. strongSwan is the software you install on a server you control, then configure with certificates or credentials, firewall rules and routing. If that sentence sounds like work you do not want, a paid VPN service is the right product instead.",
        "Skip old tutorials too. The modern configuration interface is swanctl with the vici interface; the old ipsec.conf and stroke interface is deprecated. IKEv1 is disabled by default since version 6.1.0 and the project says support will likely be removed completely in the second half of 2027, so new setups should use IKEv2.",
      ],
    },
    {
      heading: "What it costs: free software, your server",
      paragraphs: [
        "Checked on strongswan.org and the official documentation on 24 Dec 2026. There is no subscription and no per-user fee for the open source release.",
      ],
      table: {
        headers: ["Option", "Price", "What you get"],
        rows: [
          [
            "Open source release",
            "Free (GPLv2)",
            "The full IPsec/IKEv2 implementation: charon daemon, swanctl configuration, certificate tooling, Android client. You supply the server, bandwidth and administration.",
          ],
          [
            "Commercial license",
            "Quoted by the project, not listed here",
            "A non-GPL license for most components, for organisations that cannot meet GPL obligations in a shipped product. Terms come from the project, not this page.",
          ],
        ],
      },
      note: "Source: docs.strongswan.org contributions and license page, checked 24 Dec 2026. The honest summary: the software is free, the running costs are yours. A small cloud server plus your time is the real price of a strongSwan gateway.",
    },
    {
      heading: "Key features, in plain words",
      bullets: [
        "IKEv2 first: full IKEv2 implementation for automated IPsec tunnel setup, with IKEv1 still present but disabled by default since 6.1.0.",
        "Site to site and remote access: gateway-to-gateway tunnels between subnets, host-to-host tunnels, and road-warrior access for individual devices.",
        "Certificate authentication: X.509 certificates are the focus, with the built-in pki tool to issue your own CA, host and user certificates, plus EAP methods for username-based login.",
        "Modern configuration: swanctl and the vici interface replace the deprecated ipsec.conf and stroke setup.",
        "Current release: 6.2.0, released 7 Dec 2026, fixed ten vulnerabilities and added ML-DSA and composite signature support. The project publishes security advisories with affected and fixed versions.",
        "Platforms: primarily Linux servers and gateways, with an official Android VPN client and interoperability with native IKEv2 clients on other systems.",
      ],
      note: "Feature descriptions are the project's own, from strongswan.org and docs.strongswan.org, checked 24 Dec 2026. We have not benchmarked strongSwan, so this page makes no throughput claim. Keep it updated: the 6.2.0 release fixed vulnerabilities affecting versions going back years.",
    },
    {
      heading: "Setup basics, honestly",
      paragraphs: [
        "A minimal strongSwan gateway means: install the package from your Linux distribution, create a CA and certificates with the pki tool or use a third-party CA, write a swanctl.conf connection for your tunnel type, open UDP ports 500 and 4500, enable IP forwarding, and add firewall and NAT rules for the tunnel traffic. The official documentation walks through site-to-site, host-to-host and remote access scenarios with example configurations.",
        "Budget an afternoon for a first setup and test with one client before rolling it out. Certificate expiry, NAT traversal and routing are where most first setups fail, and none of them are strongSwan bugs. If you need a tunnel today with no administration, that is what commercial VPN services sell.",
      ],
    },
    {
      heading: "strongSwan alternatives worth comparing",
      paragraphs: [
        "Prices for commercial services checked 20 Dec 2026 from each vendor's official pricing page. Each alternative links to its own page on this site.",
      ],
      table: {
        headers: ["Alternative", "Free plan", "Paid starting price", "Why people compare it"],
        rows: [
          [{ text: "NordVPN", href: "/software/nordvpn" }, "No", "Basic $2.99/mo", "Consumer subscription instead of running your own gateway"],
          [{ text: "ExpressVPN", href: "/software/expressvpn" }, "No", "Basic $2.99/mo", "Simple apps on every device, no server to maintain"],
          [{ text: "Proton VPN", href: "/software/protonvpn" }, "Yes", "Plus $3.49/mo", "Free consumer tier if you only need occasional VPN use"],
          [{ text: "Mullvad", href: "/software/mullvad" }, "No", "€5/mo flat", "Privacy-focused subscription, flat monthly price"],
        ],
      },
      note: "These are different products, not direct replacements: strongSwan is software for building your own VPN, the others are services that run servers for you. Choose based on whether you want control or convenience.",
    },
  ],
  faqs: [
    {
      q: "Is strongSwan free?",
      a: "Yes. strongSwan is open source software distributed under the GPLv2 license, free to download, use and modify. You provide the server it runs on. A commercial non-GPL license exists for most components if you ship it in a product.",
    },
    {
      q: "What is strongSwan used for?",
      a: "Building IPsec VPNs you run yourself: site to site tunnels between offices or cloud networks, and remote access gateways that laptops and phones connect to with IKEv2. It is not a consumer VPN subscription with servers to connect to.",
    },
    {
      q: "What is the latest strongSwan version?",
      a: "Version 6.2.0, released 7 Dec 2026, checked on strongswan.org on 24 Dec 2026. It fixed ten vulnerabilities and added ML-DSA and composite signature support.",
    },
    {
      q: "Does strongSwan support IKEv2?",
      a: "Yes, IKEv2 is its main protocol for automated IPsec tunnel setup. IKEv1 is disabled by default since version 6.1.0 and the project expects to remove it in the second half of 2027, so build new setups on IKEv2.",
    },
    {
      q: "Which operating systems does strongSwan run on?",
      a: "Primarily Linux for servers and gateways, with an official Android client. Because it speaks standard IKEv2/IPsec, Windows, macOS, iOS and Android devices can connect with their native VPN clients.",
    },
    {
      q: "strongSwan or a paid VPN service: which do I need?",
      a: "strongSwan if you need your own tunnel between networks you control and can administer a Linux server. A paid service if you want ready-made servers, apps and support for personal privacy or streaming.",
    },
    {
      q: "How do I configure strongSwan?",
      a: "Use swanctl with a swanctl.conf file; it talks to the charon daemon through the vici interface. The old ipsec.conf and stroke interface is deprecated, so avoid tutorials built on it.",
    },
    {
      q: "How does authentication work in strongSwan?",
      a: "X.509 certificates are the focus: issue a CA and host or user certificates with the built-in pki tool or a third-party CA. EAP methods are supported for username and password style remote access login.",
    },
    {
      q: "Which ports does strongSwan need?",
      a: "IKE uses UDP port 500, and NAT traversal uses UDP port 4500. Both must reach your gateway, along with IP forwarding and firewall rules for the tunnel traffic.",
    },
    {
      q: "Is strongSwan secure?",
      a: "It is a long-running open source IPsec implementation with published security advisories. The 6.2.0 release fixed ten vulnerabilities, some affecting old versions, which is exactly why running a current version matters.",
    },
    {
      q: "Can strongSwan connect two offices?",
      a: "Yes, site to site is a core use case: two gateways build an IPsec tunnel between their subnets. The official documentation includes worked site-to-site examples with certificates.",
    },
    {
      q: "Does strongSwan have a GUI?",
      a: "Administration is mainly configuration files and the swanctl command line. The Android client is a normal app, and desktop users usually connect with their operating system's native IKEv2 client instead.",
    },
    {
      q: "What license is strongSwan under?",
      a: "GPLv2. The project states it will always distribute strongSwan under a GPL license, and offers a commercial non-GPL license for most components. Some legacy components are GPL-only.",
    },
    {
      q: "Why is my IKEv1 connection failing after upgrading?",
      a: "IKEv1 has been disabled by default since strongSwan 6.1.0. Migrate the peer to IKEv2; the project plans to remove IKEv1 support completely, likely in the second half of 2027.",
    },
    {
      q: "How do I check my strongSwan version?",
      a: "Run swanctl --version, or ipsec version on older installs. Compare it with the security advisories on strongswan.org to see if your version is affected by known vulnerabilities.",
    },
    {
      q: "When were these strongSwan facts checked?",
      a: "24 Dec 2026, on strongswan.org and docs.strongswan.org, including the 6.2.0 release announcement of 7 Dec 2026 and the license page.",
    },
  ],
};
