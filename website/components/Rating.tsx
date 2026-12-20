import { TIER_INFO } from "@/lib/tiers";
import type { Tier } from "@/lib/types";
import { hueStyle } from "@/lib/ui";
import { StarIcon } from "./Icons";

// Three slots: filled stars are the editorial rating, hollow ones are what is missing.
export function Rating({ tier, className = "size-4" }: { tier: Tier; className?: string }) {
  const { stars, hue, label } = TIER_INFO[tier];
  return (
    <span style={hueStyle(hue)} role="img" aria-label={`Editorial rating: ${stars} of 3 stars (${label})`} title={`${label}: ${stars} of 3 stars`} className="inline-flex gap-0.5">
      {[1, 2, 3].map((slot) => (
        <StarIcon key={slot} className={`${className} ${slot <= stars ? "text-[oklch(0.7_0.17_var(--hue))]" : "text-line-strong opacity-50"}`} />
      ))}
    </span>
  );
}
