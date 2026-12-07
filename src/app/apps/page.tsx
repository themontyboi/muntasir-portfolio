import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { connection } from "next/server";
import { AppGallery } from "@/components/showcase/AppGallery";
import { showcaseApps } from "@/data/app-showcase";
import styles from "@/components/studio/WorkIndex.module.css";

const description = "Explore Muntasir Hasan's 26 application prototypes across Agency Six and Prototype Lab, with real screenshots and workflow recordings.";

export const metadata: Metadata = {
  title: "App Showcase | Muntasir Hasan",
  description,
  alternates: { canonical: "/apps" },
  openGraph: { title: "App Showcase | Muntasir Hasan", description, url: "/apps" },
};

export default async function AppShowcasePage() {
  await connection();
  return (
    <main id="main-content" className={`app-showcase-shell ${styles.libraryPage}`}>
      <header className="mb-9 flex flex-wrap items-end justify-between gap-6">
        <div>
          <Link href="/" className="case-back-link"><ArrowLeft size={16} aria-hidden="true" /> Portfolio</Link>
          <p className="section-label mt-4 text-xs font-semibold uppercase">Original collection</p>
          <h1 className="display-heading mt-2 text-4xl font-semibold sm:text-5xl">Application library</h1>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">{showcaseApps.length} prototypes from Agency Six and Prototype Lab.</p>
        </div>
        <Link href="/#studio" className="case-back-link min-h-11">Studio V2 collection <ArrowUpRight size={16} aria-hidden="true" /></Link>
      </header>
      <section id="app-gallery" className="app-gallery-section" aria-labelledby="app-gallery-title">
        <h2 id="app-gallery-title" className="sr-only">Browse prototypes</h2>
        <AppGallery apps={showcaseApps} />
      </section>
    </main>
  );
}
