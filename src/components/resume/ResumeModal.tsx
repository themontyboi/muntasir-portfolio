"use client";

import { ArrowUpRight, GitBranch, Link2, Mail, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { practice, siteConfig } from "@/data/portfolio";
import { RESUME_MODAL_EVENT } from "@/lib/resume-modal";
import { Credentials } from "./Credentials";
import { Toolkit } from "./Toolkit";
import styles from "./ResumeModal.module.css";

const views = ["Skills", "Projects", "Background"] as const;

export function ResumeModal() {
  const dialog = useRef<HTMLDialogElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const [view, setView] = useState<(typeof views)[number]>("Skills");

  useEffect(() => {
    function open() {
      setView("Skills");
      dialog.current?.showModal();
      body.current?.scrollTo(0, 0);
    }
    window.addEventListener(RESUME_MODAL_EVENT, open);
    return () => window.removeEventListener(RESUME_MODAL_EVENT, open);
  }, []);

  return (
    <dialog
      ref={dialog}
      className={styles.sheet}
      aria-labelledby="cv-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) dialog.current?.close();
      }}
    >
      <header>
        <div className={styles.top}>
          <span>Résumé / {siteConfig.shortLocation}</span>
          <button
            type="button"
            aria-label="Close resume"
            onClick={() => dialog.current?.close()}
          >
            <X aria-hidden size={20} />
          </button>
        </div>
        <h2 id="cv-title">{siteConfig.name}</h2>
        <a href={siteConfig.studioUrl} target="_blank" rel="noopener noreferrer">
          {siteConfig.studioRole} <ArrowUpRight size={16} aria-hidden />
        </a>
        <div className={styles.links}>
          <a href={"mailto:" + siteConfig.email}>
            <Mail size={16} aria-hidden />
            {siteConfig.email}
          </a>
          <a
            href={siteConfig.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Link2 size={16} aria-hidden />
            LinkedIn
          </a>
          <a
            href={siteConfig.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <GitBranch size={16} aria-hidden />
            GitHub
          </a>
        </div>
      </header>
      <div
        role="group"
        aria-label="Résumé sections"
        className={styles.switcher}
      >
        {views.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={view === name}
            onClick={() => {
              setView(name);
              body.current?.scrollTo(0, 0);
            }}
          >
            {name}
          </button>
        ))}
      </div>
      <div
        ref={body}
        tabIndex={0}
        role="region"
        aria-label={view}
        className={styles.content}
      >
        {view === "Background" ? (
          <Credentials full />
        ) : view === "Skills" ? (
          <>
            <p className={styles.profile}>
              I build local AI tools, offline web apps and games. My
              cybersecurity studies shape how I handle user data, verify
              evidence and design for recovery when software fails.
            </p>
            <Toolkit />
          </>
        ) : (
          <div className={styles.projects}>
            {practice.map(({ title, examples }) => (
              <section key={title}>
                <h3>{title}</h3>
                {examples.map((example) => (
                  <article key={example.slug}>
                    <a
                      href={"/projects/" + example.slug}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {example.name} <ArrowUpRight size={16} aria-hidden />
                    </a>
                    <p>{example.work}</p>
                    {"github" in example && example.github && (
                      <a
                        href={example.github}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <GitBranch size={15} aria-hidden /> GitHub
                      </a>
                    )}
                  </article>
                ))}
              </section>
            ))}
          </div>
        )}
      </div>
    </dialog>
  );
}
