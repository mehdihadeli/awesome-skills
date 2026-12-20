import type { Tier } from "../scripts/skills.mjs";

export type TierInfo = {
  id: Tier;
  label: string;
  // Editorial rating out of three stars.
  stars: 1 | 2 | 3;
  tagline: string;
  criteria: string;
  // OKLCH hue used for the tier's chip and markers.
  hue: number;
};

export const TIER_INFO: Record<Tier, TierInfo> = {
  cornerstone: {
    id: "cornerstone",
    label: "Cornerstone",
    stars: 3,
    tagline: "The first one we would reach for",
    criteria: "Clear setup, an open license, steady upkeep, and a job it does better than its neighbors. Shown as Featured across the site.",
    hue: 293,
  },
  reliable: {
    id: "reliable",
    label: "Reliable",
    stars: 2,
    tagline: "A sound choice in its area",
    criteria: "Documented install steps and a visible maintainer. It may overlap with a Cornerstone entry or serve a narrower audience.",
    hue: 165,
  },
  emerging: {
    id: "emerging",
    label: "Emerging",
    stars: 1,
    tagline: "Promising, with less evidence so far",
    criteria: "Newly listed, narrow in scope, or still missing setup details. Read the source before you rely on it.",
    hue: 70,
  },
};

// Best first; keep in step with TIERS in scripts/skills.mjs, which cannot be imported into client code.
export const TIER_ORDER = Object.keys(TIER_INFO) as Tier[];
