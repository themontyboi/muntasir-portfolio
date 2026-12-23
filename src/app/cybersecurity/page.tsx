import { works, workRow } from "@/lib/work";
import { WorkList } from "@/components/studio/WorkList";
import { ArrowDown } from "lucide-react";
import styles from "@/components/studio/WorkIndex.module.css";

export const metadata = {
  title: "Security & university work | Muntasir Hasan",
  alternates: { canonical: "/cybersecurity" },
};

export default function Cases() {
  const all = works();
  const labs = all.filter((p) => p.group === "University").map(workRow);
  const tools = all
    .filter((p) =>
      ["tracepoint", "meridian", "postmark", "shadow-it-tracker"].includes(
        p.slug,
      ),
    )
    .map(workRow);
  return (
    <main id="main-content" className={`${styles.collection} ${styles.cases}`}>
      <header className={styles.indexHeading}>
        <div>
          <p className={styles.kicker}>04 / Cybersecurity</p>
          <h1>
            Case <em>files.</em>
          </h1>
        </div>
        <p>
          University investigations and design studies, alongside the tools I
          built to review logs, messages and risk.
        </p>
      </header>
      <nav className={styles.jumps} aria-label="Case file sections">
        <a href="#university">
          University work ({labs.length}) <ArrowDown size={16} aria-hidden />
        </a>
        <a href="#tools">
          Analyst software ({tools.length}) <ArrowDown size={16} aria-hidden />
        </a>
      </nav>
      <section id="university">
        <h2>University work</h2>
        <WorkList rows={labs} />
      </section>
      <section id="tools">
        <h2>Analyst software</h2>
        <WorkList rows={tools} offset={labs.length} />
      </section>
    </main>
  );
}
