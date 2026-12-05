import { docsNav } from "@/lib/docs";

/**
 * Every docs page, beside the one being read: the list the first page
 * starts with, kept on each page so the others stay one click away, in
 * Tessera's contents box with the page being read marked. On a wide screen
 * it is a column that stays in view; on a narrow one a fold above the page
 * that names the page, open on the first page and closed on the others, so
 * a section's words come first.
 */
export default function DocsNav({ slug }: { slug: string }) {
  const items = docsNav(slug);
  const current = items.find((item) => item.current);
  const list = (
    <ol className="ts-contents__list">
      {items.map((item) => (
        <li key={item.href}>
          <a href={item.href} aria-current={item.current ? "page" : undefined}>
            {item.title}
          </a>
        </li>
      ))}
    </ol>
  );
  return (
    <nav className="docs-nav" aria-label="Documentation">
      <details className="ts-contents docs-nav__fold" open={slug === ""}>
        <summary className="ts-contents__title">
          Contents
          {slug !== "" && current && <span className="docs-nav__here"> · {current.title}</span>}
        </summary>
        {list}
      </details>
      <div className="ts-contents docs-nav__column">
        <p className="ts-contents__title">Contents</p>
        {list}
      </div>
    </nav>
  );
}
