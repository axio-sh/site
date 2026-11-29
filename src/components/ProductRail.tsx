import { ProductList } from "@tessera/marketing";
import { PRODUCT_LIST, productHref, type Product } from "@/lib/products";
import { PRODUCT_ICONS } from "./Icons";
import StatusBadge from "./StatusBadge";

/** Products as rows: icon, name and tagline, platforms, status. Every product unless a list is given. */
export default function ProductRail({ products = PRODUCT_LIST }: { products?: Product[] }) {
  return (
    <ProductList
      items={products.map((p) => {
        const Icon = PRODUCT_ICONS[p.id];
        return { name: p.name, tagline: p.tagline, href: productHref(p.id), color: p.color, icon: <Icon />, platforms: p.platforms, badge: <StatusBadge product={p} /> };
      })}
    />
  );
}
