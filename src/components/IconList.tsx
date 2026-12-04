import type { ReactNode } from "react";

/** A short list beside a picture, each point after an icon from Tessera's
 * set. Tessera's split layout draws a list of this shape, the icon in the
 * product's colour. */
export default function IconList({ items }: { items: { icon: ReactNode; text: ReactNode }[] }) {
  return (
    <ul>
      {items.map((item, i) => (
        <li key={i}>
          {item.icon}
          <span>{item.text}</span>
        </li>
      ))}
    </ul>
  );
}
