import { WorkFilters } from "@/components/studio/WorkFilters";
import { works, workRow, libraryRows } from "@/lib/work";
import { WorkList } from "@/components/studio/WorkList";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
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
  searchParams: Promise<{ collection?: string }>;
}) {
  const { collection } = await searchParams,
    chosen = groups.find((g) => g === collection) ?? "All";
  const rows = works()
    .filter((p) => chosen === "All" || p.group === chosen)
    .map((project) => ({
      ...workRow(project),
      alt: project.gallery.find((image) => image.src === project.image)?.alt,
    }));
  const library = chosen === "Library" || chosen === "All" ? libraryRows() : [];
  return (
    <main id="main-content" className="studio-wrap collection-shell">
      <header className={styles.indexHeading}>
        <div>
          <p className="studio-kicker">Greeneyed Studio</p>
          <h1>Work index</h1>
        </div>
        <p className={styles.count} aria-live="polite"><b>{rows.length + library.length}</b> projects</p>
      </header>
      <WorkFilters groups={groups} chosen={chosen} />
      {rows.length > 0 && <section aria-label={chosen === "All" ? "Project case studies" : chosen}>
        <h2 className="sr-only">{chosen === "All" ? "Project case studies" : chosen}</h2>
        <WorkList rows={rows} />
      </section>}
      {library.length > 0 && <section aria-labelledby="work-library">
        <div className={styles.libraryHeading}>
          <h2 id="work-library">Application library</h2>
          <Link href="/apps">Search library <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
        <WorkList rows={library} compact offset={rows.length} />
      </section>}
    </main>
  );
}
