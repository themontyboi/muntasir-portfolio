import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/portfolio";
import styles from "./Contact.module.css";

export function Contact() {
  return (
    <section id="contact" className={styles.contact} aria-labelledby="contact-heading">
      <div>
        <small>Contact / Melbourne, Australia</small>
        <h2 id="contact-heading">Let&rsquo;s talk.</h2>
        <p>I&rsquo;m open to software, applied AI and cybersecurity opportunities.</p>
      </div>
      <div className={styles.links}>
        <a className={styles.email} href={`mailto:${siteConfig.email}`}>{siteConfig.email} <ArrowUpRight aria-hidden="true" /></a>
        <div>{[["LinkedIn", siteConfig.linkedinUrl], ["GitHub", siteConfig.githubUrl]].map(([name, href]) => (
          <a key={name} href={href} target="_blank" rel="noopener noreferrer">{name} <ArrowUpRight size={15} aria-hidden="true" /></a>
        ))}</div>
      </div>
    </section>
  );
}
