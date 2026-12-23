import {
  ArrowUpRight,
  Award,
  BriefcaseBusiness,
  GraduationCap,
  PencilRuler,
} from "lucide-react";
import {
  academicHighlights,
  certificates,
  coursework,
  education,
  experience,
  siteConfig,
} from "@/data/portfolio";
import styles from "./Credentials.module.css";

export function Credentials({ full = false }: { full?: boolean }) {
  const sectionId = (id: string) => (full ? undefined : id);
  return (
    <div className={styles.facts} data-full={full}>
      {full && (
        <section>
          <h3>
            <PencilRuler aria-hidden /> Independent work
          </h3>
          <article>
            <h4>{siteConfig.studioRole}</h4>
            <p>{siteConfig.studioSummary}</p>
          </article>
        </section>
      )}
      <section id={sectionId("employment-profile")}>
        <h3 id={sectionId("experience")}>
          <BriefcaseBusiness aria-hidden /> Employment
        </h3>
        {experience.map((item) => (
          <article key={item.role}>
            <h4>{item.role}</h4>
            <p>
              {item.employer} · {item.location}
            </p>
            <p>{item.dates || item.supportingLabel}</p>
            {full && (
              <ul>
                {item.themes.map((theme) => (
                  <li key={theme}>{theme}</li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </section>
      <section id={sectionId("academic-profile")}>
        <h3 id={sectionId("education")}>
          <GraduationCap aria-hidden /> Education
        </h3>
        {education.map((item) => (
          <article key={item.institution}>
            <h4>{item.status}</h4>
            <p>{item.institution}</p>
            {full && <p>{item.location}</p>}
          </article>
        ))}
        {full && (
          <details>
            <summary>Coursework &amp; results</summary>
            <p>{coursework.join(", ")}</p>
            <ul>
              {academicHighlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </details>
        )}
      </section>
      <section>
        <h3 id={sectionId("certificates")}>
          <Award aria-hidden /> Certificates
        </h3>
        {certificates.map((item) => (
          <article key={item.title}>
            <h4>{item.title}</h4>
            <p>
              {[item.provider, item.issueDate, item.courseLength]
                .filter(Boolean)
                .join(" · ")}
            </p>
            {full && item.instructors && <p>{item.instructors.join(", ")}</p>}
            {(item.credentialUrl || item.image) && (
              <a
                href={item.credentialUrl || item.image!}
                target="_blank"
                rel="noopener noreferrer"
              >
                View certificate <ArrowUpRight size={16} aria-hidden />
              </a>
            )}
          </article>
        ))}
      </section>
    </div>
  );
}
