import { ArrowUpRight, FileText } from "lucide-react";
import { certificates, education, experience, siteConfig } from "@/data/portfolio";
import { ResumeButton } from "@/components/ui/ResumeButton";
import styles from "./ProfessionalBackground.module.css";

const practice = [
  ["Software", "Python, C#, TypeScript, React and Unity"],
  ["Local AI", "Ollama, FastAPI, document retrieval and speech interfaces"],
  ["Security labs", "Network analysis with Wireshark and disk forensics with Autopsy"],
  ["Infrastructure labs", "Kubernetes, Prometheus and Grafana"],
] as const;

export function ProfessionalBackground() {
  return (
    <section id="about" aria-labelledby="background-title" className={styles.background}>
      <header className={styles.intro}>
        <p className={styles.kicker}>{siteConfig.shortLocation}</p>
        <h2 id="background-title">Professional background</h2>
        <p>I study cybersecurity and build local AI tools, web applications and games.
          My career interests are software engineering, security operations and technical support.</p>
        <ResumeButton className={styles.action}><FileText size={17} aria-hidden="true" /> View résumé</ResumeButton>
      </header>
      <div className={styles.facts}>
        <section id="professional-profile" aria-labelledby="skills">
          <h3 id="skills">Technical skills</h3>
          <dl>{practice.map(([area, detail]) => <div key={area}><dt>{area}</dt><dd>{detail}</dd></div>)}</dl>
        </section>
        <section id="academic-profile" aria-labelledby="education">
          <h3 id="education">Education</h3>
          <dl>{education.map((item) => <div key={item.institution}><dt>{item.status}</dt><dd>{item.institution}</dd></div>)}</dl>
        </section>
        <section id="employment-profile" aria-labelledby="experience">
          <h3 id="experience">Experience</h3>
          <dl>{experience.map((item) => <div key={item.role}>
            <dt>{item.role}</dt>
            <dd>{[item.employer, item.location, item.dates].filter(Boolean).join(" · ")}</dd>
            {item.supportingLabel && <dd>{item.supportingLabel}</dd>}
          </div>)}</dl>
        </section>
        <section aria-labelledby="certificates">
          <h3 id="certificates">Course certificates</h3>
          <dl>{certificates.map((item) => <div key={item.title}>
            <dt>{item.title}</dt>
            <dd>{[item.provider, item.issueDate, item.courseLength].filter(Boolean).join(" · ")}</dd>
            {(item.credentialUrl || item.image) && <dd><a className={styles.action} href={item.credentialUrl || item.image!}>
              View certificate <ArrowUpRight size={15} aria-hidden="true" />
            </a></dd>}
          </div>)}</dl>
        </section>
      </div>
    </section>
  );
}
