"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./FeaturedScroll.module.css";

export type Slide = { title: string; slug: string; image: string; alt: string; category: string; caption: string };

const number = (i: number) => String(i + 1).padStart(2, "0");
const sizes = "(min-width: 1300px) 780px, (min-width: 761px) 62vw, 94vw";

export function FeaturedCarousel({ slides }: { slides: Slide[] }) {
  const section = useRef<HTMLElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const rows = useRef<(HTMLElement | null)[]>([]);
  const claimed = useRef(false);
  const [scrollOwned, setScrollOwned] = useState(false);
  const [selection, setSelection] = useState({ index: 0, previous: -1 });
  const [reduced, setReduced] = useState(false);
  const [motionAllowed, setMotionAllowed] = useState(false);
  const [previewVisible, setPreviewVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const [reading, setReading] = useState(false);
  const [hovered, setHovered] = useState(false);
  const length = slides.length;
  const index = Math.min(selection.index, Math.max(0, length - 1));
  const mode = reduced ? "static" : scrollOwned ? "scroll" : "idle";

  const claim = useCallback(() => {
    if (claimed.current) return;
    claimed.current = true;
    setScrollOwned(true);
  }, []);
  const select = useCallback((next: number) => {
    setSelection(old => old.index === next ? old : { index: next, previous: old.index });
  }, []);

  // The reading line sits below the sticky image on phones, alongside it on desktop.
  const readingLine = useCallback(() => {
    if (!reduced && rail.current && matchMedia("(max-width: 760px)").matches) {
      const bottom = parseFloat(getComputedStyle(rail.current).top) + rail.current.offsetHeight;
      return bottom + Math.max(0, innerHeight - bottom) * 0.45;
    }
    return innerHeight * 0.49;
  }, [reduced]);

  useEffect(() => {
    const pref = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      setReduced(pref.matches);
      setMotionAllowed(!document.hidden && !pref.matches && !document.documentElement.hasAttribute("data-motion-paused"));
    };
    const policy = new MutationObserver(sync);
    policy.observe(document.documentElement, { attributes: true, attributeFilter: ["data-motion-paused"] });
    pref.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    sync();
    return () => {
      policy.disconnect();
      pref.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  useEffect(() => {
    const node = section.current;
    if (!node || !length) return;
    let frame = 0;
    let settle = 0;
    let settledY: number | null = null;
    function measure() {
      frame = 0;
      const first = rows.current[0];
      if (!first) return;
      const firstBox = first.getBoundingClientRect();
      const line = readingLine();
      const inPreview = firstBox.top + firstBox.height / 2 < innerHeight && firstBox.bottom > line;
      setPreviewVisible(inPreview);
      const bounds = node!.getBoundingClientRect();
      if (bounds.top > innerHeight || bounds.bottom <= 0) {
        settledY = null;
        return;
      }
      let nearest = 0;
      let distance = Infinity;
      rows.current.slice(0, length).forEach((row, i) => {
        if (!row) return;
        const box = row.getBoundingClientRect();
        const gap = Math.abs(box.top + box.height / 2 - line);
        if (gap < distance) { distance = gap; nearest = i; }
      });
      // Arrival at #projects may itself be a scroll. Arm only once that first view settles.
      if (nearest !== 0 || (settledY !== null && Math.abs(scrollY - settledY) > 4)) claim();
      if (claimed.current || reduced) select(nearest);
      else if (inPreview) {
        window.clearTimeout(settle);
        settle = window.setTimeout(() => { settledY = scrollY; }, 180);
      }
    }
    function queue() { if (!frame) frame = requestAnimationFrame(measure); }
    const resize = new ResizeObserver(queue);
    resize.observe(node);
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    queue();
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(settle);
      resize.disconnect();
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, [claim, length, readingLine, reduced, select]);

  useEffect(() => {
    if (mode !== "idle" || !previewVisible || !motionAllowed || paused || reading || hovered || length < 2) return;
    const timer = window.setTimeout(() => {
      if (!claimed.current) select((index + 1) % length);
    }, 5500);
    return () => window.clearTimeout(timer);
  }, [mode, previewVisible, motionAllowed, paused, reading, hovered, length, select, index]);

  function navigate(delta: number) {
    const next = (index + delta + length) % length;
    const row = rows.current[next];
    if (!row) return;
    claim();
    select(next);
    const box = row.getBoundingClientRect();
    window.scrollBy({ top: box.top + box.height / 2 - readingLine(), behavior: "instant" });
  }

  if (!length) return null;
  return (
    <section ref={section} id="projects" className={styles.section} aria-labelledby="selected-work-title"
      data-active-index={index} data-mode={mode}
      onFocusCapture={() => setReading(true)}
      onBlurCapture={e => { if (!e.currentTarget.contains(e.relatedTarget)) setReading(false); }}>
      <header className={styles.head}>
        <div><small>01 / Project exhibition</small><h2 id="selected-work-title">Selected work</h2></div>
        <Link href="/work">Work index <ArrowUpRight size={17} aria-hidden /></Link>
      </header>
      <div className={styles.track}>
        <div className={styles.rail} ref={rail}
          onPointerMove={e => { if (e.pointerType === "mouse") setHovered(true); }}
          onPointerLeave={() => setHovered(false)}>
          {!reduced && <div className={styles.stage}>
            {slides.map((slide, i) => (i === index || i === selection.previous) && (
              <div key={slide.slug} className={styles.layer} data-current={i === index} aria-hidden={i !== index}>
                <Image src={slide.image} alt={i === index ? slide.alt : ""} width={1400} height={900} sizes={sizes}
                  onLoad={e => { e.currentTarget.dataset.loaded = ""; }} />
              </div>
            ))}
          </div>}
          <div className={styles.transport} role="group" aria-label="Featured project navigation"
            onKeyDown={e => {
              if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
                e.preventDefault(); navigate(e.key === "ArrowLeft" ? -1 : 1);
              }
            }}>
            <span className={styles.counter} aria-label={`Project ${index + 1} of ${length}`}>
              <b>{number(index)}</b> / {number(length - 1)}
            </span>
            <span className={styles.marks} aria-hidden>{slides.map((p, i) => <i key={p.slug} data-current={i === index} />)}</span>
            {mode === "idle" && <button type="button" aria-label={paused ? "Resume carousel" : "Pause carousel"}
              title={paused ? "Resume automatic preview" : "Pause automatic preview"} aria-pressed={paused}
              onClick={() => setPaused(!paused)}>{paused ? <Play /> : <Pause />}</button>}
            <button type="button" aria-label="Previous project" title="Previous project" onClick={() => navigate(-1)}><ArrowLeft /></button>
            <button type="button" aria-label="Next project" title="Next project" onClick={() => navigate(1)}><ArrowRight /></button>
          </div>
        </div>
        <div className={styles.stories}>
          {slides.map((original, i) => {
            // Swap (rather than duplicate) the idle selection so every project link stays present.
            const position = mode !== "idle" ? i : i === 0 ? index : i === index ? 0 : i;
            const slide = slides[position];
            const current = position === index;
            return (
              <article key={original.slug} ref={el => { rows.current[i] = el; }} data-active={current}
                className={styles.story}>
                {reduced && <Image className={styles.staticImage} src={slide.image} alt={slide.alt} width={1400} height={900} sizes={sizes} />}
                <div className={styles.copy} onPointerMove={e => { if (e.pointerType === "mouse") setHovered(true); }}
                  onPointerLeave={() => setHovered(false)}>
                  <small><b>{number(position)}</b> {slide.category}</small>
                  <h3>{slide.title}</h3>
                  <p>{slide.caption}</p>
                  <Link href={`/projects/${slide.slug}`} prefetch={false} aria-label={`View project: ${slide.title}`}>
                    View project <ArrowUpRight size={17} aria-hidden />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
