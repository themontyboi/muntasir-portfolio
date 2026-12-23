import { ArrowUpRight, FileText, Plus } from "lucide-react";
import Link from "next/link";
import { practice, siteConfig } from "@/data/portfolio";
import { Credentials } from "@/components/resume/Credentials";
import { Toolkit } from "@/components/resume/Toolkit";
import { ResumeButton } from "@/components/ui/ResumeButton";
import { StudioLink } from "@/components/ui/StudioLink";
import styles from "./ProfessionalBackground.module.css";

export function ProfessionalBackground() {
  return (
    <section
      id="about"
      aria-labelledby="background-title"
      className={styles.background}
    >
      <div className={styles.profile}>
        <header className={styles.intro}>
          <p className={styles.kicker}>About me / {siteConfig.shortLocation}</p>
          <h2 id="background-title">
            Behind the <em>work.</em>
          </h2>
          <strong>{siteConfig.studioRole}</strong>
          <p>
            I build software for screens as small as a watch face and as large
            as a shared classroom wall.
          </p>
          <p>
            I’m studying cybersecurity in Melbourne. I’m interested in software
            engineering, security operations and technical support.
          </p>
          <div className={styles.actions}>
            <ResumeButton className={styles.action}>
              <FileText size={18} aria-hidden /> View résumé
            </ResumeButton>
            <StudioLink />
          </div>
        </header>
        <section id="professional-profile" aria-labelledby="skills">
          <h3 id="skills" className={styles.kicker}>
            Technical skills &amp; project experience
          </h3>
          {practice.map(({ title, tools, examples }, i) => (
            <details key={title}>
              <summary>
                <span className={styles.number}>0{i + 1}</span>
                <span>
                  {title}
                  <small>{tools.join(" · ")}</small>
                </span>
                <Plus size={22} aria-hidden />
              </summary>
              <div className={styles.examples}>
                {examples.map((item) => (
                  <article key={item.slug}>
                    <Link href={"/projects/" + item.slug}>
                      {item.name} <ArrowUpRight size={16} aria-hidden />
                    </Link>
                    <p>{item.work}</p>
                  </article>
                ))}
              </div>
            </details>
          ))}
        </section>
      </div>
      <details className={styles.toolkit} id="toolkit">
        <summary>
          Languages &amp; software tools <Plus size={24} aria-hidden />
        </summary>
        <Toolkit />
      </details>
      <Credentials />
    </section>
  );
}
