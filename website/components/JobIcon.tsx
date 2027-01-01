import type { ReactNode, SVGProps } from "react";

// One stroke glyph per job; names match the `icon` field in lib/jobs.ts.
const glyphs: Record<string, ReactNode> = {
  // browser window with a sidebar
  "web-design": (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 9h18M9 9v11" />
    </>
  ),
  // code brackets with a slash
  coding: <path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" />,
  // four swatches in a grid
  "design-systems": (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </>
  ),
  // video camera
  video: (
    <>
      <rect x="2.5" y="6" width="13" height="12" rx="2.5" />
      <path d="m15.5 11 6-3.5v9L15.5 13z" />
    </>
  ),
  // pencil
  writing: (
    <>
      <path d="M4 20h4L18.5 9.5l-4-4L4 16z" />
      <path d="m13.5 6.5 4 4" />
    </>
  ),
  // megaphone with sound waves
  marketing: (
    <>
      <path d="M4 10v4a1 1 0 0 0 1 1h3l6 4V5l-6 4H5a1 1 0 0 0-1 1z" />
      <path d="M17.5 9.5a3.5 3.5 0 0 1 0 5M20 7a7 7 0 0 1 0 10" />
    </>
  ),
  // magnifier over a tiny bar chart
  seo: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m15.5 15.5 5 5" />
      <path d="M8 12.5v-2M10.5 12.5V8.5M13 12.5v-3" />
    </>
  ),
  // speech bubble
  social: (
    <>
      <path d="M20.5 11.5a7.5 7.5 0 0 1-10.9 6.7L4.5 20l1.4-4.6A7.5 7.5 0 1 1 20.5 11.5z" />
      <path d="M9 11.5h.01M12.5 11.5h.01M16 11.5h.01" />
    </>
  ),
  // envelope
  email: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 7.5 8.5 6 8.5-6" />
    </>
  ),
  // page with lines
  documents: (
    <>
      <path d="M6 3h8l4 4v14H6z" />
      <path d="M14 3v4h4M9 12h6M9 16h6" />
    </>
  ),
  // bar chart on axes
  data: (
    <>
      <path d="M4 4v16h16" />
      <path d="M8 16v-4M12 16V8M16 16v-6" />
    </>
  ),
  // sparkles
  ai: (
    <>
      <path d="m12 3 1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z" />
      <path d="m18.5 15 .7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z" />
    </>
  ),
  // cloud
  cloud: <path d="M7 18h10a4 4 0 0 0 .5-8 6 6 0 0 0-11.5 1.5A3.5 3.5 0 0 0 7 18z" />,
  // shield with check
  security: (
    <>
      <path d="M12 3 4 6v6c0 4.5 3.4 7.8 8 9 4.6-1.2 8-4.5 8-9V6z" />
      <path d="m8.5 12 2.5 2.5L16 10" />
    </>
  ),
  // phone
  mobile: (
    <>
      <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
      <path d="M11 18.5h2" />
    </>
  ),
  // bug
  qa: (
    <>
      <rect x="8" y="7.5" width="8" height="11" rx="4" />
      <path d="m9.5 3 1.5 3M14.5 3 13 6M4.5 11H8M16 11h3.5M4.5 15H8M16 15h3.5M6.5 19.5l2-2M17.5 19.5l-2-2" />
    </>
  ),
  // open book
  research: <path d="M2 5h6a4 4 0 0 1 4 4v11a3 3 0 0 0-3-3H2zM22 5h-6a4 4 0 0 0-4 4v11a3 3 0 0 1 3-3h7z" />,
  // robot head
  agents: (
    <>
      <rect x="4" y="8" width="16" height="12" rx="3" />
      <path d="M12 8V4M9.5 4h5M2.5 13v3M21.5 13v3M9 17h6" />
      <circle cx="9" cy="13" r="1" />
      <circle cx="15" cy="13" r="1" />
    </>
  ),
  // hexagon with code chevrons
  dotnet: (
    <>
      <path d="M12 2.5 20.5 7v10L12 21.5 3.5 17V7z" />
      <path d="m9 9.5-1.5 2L9 13.5M15 9.5l1.5 2-1.5 2" />
    </>
  ),
  // clipboard with check
  productivity: (
    <>
      <rect x="5" y="4" width="14" height="17" rx="2" />
      <path d="M9 4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1H9z" />
      <path d="m9 13.5 2 2 4-4" />
    </>
  ),
};

const fallback: ReactNode = (
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 8v4l3 2" />
  </>
);

export function JobIcon({ name, ...props }: { name: string } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable={false}
      {...props}
    >
      {glyphs[name] ?? fallback}
    </svg>
  );
}
