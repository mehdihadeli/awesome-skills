import Link from "next/link";
import type { SourceStatus } from "@/lib/sources";
import { BadgeCheckIcon, CommunityIcon } from "./Icons";

const labels: Record<SourceStatus, string> = {
  official: "Official",
  verified: "Verified",
  community: "Community",
  unclassified: "Community",
};

export function SourceBadge({ status, iconOnly = false }: { status: SourceStatus; iconOnly?: boolean }) {
  return (
    <Link
      href={`/authors/#${status === "official" ? "official" : "community"}`}
      className={iconOnly ? "relative z-10 inline-flex shrink-0 text-accent-fg" : `relative z-10 inline-flex shrink-0 items-center gap-1 rounded-sm border px-2 py-0.5 font-mono text-xs font-semibold ${status === "official" ? "border-ink bg-ink text-canvas" : status === "verified" ? "border-ink bg-surface text-ink" : "border-line bg-subtle text-muted"}`}
      aria-label={`${labels[status]} source: browse ${status === "official" ? "official" : "community"} sources and authors`}
      title={`${labels[status]} source`}
    >
      {status === "official" ? <BadgeCheckIcon className="size-4" /> : <CommunityIcon className="size-4" />}
      {!iconOnly && labels[status]}
    </Link>
  );
}