import Image from "next/image";
import type { AppShot as Shot } from "@/lib/app";

/** A picture of the app with its caption. The file is already sized, so it is served as it is. */
export default function AppShot({ shot, lead }: { shot: Shot; lead?: boolean }) {
  return (
    <figure className="shot">
      <Image src={shot.src} width={shot.width} height={shot.height} alt={shot.alt} unoptimized priority={lead} />
      <figcaption>{shot.caption}</figcaption>
    </figure>
  );
}
