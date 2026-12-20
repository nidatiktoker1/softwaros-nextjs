import type { ToolContent } from "./types";

/**
 * AVG rewrite, passed sample 21 Dec 2026, applied exactly.
 * Prices Batch 3 verified on avg.com, checked 20 Dec 2026.
 * Feature wording from avg.com official pages, checked 21 Dec 2026.
 * No testing claim, no trust score, no rating.
 */
export const avgContent: ToolContent = {
  slug: "avg",
  h1: "AVG Antivirus",
  directAnswer:
    "AVG AntiVirus Free is a real free antivirus for Windows, Mac, Android and iOS, with real-time protection against viruses, ransomware, unsafe links and infected email attachments. Paid Internet Security costs $59.88 for the first year and adds an enhanced firewall, webcam protection and fake website blocking. Ultimate costs the same $59.88 first year and adds Secure VPN, TuneUp and AntiTrack. Prices checked 20 Dec 2026.",
  hideTrustScore: true,
  hideShortcutsCard: true,
  sections: [
    {
      heading: "Who AVG is for",
      paragraphs: [
        "AVG fits home users who want free, always-on antivirus without a time limit. The free version is a complete product, not a trial: AVG lists real-time protection against viruses, infected emails and scam websites, multi-layered security that checks files when they are opened or added, blocks risky files and strange software activity, locks away dangerous files, home Wi-Fi safety checks, ransomware protection, and alerts if a password tied to your email address is exposed. It runs on Windows, Mac, Android and iOS, so one household can use the same antivirus everywhere.",
        "It also fits people who may upgrade later. If you buy Internet Security, AVG says you enter the product code into your existing free installation and it upgrades in place, with no uninstall and reinstall.",
      ],
    },
    {
      heading: "Who should skip AVG",
      paragraphs: [
        "Skip the paid plans if you only need basic malware protection on one Windows PC. The free version already covers viruses, ransomware, unsafe links, downloads and email attachments, and Windows includes Microsoft Defender built in. Paying makes sense when you want the extra layers: enhanced firewall, webcam protection, fake website blocking, and cover for up to 10 devices.",
        "Skip AVG entirely for business use. AVG states its consumer products are for personal and family use only, not business or commercial use.",
        "Also check the renewal price before you buy. Both paid plans cost $59.88 for the first year, then renew at a higher yearly price. The first-year price is not the price you keep.",
      ],
    },
    {
      heading: "Free vs paid: what each plan includes",
      paragraphs: [
        "Prices checked on AVG's official store on 20 Dec 2026. First-year prices are billed at once for the year, not monthly.",
      ],
      table: {
        headers: ["Plan", "Price", "What you get"],
        rows: [
          [
            "AntiVirus Free",
            "Free",
            "Real-time protection against viruses, ransomware, spyware and other malware; unsafe link, download and email attachment blocking; home Wi-Fi safety checks; email password leak alerts. Windows, Mac, Android, iOS.",
          ],
          [
            "Internet Security",
            "$59.88 first year (list $109.99)",
            "Everything in Free, plus Enhanced Firewall, Webcam Protection, Fake Website Shield, Password Protection and Ransomware Protection controls, for up to 10 devices.",
          ],
          [
            "Ultimate",
            "$59.88 first year (list $149.99)",
            "Everything in Internet Security, plus AVG Secure VPN, AVG TuneUp and AVG AntiTrack, for up to 10 devices.",
          ],
        ],
      },
      note: "Source: avg.com free antivirus and Ultimate pages and AVG store, checked 20 Dec 2026. Renewal prices are higher than first-year prices; confirm the renewal figure at checkout before paying. The honest summary: the free plan is the product most home users need. Internet Security is worth paying for if you want the firewall, webcam and fake-website layers across several devices. Ultimate only makes sense if you will actually use the VPN, TuneUp and AntiTrack, because its renewal price is the highest of the three.",
    },
    {
      heading: "Key features, in plain words",
      bullets: [
        "Real-time protection: files are checked when opened or added, risky files are blocked, and dangerous files are locked away automatically.",
        "Ransomware protection: AVG says it helps stop criminals from locking your files and demanding payment to unlock them.",
        "Web and email protection: unsafe links, downloads and email attachments are blocked before they reach you.",
        "Home Wi-Fi checks: the app checks your home network for weaknesses that could let intruders in.",
        "Email password leak alerts: you are notified if a password tied to your email address is exposed.",
        "Paid extras: Enhanced Firewall controls who can reach your private files and photos, Webcam Protection stops untrusted apps using your camera, and Fake Website Shield warns on imitation shopping and banking sites.",
      ],
      note: "Feature descriptions are AVG's own, from avg.com, checked 20 Dec 2026. We have not lab-tested AVG, so this page makes no detection-rate claim.",
    },
    {
      heading: "System requirements",
      paragraphs: [
        "Windows 11, 10, 8.1, 8 or 7 (32-bit and 64-bit, excluding Starter and RT editions), 4 GB RAM and 2 GB of disk space; ARM chips on Windows 11 only. Mac: macOS 10.13 High Sierra or later. Android 5.0 or above. iOS 10.0 or above. Source: avg.com system requirements, checked 20 Dec 2026.",
      ],
    },
    {
      heading: "AVG alternatives worth comparing",
      paragraphs: [
        "Prices checked 20 Dec 2026 from each vendor's official pricing page.",
      ],
      table: {
        headers: ["Alternative", "Free plan", "Paid starting price", "Why people compare it"],
        rows: [
          [
            { text: "Bitdefender", href: "/software/bitdefender" },
            "Yes, Antivirus Free",
            "Total Security $59.99/year",
            "Similar free-to-paid path, strong feature set",
          ],
          [
            { text: "Malwarebytes", href: "/software/malwarebytes" },
            "Yes, free scanner",
            "Premium pricing on its page",
            "Free scanner for second-opinion checks",
          ],
          [
            { text: "Norton", href: "/software/norton" },
            "No free product, trial only",
            "AntiVirus Plus $29.99 first year",
            "Cheaper first year, no free tier",
          ],
          [
            { text: "Trend Micro", href: "/software/trend-micro" },
            "No",
            "Antivirus+ Security $29.95/year",
            "Lower yearly price, no free tier",
          ],
          [
            { text: "ESET", href: "/software/eset" },
            "No",
            "NOD32 Antivirus $39.99/year",
            "Lightweight reputation, no free tier",
          ],
        ],
      },
      note: "Full comparison: best antivirus software compared. Each alternative links to its own page on this site with its checked price.",
    },
  ],
  faqs: [
    {
      q: "Is AVG AntiVirus Free really free?",
      a: "Yes. AVG AntiVirus Free is a free product with no time limit, not a trial. It includes real-time protection against viruses, ransomware, unsafe links and infected email attachments on Windows, Mac, Android and iOS.",
    },
    {
      q: "What does AVG free not include?",
      a: "The free plan does not include the Enhanced Firewall, Webcam Protection, Fake Website Shield or Password Protection. Those are in Internet Security. The VPN, TuneUp and AntiTrack are only in Ultimate.",
    },
    {
      q: "How much does AVG Internet Security cost?",
      a: "$59.88 for the first year, billed at once, checked 20 Dec 2026. The list price is $109.99 and renewals are charged at the higher yearly price, so check the renewal figure before you buy.",
    },
    {
      q: "How much does AVG Ultimate cost?",
      a: "Also $59.88 for the first year, checked 20 Dec 2026, list $149.99. Ultimate adds Secure VPN, TuneUp and AntiTrack to Internet Security, for up to 10 devices.",
    },
    {
      q: "Is Ultimate worth it over Internet Security?",
      a: "Only if you will use the VPN, TuneUp and AntiTrack. Both plans cost the same in year one, but Ultimate renews at the higher price, so unused extras become the most expensive option in year two.",
    },
    {
      q: "How many devices does AVG cover?",
      a: "The free version installs per device. Internet Security and Ultimate cover up to 10 devices across Windows, Mac, Android and iOS. AVG notes TuneUp and Internet Security are not available for iOS, and TuneUp is called AVG Cleaner on Android.",
    },
    {
      q: "Does AVG protect against ransomware?",
      a: "Yes. AVG lists ransomware protection in the free version, aimed at stopping criminals from locking your files and demanding payment. Internet Security adds controls over which apps can change or delete your protected files.",
    },
    {
      q: "Does AVG work on Mac, Android and iPhone?",
      a: "Yes. AVG offers free versions for Mac, Android and iOS as well as Windows. System requirements are macOS 10.13 or later, Android 5.0 or above, and iOS 10.0 or above.",
    },
    {
      q: "Can I upgrade from AVG Free without reinstalling?",
      a: "Yes. AVG says you enter the Internet Security product code into your existing free installation and it upgrades automatically.",
    },
    {
      q: "Is there a free trial of the paid plans?",
      a: "AVG offers a free trial of Internet Security on its official pages. Trial length and card requirements are shown at signup, so check there before starting one.",
    },
    {
      q: "Does AVG slow down your PC?",
      a: "AVG describes the free version as lightweight and it needs 4 GB RAM and 2 GB of disk space. We have not benchmarked it, so treat speed claims from any site, including this one, as unverified until tested on your own machine.",
    },
    {
      q: "Is AVG good for business use?",
      a: "No. AVG states these consumer products are for personal and family use only, not business or commercial use.",
    },
    {
      q: "What is the difference between AVG and Avast?",
      a: "Both are antivirus brands with free versions and similar plan structures. On this site, Avast Premium Security was £39.99 for the first year when checked on 20 Dec 2026, priced in GBP from Avast's UK page, while AVG Internet Security was $59.88. Compare the free plans and renewal prices, not only the first-year price.",
    },
    {
      q: "Do I still need antivirus if I have Windows Defender?",
      a: "Windows includes Microsoft Defender built in. A third-party antivirus like AVG adds its own web, email, Wi-Fi and password-leak layers on top. Whether that is worth it depends on how you use the PC; the free version costs nothing to try.",
    },
    {
      q: "How do I download AVG safely?",
      a: "Download only from avg.com or the official app stores. The free product needs no licence key, so avoid any page asking for one.",
    },
    {
      q: "When were these AVG prices checked?",
      a: "20 Dec 2026, on AVG's official store and product pages. Prices and renewal figures change, so confirm at checkout.",
    },
  ],
};
