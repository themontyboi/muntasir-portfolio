import { works, workRow } from "@/lib/work";
import { WorkList } from "@/components/studio/WorkList";
export const metadata = {
  title: "Security & university work | Muntasir Hasan",
  alternates: { canonical: "/cybersecurity" },
};
export default function Cases() {
  const all = works();
  return (
    <main id="main-content" className="studio-wrap collection-shell">
      <p className="studio-kicker">Greeneyed / Case files</p>
      <h1>Security & university work</h1>
      <p className="band-intro">
        Academic labs and design studies, alongside local software for reviewing
        evidence.
      </p>
      <h2 className="collection-subtitle">University investigations</h2>
      <WorkList
        rows={all.filter((p) => p.group === "University").map(workRow)}
      />
      <h2 className="collection-subtitle">Analyst software</h2>
      <WorkList
        rows={all
          .filter((p) =>
            ["tracepoint", "meridian", "postmark"].includes(p.slug),
          )
          .map(workRow)}
      />
    </main>
  );
}
