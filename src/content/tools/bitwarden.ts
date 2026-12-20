import type { ToolContent, VerifiedShortcuts } from "./types";

/**
 * Bitwarden rewrite at the Batch 6 standard (rollout step 2).
 * Prices verified on bitwarden.com official pricing and plans pages,
 * checked 21 Dec 2026: Free $0, Premium $1.65/mo billed annually at
 * $19.80/year, Families $3.99/mo billed annually at $47.88/year for up
 * to 6 users, USD, taxes not included. Shortcuts from the passed sample,
 * Bitwarden official help article updated 4 Dec 2026.
 * No testing claim, no trust score, no rating.
 */
export const bitwardenContent: ToolContent = {
  slug: "bitwarden",
  h1: "Bitwarden Password Manager",
  directAnswer:
    "Bitwarden is a password manager with a real free plan: unlimited logins, notes, cards and identities on unlimited devices, with a password generator and passkey storage. Premium costs $19.80 a year and adds the built-in authenticator, 5 GB of encrypted file attachments, emergency access and vault health reports. Families costs $47.88 a year for up to 6 people. Prices checked 21 Dec 2026.",
  hideTrustScore: true,
  headlinePrice: "Free",
  freeTier: "Free tier available",
  priceCheckedLabel: "21 Dec 2026",
  pricing: [
    {
      tier: "Free",
      price: 0,
      period: "mo",
      description: "Unlimited logins, notes, cards and identities on unlimited devices.",
    },
    {
      tier: "Premium",
      price: 19.8,
      period: "yr",
      description: "Billed annually at $19.80 ($1.65/mo). Integrated authenticator, 5 GB encrypted attachments, emergency access.",
    },
    {
      tier: "Families",
      price: 47.88,
      period: "yr",
      description: "Billed annually at $47.88 ($3.99/mo) for up to 6 users, Premium features for everyone.",
    },
  ],
  sections: [
    {
      heading: "Who Bitwarden is for",
      paragraphs: [
        "Bitwarden fits people who want one password vault on every phone, laptop and browser without paying. The free plan is a complete product, not a trial: Bitwarden lists unlimited storage of logins, notes, cards and identities, access on any device, storage sync across devices, a secure password generator, encrypted export and passkey storage. A free shared vault lets two people share items in up to two shared folders, which covers many couples without a paid plan.",
        "It also fits people who prefer open source software. Bitwarden's code is public, and Bitwarden offers a self-hosting option on the free and paid personal plans, so your vault can run on your own server instead of Bitwarden's cloud if you want that control.",
      ],
    },
    {
      heading: "Who should skip Bitwarden",
      paragraphs: [
        "Skip the paid plans if the free plan already covers you. Most individuals never need more than unlimited logins on unlimited devices. Paying makes sense for the built-in authenticator for two-factor codes, encrypted file attachments, emergency access for a trusted contact, and vault health reports that flag weak or reused passwords.",
        "Skip Bitwarden if you want to pay month to month. Premium and Families are billed annually only, so the $1.65 and $3.99 monthly figures are the yearly price divided by twelve, not a monthly subscription you can cancel after one month.",
        "Also note the sharing limits. Premium on its own does not include data sharing. Sharing beyond one other person means the Families plan, and business sharing with policies and single sign-on means the Teams or Enterprise plans.",
      ],
    },
    {
      heading: "Free vs paid: what each plan includes",
      paragraphs: [
        "Prices checked on bitwarden.com official pricing and plans pages on 21 Dec 2026. Prices are in USD, based on an annual subscription, taxes not included.",
      ],
      table: {
        headers: ["Plan", "Price", "What you get"],
        rows: [
          [
            "Free",
            "Free",
            "Unlimited logins, notes, cards and identities on unlimited devices; password generator; passkey storage; encrypted export; text-only Bitwarden Send; sharing with one other user in a free shared vault.",
          ],
          [
            "Premium",
            "$19.80/year ($1.65/mo billed annually)",
            "Everything in Free, plus integrated authenticator (TOTP), 5 GB encrypted file attachments, emergency access, vault health reports and alerts, file Sends, Yubico OTP and Duo two-step login, priority support.",
          ],
          [
            "Families",
            "$47.88/year ($3.99/mo billed annually)",
            "Premium features for up to 6 users, unlimited sharing and shared folders, 5 GB personal storage per user plus 5 GB shared storage.",
          ],
        ],
      },
      note: "Source: bitwarden.com pricing and password manager plans pages, checked 21 Dec 2026. Business plans exist too: Teams and Enterprise are priced per user and billed annually or monthly. The honest summary: start free, because the free plan has no device or password limit. Premium is worth it if you want two-factor codes and file attachments inside the same vault. Families is the one to buy when a household wants to share logins properly.",
    },
    {
      heading: "Key features, in plain words",
      bullets: [
        "Unlimited vault: logins, secure notes, cards and identities, synced across browser extensions, desktop apps, mobile apps and the web vault.",
        "Password generator: creates strong unique passwords and usernames, including passkey storage for sites that support passkeys.",
        "Autofill shortcuts: the browser extension fills the last used login with a keyboard shortcut. The full verified list is on our Bitwarden shortcuts page.",
        "Bitwarden Send: share text with anyone through an end-to-end encrypted link on the free plan; files and vault items on paid plans.",
        "Integrated authenticator (Premium): stores two-factor TOTP codes in the vault and copies them after autofill.",
        "Vault health reports (Premium): flags weak, reused or exposed passwords and guides you to update them.",
        "Emergency access (Premium): a trusted contact can request access to your vault if something happens to you.",
        "Self-hosting: run the Bitwarden server yourself instead of using Bitwarden's cloud, available on personal plans.",
      ],
      note: "Feature descriptions are Bitwarden's own, from bitwarden.com, checked 21 Dec 2026. We have not lab-tested Bitwarden, so this page makes no security audit claim beyond what Bitwarden publishes.",
    },
    {
      heading: "Bitwarden alternatives worth comparing",
      paragraphs: [
        "Each alternative links to its own page on this site. Prices for these tools are verified in their own Batch 6 turns, so no price is stated here until then.",
      ],
      table: {
        headers: ["Alternative", "Why people compare it"],
        rows: [
          [
            { text: "LastPass", href: "/software/lastpass" },
            "The best known name in password managers; our Bitwarden vs LastPass comparison covers the switch",
          ],
          [
            { text: "1Password", href: "/software/1password" },
            "Polished apps and family sharing, no free plan",
          ],
          [
            { text: "Dashlane", href: "/software/dashlane" },
            "Built-in VPN and dark web monitoring on paid plans",
          ],
        ],
      },
      note: "Full comparison: best password managers compared. Start from the free plan question first: if a free tier with unlimited devices matters, Bitwarden is the one to beat.",
    },
  ],
  faqs: [
    {
      q: "Is Bitwarden really free?",
      a: "Yes. The free plan is a complete product with unlimited logins, notes, cards and identities on unlimited devices, a password generator and passkey storage. It is not a trial and has no time limit.",
    },
    {
      q: "How much does Bitwarden Premium cost?",
      a: "$19.80 a year, shown as $1.65 per month billed annually, checked 21 Dec 2026 on bitwarden.com. Taxes are not included and there is no monthly billing option for Premium.",
    },
    {
      q: "How much does Bitwarden Families cost?",
      a: "$47.88 a year, shown as $3.99 per month billed annually, for up to 6 users. Every member gets Premium features, plus unlimited sharing and shared folders.",
    },
    {
      q: "What does the free plan not include?",
      a: "The integrated authenticator for two-factor codes, encrypted file attachments, emergency access, vault health reports and file Sends are paid features. Sharing is limited to one other user in up to two shared folders.",
    },
    {
      q: "Can I share passwords with my family for free?",
      a: "With one other person, yes: a free shared vault covers two users and up to two shared folders. For a household of up to six people with unlimited sharing, you need the Families plan.",
    },
    {
      q: "Does Bitwarden work on all my devices?",
      a: "Bitwarden lists browser extensions, desktop apps, mobile apps and a web vault, with storage sync across devices on every plan including Free. There is no device limit on the free plan.",
    },
    {
      q: "What is the Bitwarden keyboard shortcut to autofill?",
      a: "In the browser extension, Ctrl + Shift + L on Windows or Cmd + Shift + L on Mac autofills the last used login for the site; press it again to cycle through matches. Our shortcuts page lists all 31 verified shortcuts.",
    },
    {
      q: "Does Bitwarden store two-factor codes?",
      a: "On Premium and Families, yes: the integrated authenticator stores TOTP codes in the vault and copies the code to your clipboard after autofill. Bitwarden also offers a free standalone Authenticator app.",
    },
    {
      q: "Can I self-host Bitwarden?",
      a: "Yes. Bitwarden lists a self-hosting option on the free, Premium and Families personal plans, and on Enterprise for businesses. Self-hosting means you run and maintain the server yourself.",
    },
    {
      q: "Is Bitwarden open source?",
      a: "Yes, Bitwarden's code is public. That is one reason people compare it with closed-source managers like LastPass and 1Password.",
    },
    {
      q: "What happens if I forget my master password?",
      a: "Bitwarden encrypts your vault with your master password, so choose one you will not forget and keep the recovery options Bitwarden offers, such as emergency access on Premium, set up before you need them.",
    },
    {
      q: "Does Premium include sharing?",
      a: "No. Premium is for one person and does not include data sharing. For a shared vault you need a free 2-person vault, Families, Teams or Enterprise.",
    },
    {
      q: "Bitwarden or LastPass: which should I pick?",
      a: "If a free plan with unlimited devices matters, Bitwarden. Our Bitwarden vs LastPass page compares the two directly, including sharing limits and plan structure.",
    },
    {
      q: "How do I move my passwords into Bitwarden?",
      a: "Bitwarden supports importing from other password managers and browsers, and encrypted export if you ever leave. Import from the web vault after creating your free account.",
    },
    {
      q: "Are taxes included in Bitwarden prices?",
      a: "No. Bitwarden states pricing is shown in USD based on an annual subscription and taxes are not included, so the checkout total can be higher depending on where you live.",
    },
    {
      q: "When were these Bitwarden prices checked?",
      a: "21 Dec 2026, on bitwarden.com official pricing and plans pages. Prices change, so confirm at checkout before paying.",
    },
  ],
};

/**
 * Verified shortcuts from Bitwarden's official help article
 * https://bitwarden.com/help/keyboard-shortcuts/ (updated 4 Dec 2026,
 * checked 21 Dec 2026). 31 real shortcuts plus 2 create-your-own rows.
 */
export const bitwardenShortcuts: VerifiedShortcuts = {
  directAnswer:
    "The Bitwarden shortcuts most people search for are in the browser extension: Ctrl + Shift + Y activates the extension, Ctrl + Shift + L autofills the last used login, Ctrl + Shift + 9 generates a password, and Ctrl + Shift + N locks the vault. On Mac, use Cmd instead of Ctrl. The full verified list of 31 shortcuts is below, grouped the way Bitwarden groups them.",
  groups: [
    {
      heading: "Browser extension",
      rows: [
        { action: "Activate the extension", windows: "Ctrl + Shift + Y", mac: "Cmd + Shift + Y" },
        {
          action: "Autofill the last used login for this website (press again to cycle matches)",
          windows: "Ctrl + Shift + L",
          mac: "Cmd + Shift + L",
        },
        {
          action: "Generate a password and copy it to the clipboard",
          windows: "Ctrl + Shift + 9",
          mac: "Cmd + Shift + 9",
        },
        { action: "Lock the vault", windows: "Ctrl + Shift + N", mac: "Cmd + Shift + N" },
        { action: "Autofill the last used card", windows: "Create your own shortcut", mac: "Create your own shortcut" },
        { action: "Autofill the last used identity", windows: "Create your own shortcut", mac: "Create your own shortcut" },
      ],
    },
    {
      heading: "Web app",
      rows: [
        { action: "Focus the vault search field", windows: "Ctrl + F", mac: "Cmd + F" },
        {
          action: "Clear the search text in a filter menu (press again to close)",
          windows: "Esc",
          mac: "Esc",
        },
        { action: "Open the bulk actions bar", windows: "Ctrl + B", mac: "Cmd + B" },
      ],
    },
    {
      heading: "Desktop app: general",
      rows: [
        { action: "Lock the vault", windows: "Ctrl + L", mac: "Cmd + L" },
        { action: "Search the vault", windows: "Ctrl + F", mac: "Cmd + F" },
        { action: "Open the password generator", windows: "Ctrl + G", mac: "Cmd + G" },
        { action: "Open preferences", windows: "Ctrl + ,", mac: "Cmd + ," },
        { action: "Reload the app", windows: "Ctrl + Shift + R", mac: "Cmd + Shift + R" },
        { action: "Quit the app", windows: "Ctrl + Q", mac: "Cmd + Q" },
      ],
    },
    {
      heading: "Desktop app: editing items",
      rows: [
        { action: "Add a new login", windows: "Ctrl + N", mac: "Cmd + N" },
        { action: "Copy the open item's username", windows: "Ctrl + U", mac: "Cmd + U" },
        { action: "Copy the open item's password", windows: "Ctrl + P", mac: "Cmd + P" },
        { action: "Copy the open item's TOTP", windows: "Ctrl + T", mac: "Cmd + T" },
        { action: "Undo while editing an item", windows: "Ctrl + Z", mac: "Cmd + Z" },
        { action: "Redo while editing an item", windows: "Ctrl + Y", mac: "Cmd + Y" },
        { action: "Select all text in the active field", windows: "Ctrl + A", mac: "Cmd + A" },
        { action: "Cut selected text", windows: "Ctrl + X", mac: "Cmd + X" },
        { action: "Copy selected text", windows: "Ctrl + C", mac: "Cmd + C" },
        { action: "Paste copied text", windows: "Ctrl + V", mac: "Cmd + V" },
      ],
    },
    {
      heading: "Desktop app: display and window",
      rows: [
        { action: "Zoom in", windows: "Ctrl + =", mac: "Cmd + =" },
        { action: "Zoom out", windows: "Ctrl + -", mac: "Cmd + -" },
        { action: "Reset zoom", windows: "Ctrl + 0", mac: "Cmd + 0" },
        { action: "Full-screen mode", windows: "F11", mac: "Fn + F" },
        { action: "Minimize the app", windows: "Ctrl + M", mac: "Cmd + M" },
        { action: "Hide the app in the tray", windows: "Ctrl + Shift + M", mac: "Cmd + Shift + M" },
        {
          action: "Keep the app always on top (press again to undo)",
          windows: "Ctrl + Shift + T",
          mac: "Cmd + Shift + T",
        },
        { action: "Close the app window", windows: "Ctrl + W", mac: "Cmd + W" },
      ],
    },
  ],
  notes: [
    "If the login uses Bitwarden's authenticator, the TOTP is copied to the clipboard after autofill. Paste it with Ctrl + V on Windows or Cmd + V on Mac.",
    "Edge and Safari defaults can clash with these shortcuts. Chromium browsers change extension shortcuts at chrome://extensions/shortcuts or edge://extensions/shortcuts.",
    "Bitwarden writes these shortcuts as Ctrl/Cmd: Ctrl on Windows and Linux, Cmd on Mac.",
  ],
  faqs: [
    {
      q: "What is the Bitwarden shortcut to autofill a login?",
      a: "Ctrl + Shift + L on Windows, or Cmd + Shift + L on Mac, autofills the last used login for the website. Press it again to cycle through other matching logins.",
    },
    {
      q: "How do I open the Bitwarden extension with the keyboard?",
      a: "Ctrl + Shift + Y on Windows, or Cmd + Shift + Y on Mac, activates the browser extension.",
    },
    {
      q: "How do I lock Bitwarden quickly?",
      a: "In the browser extension, Ctrl + Shift + N on Windows or Cmd + Shift + N on Mac locks the vault. In the desktop app, Ctrl + L or Cmd + L locks it.",
    },
    {
      q: "Where does the two-factor code go after autofill?",
      a: "If the login uses Bitwarden's authenticator, the TOTP is copied to your clipboard after autofill. Paste it into the code field with Ctrl + V or Cmd + V.",
    },
    {
      q: "Why does the autofill shortcut not work?",
      a: "Edge and Safari defaults can clash with Bitwarden's shortcuts. In Chromium browsers, open chrome://extensions/shortcuts or edge://extensions/shortcuts and check the Bitwarden assignments.",
    },
    {
      q: "How do I change Bitwarden keyboard shortcuts?",
      a: "Browser extension shortcuts are changed in the browser: chrome://extensions/shortcuts in Chrome or edge://extensions/shortcuts in Edge. Card and identity autofill have no default shortcut; Bitwarden labels them create your own.",
    },
  ],
  sourceLabel:
    "Source: Bitwarden official keyboard shortcuts help article, updated 4 Dec 2026, checked 21 Dec 2026.",
};
