import { MARK_COLOR } from "@/lib/mark";

// The Axio mark for the header and footer: Peak, bare, in the accent. An open
// apex with a point inside it. Same geometry as
// brands/axio/tools/brand/marks/axio-glyph.svg and glyphSvg() in lib/mark.ts.
export default function Mark({ size = 22 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ display: "block", flex: "none" }}
    >
      <path d="M4 20 12 4l8 16" stroke={MARK_COLOR} strokeWidth="2.6" />
      <circle cx="12" cy="14.5" r="2" fill={MARK_COLOR} />
    </svg>
  );
}
