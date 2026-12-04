import { ImageResponse } from "next/og";
import { glyphDataUri } from "@/lib/mark";

// The tab icon: Peak, bare, the same glyph as the header. It has no tile, so
// it fills the icon edge to edge and sits on the tab bar's own colour.
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex" }}>
        <img alt="" src={glyphDataUri()} width={size.width} height={size.height} />
      </div>
    ),
    size,
  );
}
