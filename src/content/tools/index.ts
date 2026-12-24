import type { ToolContent, VerifiedShortcuts } from "./types";
import { avgContent } from "./avg";
import { bitwardenContent, bitwardenShortcuts } from "./bitwarden";
import { nortonVpnContent } from "./norton-vpn";
import { strongswanContent } from "./strongswan";
import { urbanVpnContent } from "./urban-vpn";
import { filenContent } from "./filen";
import { astrillContent } from "./astrill";
import { nordvpnContent } from "./nordvpn";
import { expressvpnContent } from "./expressvpn";
import { surfsharkContent } from "./surfshark";

export type { ToolContent, VerifiedShortcuts } from "./types";

/**
 * Registry of rewritten tools (Batch 6 rollout, one page at a time).
 * A slug absent here renders exactly as before.
 */
const TOOL_CONTENT: Record<string, ToolContent> = {
  avg: avgContent,
  bitwarden: bitwardenContent,
  "norton-vpn": nortonVpnContent,
  strongswan: strongswanContent,
  "urban-vpn": urbanVpnContent,
  filen: filenContent,
  astrill: astrillContent,
  nordvpn: nordvpnContent,
  expressvpn: expressvpnContent,
  surfshark: surfsharkContent,
};

const VERIFIED_SHORTCUTS: Record<string, VerifiedShortcuts> = {
  bitwarden: bitwardenShortcuts,
};

export function getToolContent(slug: string | undefined | null): ToolContent | undefined {
  if (!slug) return undefined;
  return TOOL_CONTENT[slug];
}

export function getVerifiedShortcuts(
  slug: string | undefined | null
): VerifiedShortcuts | undefined {
  if (!slug) return undefined;
  return VERIFIED_SHORTCUTS[slug];
}

/** Real shortcut count, excluding create-your-own rows. */
export function verifiedShortcutCount(set: VerifiedShortcuts): number {
  return set.groups.reduce(
    (sum, g) => sum + g.rows.filter((r) => !r.windows.startsWith("Create your own")).length,
    0
  );
}
