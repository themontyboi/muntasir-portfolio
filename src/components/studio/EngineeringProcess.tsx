"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Blocks, Focus, GitBranch, ListChecks, RotateCcw, SlidersHorizontal } from "lucide-react";
import styles from "./EngineeringProcess.module.css";

const stages = [
  { id: "understand", title: "Understand the problem", icon: Focus, project: "Desk AI Tutor", slug: "desk-ai-tutor",
    text: "What should stay on the learner's own computer? For Desk AI Tutor, that meant keeping study material, saved conversations and model inference local." },
  { id: "design", title: "Design the architecture", icon: GitBranch, project: "Trustworthy Systems", slug: "trustworthy-systems",
    text: "In a campus marketplace design, I traced where student data crossed into identity and payment services. Those boundaries shaped the controls I proposed." },
  { id: "build", title: "Build the system", icon: Blocks, project: "Fieldbook", slug: "fieldbook",
    text: "A later checklist edit shouldn't change yesterday's inspection. Fieldbook keeps a snapshot with each inspection so the report reflects what the inspector actually checked." },
  { id: "test", title: "Test the behaviour", icon: ListChecks, project: "CodeQA", slug: "codeqa",
    text: "For CodeQA, I tested the Java submission rules with a valid post and two boundary cases. The case study compares expected behaviour with the recorded coursework results." },
  { id: "refine", title: "Refine the experience", icon: SlidersHorizontal, project: "NEONCUT", slug: "neoncut",
    text: "A caption correction shouldn't mean guessing what will change. NEONCUT previews the replacement before the editor confirms it and sends the affected clip back for rendering." },
  { id: "review", title: "Review and improve", icon: RotateCcw, project: "StreamFast", slug: "streamfast-devsecops-monitoring-lab",
    text: "Three replicas were running in my StreamFast lab. That showed the deployment worked, not that it would scale under load. A load test is the next check." },
] as const;
const number = (index: number) => String(index + 1).padStart(2, "0");
const navPositions = [[50, 10], [84.64, 30], [84.64, 70], [50, 90], [15.36, 70], [15.36, 30]];

export function EngineeringProcess() {
  const section = useRef<HTMLElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const root = section.current!;
    const items = Array.from(list.current!.children);
    const dock = panel.current!;
    let inView = false;
    let frame = 0;
    const measure = () => {
      frame = 0;
      // On narrow screens the reading line sits in the visible space below the sticky dial.
      const ceiling = getComputedStyle(root).display === "block" ? dock.getBoundingClientRect().bottom : 64;
      const line = innerHeight * .5 + Math.min(innerHeight, Math.max(64, ceiling)) * .5;
      let nearest = 0, distance = Infinity;
      items.forEach((item, i) => {
        const rect = item.getBoundingClientRect();
        const delta = Math.abs(line - rect.top - rect.height / 2);
        if (delta < distance) { distance = delta; nearest = i; }
      });
      setActive(nearest);
    };
    const queue = () => { if (inView && !frame) frame = requestAnimationFrame(measure); };
    const visible = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; queue(); });
    visible.observe(root);
    const resize = new ResizeObserver(queue);
    resize.observe(root);
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      visible.disconnect(); resize.disconnect(); cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue); window.removeEventListener("resize", queue);
    };
  }, []);

  const Icon = stages[active].icon;
  return (
    <section ref={section} id="process" className={styles.process} aria-labelledby="process-title" data-active-index={active}>
      <div ref={panel} className={styles.dock}>
        <div className={styles.intro}>
          <small>Engineering process</small>
          <h2 id="process-title">How I build</h2>
          <p>Six decisions from my software projects and university labs.</p>
        </div>
        <nav className={styles.dial} aria-label="Engineering stages">
          <svg viewBox="0 0 200 200" aria-hidden="true" className={styles.rings} fill="none">
            <circle cx="100" cy="100" r="53" className={styles.innerRing} />
            <circle cx="100" cy="100" r="64" className={styles.ticks} pathLength="120" strokeDasharray=".5 3.5" />
            <circle cx="100" cy="100" r="80" className={styles.track} />
            <circle cx="100" cy="100" r="80" pathLength="100" strokeDasharray="100" strokeDashoffset={active === 5 ? 0 : 100 - active * 100 / 6} transform="rotate(-90 100 100)" className={styles.arc} />
          </svg>
          <div className={styles.readout} role="progressbar" aria-label="Engineering process"
            aria-valuemin={1} aria-valuemax={6} aria-valuenow={active + 1} aria-valuetext={`Stage ${active + 1} of 6: ${stages[active].title}`}>
            <Icon strokeWidth={1.35} aria-hidden="true" /><span>{number(active)} <em>/ 06</em></span>
          </div>
          {stages.map((stage, i) => <a key={stage.id} className={styles.node}
            href={`#process-${stage.id}`} aria-label={`Stage ${i + 1}: ${stage.title}`} aria-current={active === i ? "step" : undefined}
            data-reached={i <= active} title={stage.title}
            style={{ left: navPositions[i][0] + "%", top: navPositions[i][1] + "%" }}>
            <span aria-hidden="true" />
          </a>)}
        </nav>
      </div>
      <ol ref={list} className={styles.steps}>
        {stages.map((stage, i) => <li key={stage.id} id={`process-${stage.id}`} tabIndex={-1} className={styles.step} data-active={active === i}>
          <div>
            <span aria-hidden="true" className={styles.number}>{number(i)}</span>
            <h3>{stage.title}</h3>
            <p>{stage.text}</p>
            <a href={`/projects/${stage.slug}`}>{stage.project}<ArrowUpRight size={15} aria-hidden="true" /></a>
          </div>
        </li>)}
      </ol>
    </section>
  );
}
