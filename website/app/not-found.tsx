import Link from "next/link";
import { btnPrimary, btnQuiet } from "@/lib/ui";

export default function NotFound() {
  return (
    <div className="wrap py-20">
      <h1 className="display title-page">That page does not exist</h1>
      <p className="mt-4 max-w-xl text-lg text-muted">The link may be old, or the skill may have been renamed. Try the full list.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link className={btnPrimary} href="/skills/">
          Browse all skills
        </Link>
        <Link className={btnQuiet} href="/">
          Back home
        </Link>
      </div>
    </div>
  );
}
