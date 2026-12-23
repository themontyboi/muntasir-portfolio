"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";

function reveal(link: HTMLElement, nav: HTMLElement) {
  const item = link.getBoundingClientRect(),
    box = nav.getBoundingClientRect();
  if (item.right > box.right - 16)
    nav.scrollLeft += item.right - box.right + 16;
  else if (item.left < box.left + 8) nav.scrollLeft -= box.left + 8 - item.left;
}

export function WorkFilters({
  groups,
  chosen,
  query,
}: {
  groups: readonly string[];
  chosen: string;
  query: string;
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const nav = ref.current;
    if (!nav) return;
    const update = () =>
      nav.parentElement?.toggleAttribute(
        "data-more",
        nav.scrollLeft + nav.clientWidth < nav.scrollWidth - 1,
      );
    const resize = new ResizeObserver(() => {
      const current = nav.querySelector<HTMLElement>('[aria-current="page"]');
      if (current) reveal(current, nav);
      update();
    });
    resize.observe(nav);
    nav.addEventListener("scroll", update, { passive: true });
    return () => {
      resize.disconnect();
      nav.removeEventListener("scroll", update);
    };
  }, [chosen]);
  return (
    <div className="work-filter-strip">
      <nav
        ref={ref}
        className="studio-filters"
        aria-label="Project discipline"
        onFocus={(e) => reveal(e.target, e.currentTarget)}
        onKeyDown={(e) => {
          const links = Array.from(e.currentTarget.querySelectorAll("a"));
          const index = links.indexOf(e.target as HTMLAnchorElement);
          if (index < 0 || e.altKey || e.ctrlKey || e.metaKey) return;
          const destination = {
            ArrowLeft: index - 1,
            ArrowRight: index + 1,
            Home: 0,
            End: links.length - 1,
          }[e.key];
          if (destination === undefined) return;
          e.preventDefault();
          links[Math.max(0, Math.min(destination, links.length - 1))].focus({
            preventScroll: true,
          });
        }}
      >
        {groups.map((group) => (
          <Link
            key={group}
            prefetch={false}
            scroll={false}
            aria-current={group === chosen ? "page" : undefined}
            href={{pathname:"/work", query:{collection:group==="All"?undefined:group,q:query||undefined}}}
          >
            {group==="Studio"?"Field tools":group}
          </Link>
        ))}
      </nav>
    </div>
  );
}
