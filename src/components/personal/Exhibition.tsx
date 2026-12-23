"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Play,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { GameplayLoop } from "@/components/games/GameplayLoop";

export function ScrollEffects() {
  const progress = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(
      ".personal [data-lift], .personal #about, .personal #contact",
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const item of entries)
          if (item.isIntersecting) {
            item.target.classList.add("present");
            observer.unobserve(item.target);
          }
      },
      { threshold: 0.06 },
    );
    elements.forEach((el) => observer.observe(el));
    const hero = document.getElementById("top")!;
    function move() {
      hero.style.setProperty(
        "--travel",
        String(Math.min(1, Math.max(0, scrollY / innerHeight))),
      );
      if (progress.current)
        progress.current.style.transform =
          "scaleX(" +
          scrollY /
            Math.max(1, document.documentElement.scrollHeight - innerHeight) +
          ")";
    }
    move();
    window.addEventListener("scroll", move, { passive: true });
    window.addEventListener("resize", move);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", move);
      window.removeEventListener("resize", move);
    };
  }, []);
  return <div className="read-line" ref={progress} aria-hidden />;
}

export function Film({
  src,
  title,
  label = "Play film",
}: {
  src: string;
  title: string;
  label?: string;
}) {
  const modal = useRef<HTMLDialogElement>(null);
  const [playing, setPlaying] = useState(false);
  return (
    <>
      <button
        type="button"
        className="film-button"
        aria-haspopup="dialog"
        aria-label={label + ": " + title}
        onClick={() => {
          setPlaying(true);
          modal.current?.showModal();
        }}
      >
        <span>
          <Play size={16} fill="currentColor" />
        </span>
        {label}
      </button>
      <dialog
        ref={modal}
        className="screening"
        aria-label={title}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
        onClose={() => setPlaying(false)}
      >
        <div>
          <header>
            {title}
            <button
              type="button"
              aria-label="Close video"
              onClick={() => modal.current?.close()}
            >
              <X />
            </button>
          </header>
          {playing && (
            <video src={src} controls playsInline autoPlay aria-label={title} />
          )}
        </div>
      </dialog>
    </>
  );
}

const chapters = [
  [
    "portfolio",
    "On the wrist.",
    "My first constraint was a round screen. I built a wearable portfolio around two actions: sharing a contact card and showing my work.",
  ],
  [
    "signal",
    "Meet Signal.",
    "A character I animated in Blender and tested in Unity now lives on my watch. Taps, holds and swipes trigger gestures and outfit changes.",
  ],
  [
    "faces",
    "At a glance.",
    "Three watch faces explore how much personality fits around the one detail that has to be instantly readable: the time.",
  ],
];

export function Wrist() {
  const journey = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);
  const [clip, title, description] = chapters[step];
  useEffect(() => {
    const el = journey.current!;
    const station = el.firstElementChild as HTMLElement;
    function sync() {
      const range = el.offsetHeight - station.offsetHeight;
      if (range > 1) {
        const amount = -el.getBoundingClientRect().top / range;
        setStep(Math.round(Math.min(1, Math.max(0, amount)) * 2));
      }
    }
    const resize = new ResizeObserver(sync);
    resize.observe(el);
    window.addEventListener("scroll", sync, { passive: true });
    return () => {
      resize.disconnect();
      window.removeEventListener("scroll", sync);
    };
  }, []);
  function choose(i: number) {
    const el = journey.current!;
    const station = el.firstElementChild as HTMLElement;
    const range = el.offsetHeight - station.offsetHeight;
    if (range <= 1) {
      setStep(i);
      return;
    }
    window.scrollTo({
      top: el.getBoundingClientRect().top + scrollY + (range * i) / 2,
      behavior: document.documentElement.hasAttribute("data-motion-paused")
        ? "instant"
        : "smooth",
    });
  }
  return (
    <section
      ref={journey}
      className="journey"
      id="wrist"
      aria-label="On the wrist"
    >
      <div className="station spread">
        <div className="dial" key={clip}>
          <GameplayLoop
            src={"/personal/" + clip + ".mp4"}
            poster={"/personal/" + clip + "-still.jpg"}
            alt={title + " Galaxy Watch5 demonstration"}
            sizes="(max-width:760px) 80vw, 42vw"
          />
        </div>
        <div className="watch-copy">
          <small>Wear OS &nbsp; / &nbsp; Galaxy Watch5</small>
          <div key={step} className="chapter">
            <h2>{title}</h2>
            <p>{description}</p>
          </div>
          <div className="choices">
            <Film
              src="/personal/watch.mp4"
              title="On the Wrist"
              label="Watch film"
            />
            <Link href="/projects/on-the-wrist" className="jump">
              Case study <ArrowUpRight size={18} />
            </Link>
          </div>
          <div className="ticks">
            {chapters.map(([id, name], i) => (
              <button
                type="button"
                key={id}
                onClick={() => choose(i)}
                aria-pressed={step === i}
                aria-label={name}
              >
                0{i + 1}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const features = [
  [
    "desk-ai-tutor",
    "Desk AI Tutor",
    "Local AI",
    "/personal/desk.jpg",
    "I built a tutor that keeps documents and conversations on the learner’s computer. The hard part was tying each explanation back to the right passage.",
    "/personal/study.mp4",
  ],
  [
    "fuze-designer",
    "Fuze Frenzy Level Designer",
    "Developer tools",
    "/personal/designer.png",
    "I built a 3D editor to spot unsafe landings, obstacle collisions and missed handoffs before testing each course in Roblox Studio.",
    "",
  ],
  [
    "tracepoint",
    "Tracepoint",
    "Security tooling",
    "/studio-v2/tracepoint/screen.webp",
    "I connected a timeline of suspicious activity to the original log entries so an analyst can check the evidence behind a finding.",
    "/studio-v2/tracepoint/workflow.mp4",
  ],
  [
    "study-trail",
    "Study Trail",
    "Web & Android",
    "/personal/trail.png",
    "I reworked an offline learning app so lessons open faster and progress survives a restart. The initial web download fell from 2.40 MB to 403 KB in controlled Chrome trials.",
    "/personal/trail.mp4",
  ],
];

export function Selected({ children }: { children: React.ReactNode }) {
  const [active, pick] = useState(0);
  const [slug, title, , photo, description, film] = features[active];
  return (
    <section
      className="selected"
      id="projects"
      aria-labelledby="selected-title"
    >
      <div className="spread">
        <div className="work-heading" data-lift>
          <h2 id="selected-title">
            Selected <em>work.</em>
          </h2>
          <Link href="/work" className="jump">
            Work index <ArrowUpRight size={19} />
          </Link>
        </div>
        <div className="feature-menu">
          {features.map(([id, name, group], i) => (
            <button
              type="button"
              key={id}
              aria-label={name}
              aria-pressed={active === i}
              onClick={() => pick(i)}
            >
              0{i + 1} &nbsp; {group}
            </button>
          ))}
        </div>
        <article className="showcase" data-lift>
          <Link
            href={"/projects/" + slug}
            prefetch={false}
            className="laptop"
            aria-label={"Open " + title}
          >
            <span>
              <Image
                key={photo}
                src={photo}
                alt={title + " application interface"}
                fill
                sizes="(max-width:800px) 90vw, 54vw"
              />
            </span>
          </Link>
          <div className="case-copy" aria-live="polite">
            <h3>{title}</h3>
            <p>{description}</p>
            <div className="choices">
              <Link className="jump" href={"/projects/" + slug}>
                Read case study <ArrowUpRight size={18} />
              </Link>
              {film && <Film src={film} title={title} label="Demo" />}
            </div>
          </div>
        </article>
        {children}
      </div>
    </section>
  );
}

const films = [
  [
    "tide",
    "Tidemark",
    "tidemark",
    "Unity / Cooperative adventure",
    "Two lighthouse keepers share one crossing. Players trade roles to open routes, guide a boat and bring the last ferry home.",
    "/personal/tide.mp4",
  ],
  [
    "fuze",
    "Fuze Frenzy",
    "fuze-frenzy",
    "Roblox / Cooperative platformer",
    "Separate lanes, one ticking core. Timing each throw matters as much as landing the next jump.",
    "/personal/fuze.mp4",
  ],
  [
    "mama",
    "Survive Mamagaga",
    "survive-mamagaga",
    "Unity / Combat systems",
    "Four character laboratories isolate movement, damage and support abilities before the next shared boss encounter.",
    "/personal/labs.mp4",
  ],
  [
    "abyss",
    "Abyss Bond",
    "abyss-bond",
    "Unity / Third-person prototype",
    "A test arena for camera movement, close combat and companion behaviour.",
    "/projects/abyss-bond/gameplay.mp4",
  ],
];

export function Cinema() {
  const [slide, setSlide] = useState(0);
  const [id, title, slug, category, description, src] = films[slide];
  const change = (delta: number) =>
    setSlide((i) => (i + delta + films.length) % films.length);
  return (
    <section id="games" className="cinema" aria-label="Game development">
      <div className="screen" data-film={id} key={id}>
        <GameplayLoop
          src={
            id === "abyss"
              ? "/projects/abyss-bond/gameplay-loop.mp4"
              : "/personal/" + id + "-loop.mp4"
          }
          poster={
            id === "abyss"
              ? "/projects/abyss-bond/gameplay-poster.webp"
              : "/personal/" + id + "-still.jpg"
          }
          alt={title + " gameplay"}
          sizes="100vw"
        />
      </div>
      <div className="spread">
        <div className="reel-head">
          <Link className="jump" href="/games">
            Game development <ArrowUpRight size={18} />
          </Link>
          <div className="reel-nav">
            <button
              type="button"
              aria-label="Previous game"
              onClick={() => change(-1)}
            >
              <ArrowLeft size={20} />
            </button>
            <span>
              0{slide + 1} / 0{films.length}
            </span>
            <button
              type="button"
              aria-label="Next game"
              onClick={() => change(1)}
            >
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
        <div className="reel-caption">
          <div aria-live="polite" key={id} className="film-title">
            <small>{category}</small>
            <h2>{title}</h2>
            <p>{description}</p>
          </div>
          <div className="choices">
            <Film
              src={src}
              title={title}
              label={id === "mama" ? "Character labs" : "Gameplay"}
            />
            <Link href={"/projects/" + slug} className="jump">
              Project notes <ArrowDownRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
