"use client";

import { ArrowUpRight, Menu, Pause, Play, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems, siteConfig } from "@/data/portfolio";
import { openResumeModal } from "@/lib/resume-modal";
import "../hero/motion.css";
import styles from "./Navigation.module.css";
import "../personal/navigation.css";

const motionKey = "greeneyed.motion-paused";

function MotionToggle() {
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  function apply(value: boolean) {
    document.documentElement.toggleAttribute("data-motion-paused", value);
    setPaused(value);
  }

  useEffect(() => {
    const query = matchMedia("(prefers-reduced-motion: reduce)");
    const syncSystem = () => setReduced(query.matches);
    function syncStorage() {
      try { apply(localStorage.getItem(motionKey) === "true"); } catch { /* Storage is optional. */ }
    }
    syncSystem();
    syncStorage();
    query.addEventListener("change", syncSystem);
    window.addEventListener("storage", syncStorage);
    return () => {
      query.removeEventListener("change", syncSystem);
      window.removeEventListener("storage", syncStorage);
    };
  }, []);

  const label = reduced ? "Motion paused by system preference" : paused ? "Resume animations" : "Pause animations";
  return (
    <button type="button" className="exhibit-motion-toggle" aria-label={label} title={label}
      disabled={reduced} onClick={() => {
        apply(!paused);
        try { localStorage.setItem(motionKey, String(!paused)); } catch { /* Applies for this visit. */ }
      }}>
      {paused || reduced ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
    </button>
  );
}

function navigationHref(href: NonNullable<(typeof navItems)[number]["href"]>, isHomepage: boolean) {
  return !isHomepage && href.startsWith("#") ? `/${href}` : href;
}

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const desktopNavRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const isHomepage = pathname === "/";

  useEffect(() => {
    if (!isOpen) return;
    const desktop = matchMedia("(min-width: 64rem)");
    const close = () => dialogRef.current?.close();
    function onResize() {
      if (desktop.matches) {
        close();
        desktopNavRef.current?.querySelector("a")?.focus({ preventScroll: true });
      }
    }
    desktop.addEventListener("change", onResize);
    window.addEventListener("popstate", close);
    window.addEventListener("hashchange", close);
    return () => {
      desktop.removeEventListener("change", onResize);
      window.removeEventListener("popstate", close);
      window.removeEventListener("hashchange", close);
    };
  }, [isOpen]);

  return (
    <header className={`mh-header ${isHomepage || pathname === "/work" || pathname === "/apps" ? "mh-home" : ""}`}>
      <nav
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
        aria-label="Primary navigation"
      >
        <Link
          href={isHomepage ? "#top" : "/#top"}
          aria-label={siteConfig.name + " home"}
          className="mh-signature"
        >
          Mh.
        </Link>

        <div ref={desktopNavRef} className="mh-links hidden items-center lg:flex">
          {navItems.filter(item => item.href !== "#contact").map((item) =>
            item.action === "resume" ? (
              <button
                key={item.label}
                type="button"
                className="rounded-full px-4 py-2 text-sm font-medium text-[var(--text-secondary)] transition hover:bg-[var(--accent-soft)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
                onClick={openResumeModal}
              >
                {item.label}
              </button>
            ) : (
              <Link
                key={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                href={navigationHref(item.href!, isHomepage)}
                className="rounded-full px-4 py-2 text-sm font-medium text-[var(--text-secondary)] transition hover:bg-[var(--accent-soft)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
              >
                {item.label}
              </Link>
            ),
          )}
        </div>

        <div className="mh-actions flex items-center gap-2">
        <Link className="mh-contact" href={navigationHref("#contact", isHomepage)}>Get in touch <ArrowUpRight size={18} aria-hidden /></Link>
        <MotionToggle />
        <button
          ref={menuButtonRef}
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-full border border-[var(--border-primary)] text-[var(--text-primary)] transition hover:bg-[var(--accent-soft)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] lg:hidden"
          aria-label="Open navigation menu"
          aria-haspopup="dialog"
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          onClick={() => {
            menuButtonRef.current?.focus({ preventScroll: true });
            dialogRef.current?.showModal();
            setIsOpen(true);
          }}
        >
          <Menu aria-hidden="true" size={20} />
        </button>
        </div>
      </nav>

      <dialog ref={dialogRef} id="mobile-navigation" aria-labelledby="mobile-menu-title"
        className={styles.menu} onClose={() => setIsOpen(false)}
        onKeyDown={(event) => {
          if (event.key !== "Tab") return;
          const controls = event.currentTarget.querySelectorAll<HTMLElement>("button, a[href]");
          const first = controls[0], last = controls[controls.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
          }
        }}>
        <div className={styles.inner}>
          <div className={styles.head}>
            <span>{siteConfig.name}</span>
            <button type="button" aria-label="Close navigation menu" onClick={() => dialogRef.current?.close()}>
              <X size={22} aria-hidden="true" />
            </button>
          </div>
          <h2 id="mobile-menu-title" className={styles.label}>Navigation</h2>
          <nav aria-labelledby="mobile-menu-title" className={styles.links}>
            {navItems.map((item, i) => {
              const content = <><small aria-hidden="true">{String(i + 1).padStart(2, "0")}</small>{item.label}<ArrowUpRight aria-hidden="true" size={18} /></>;
              return item.action === "resume"
                ? <button key={item.label} type="button" onClick={() => {
                    dialogRef.current?.close();
                    openResumeModal();
                  }}>{content}</button>
                : <Link key={item.href} aria-current={pathname === item.href ? "page" : undefined} href={navigationHref(item.href!, isHomepage)} prefetch={false}
                    onClick={() => dialogRef.current?.close()}>{content}</Link>;
            })}
          </nav>
        </div>
      </dialog>
    </header>
  );
}
