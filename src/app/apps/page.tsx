import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { connection } from "next/server";
import { AppGallery } from "@/components/showcase/AppGallery";
import { showcaseApps } from "@/data/app-showcase";
import styles from "@/components/studio/WorkIndex.module.css";

const description =
  "Explore Muntasir Hasan's 26 application prototypes across Agency Six and Prototype Lab, with real screenshots and workflow recordings.";

export const metadata: Metadata = {
  title: "App Showcase | Muntasir Hasan",
  description,
  alternates: { canonical: "/apps" },
  openGraph: {
    title: "App Showcase | Muntasir Hasan",
    description,
    url: "/apps",
  },
};

export default async function AppShowcasePage() {
  await connection();
  return (
    <main
      id="main-content"
      className={`${styles.collection} ${styles.libraryPage}`}
    >
      <header className={styles.indexHeading}>
        <div>
          <p className={styles.kicker}>02 / Agency Six &amp; Prototype Lab</p>
          <h1>
            App <em>library.</em>
          </h1>
        </div>
        <Link href="/work?collection=Studio">
          Field and security tools <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </header>
      <section
        id="app-gallery"
        className="app-gallery-section"
        aria-labelledby="app-gallery-title"
      >
        <h2 id="app-gallery-title" className="sr-only">
          Browse prototypes
        </h2>
        <AppGallery apps={showcaseApps} />
      </section>
    </main>
  );
}
