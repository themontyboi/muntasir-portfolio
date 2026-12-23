import { WorkFilters } from "@/components/studio/WorkFilters";
import { ViewSwitch } from "@/components/studio/ViewSwitch";
import { works, workRow, libraryRows } from "@/lib/work";
import { WorkList } from "@/components/studio/WorkList";
import Link from "next/link";
import { ArrowUpRight, Search, X } from "lucide-react";
import styles from "@/components/studio/WorkIndex.module.css";
export const metadata = {
  title: "Work index | Muntasir Hasan",
  alternates: { canonical: "/work" },
};
const groups = [
  "All",
  "Software",
  "Studio",
  "Games",
  "University",
  "Library",
] as const;
export default async function WorkPage({
  searchParams,
}: {
  searchParams: Promise<{ collection?: string; q?: string | string[] }>;
}) {
  const { collection, q } = await searchParams,
    chosen = groups.find((g) => g === collection) ?? "All";
  const query = typeof q === "string" ? q.trim().slice(0, 100) : "";
  const matches = (text: string) =>
    text.toLowerCase().includes(query.toLowerCase());
  const rows = works()
    .filter((p) => chosen === "All" || p.group === chosen)
    .filter((p) =>
      matches(
        [p.title, p.category, p.description, ...p.technologies].join(" "),
      ),
    )
    .map((project) => ({
      ...workRow(project),
      alt: project.gallery.find((image) => image.src === project.image)?.alt,
    }));
  const library =
    chosen === "Library" || chosen === "All"
      ? libraryRows().filter((p) =>
          matches([p.title, p.category, p.description].join(" ")),
        )
      : [];
  const count = rows.length + library.length;
  return (
    <main id="main-content" className={styles.collection}>
      <header className={styles.indexHeading}>
        <div>
          <p className={styles.kicker}>01 / Portfolio</p>
          <h1>
            Work <em>index.</em>
          </h1>
        </div>
        <form action="/work" role="search" className={styles.search}>
          {chosen !== "All" && (
            <input type="hidden" name="collection" value={chosen} />
          )}
          <input
            key={query}
            name="q"
            type="search"
            maxLength={100}
            aria-label="Search projects and technologies"
            placeholder="Search projects and technologies"
            defaultValue={query}
          />
          {query && (
            <Link
              href={chosen === "All" ? "/work" : "/work?collection=" + chosen}
              aria-label="Clear search"
            >
              <X size={18} />
            </Link>
          )}
          <button aria-label="Search" type="submit">
            <Search size={19} />
          </button>
        </form>
      </header>
      <div className={styles.toolbar}>
        <WorkFilters groups={groups} chosen={chosen} query={query} />
        <p className={styles.count} aria-live="polite">
          <b>{count}</b> {count === 1 ? "project" : "projects"}
        </p>
        <ViewSwitch />
      </div>
      {!count && (
        <p>
          No matches in this collection.{" "}
          <Link className="underline" href="/work">
            Show all work
          </Link>
        </p>
      )}
      {rows.length > 0 && (
        <section
          aria-label={chosen === "All" ? "Project case studies" : chosen}
        >
          <h2 className="sr-only">
            {chosen === "All" ? "Project case studies" : chosen}
          </h2>
          <WorkList rows={rows} />
        </section>
      )}
      {library.length > 0 && (
        <section aria-labelledby="work-library">
          <div className={styles.libraryHeading}>
            <h2 id="work-library">Application library</h2>
            <Link href="/apps">
              Search library <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <WorkList rows={library} compact offset={rows.length} />
        </section>
      )}
    </main>
  );
}
