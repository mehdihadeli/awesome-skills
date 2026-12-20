import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  id: string;
  title: string;
  note?: ReactNode;
  href?: string;
  linkLabel?: string;
  // On the purple band the text and link switch to the band's own tokens.
  onBand?: boolean;
};

export function SectionHead({ id, title, note, href, linkLabel = "See all", onBand }: Props) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
      <div>
        <h2 id={id} className="display title-section">
          {title}
        </h2>
        {note && <p className={`mt-2 max-w-prose ${onBand ? "text-on-band-muted" : "text-muted"}`}>{note}</p>}
      </div>
      {href && (
        <Link
          href={href}
          className={`inline-flex min-h-10 items-center font-semibold underline decoration-2 underline-offset-4 ${onBand ? "text-on-band decoration-white/50 hover:decoration-white" : "text-accent-fg decoration-accent-fg/30 hover:decoration-accent-fg"}`}
        >
          {linkLabel}
        </Link>
      )}
    </div>
  );
}
