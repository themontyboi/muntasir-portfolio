import Link from "next/link";
import { ArrowDown, ArrowUpRight, Plus } from "lucide-react";
import Image from "next/image";
import { EngineeringProcess } from "@/components/studio/EngineeringProcess";
import { ResumeButton } from "@/components/ui/ResumeButton";
import { StudioLink } from "@/components/ui/StudioLink";
import { Signal } from "./Signal";
import { libraryRows, works } from "@/lib/work";
import { siteConfig } from "@/data/portfolio";

export function Opening() {
  return (
    <section id="top" className="atelier" aria-labelledby="name">
      <div className="spread">
        <div className="identity">
          <p className="location">{siteConfig.studioRole}</p>
          <h1 id="name">
            Muntasir
            <br />
            <em>Hasan.</em>
          </h1>
          <p className="role">
            Melbourne software developer building <em>local AI,</em> wearables and
            interactive worlds.
          </p>
          <div className="choices">
            <a href="#projects" className="solid">
              Selected work <ArrowDown size={19} />
            </a>
            <ResumeButton className="jump">
              View résumé <ArrowUpRight size={18} />
            </ResumeButton>
            <StudioLink className="jump" />
          </div>
        </div>
        <div className="portrait">
          <div className="arch" />
          <span className="sun" aria-hidden>
            ✳
          </span>
          <Signal />
          <a
            className="stamp"
            href="#wrist"
            aria-label="Meet Signal on the Galaxy Watch5"
          >
            <svg viewBox="0 0 120 120" aria-hidden>
              <path
                id="ring"
                fill="none"
                d="M60,60m-45,0a45,45 0 1,1 90,0a45,45 0 1,1 -90,0"
              />
              <text>
                <textPath href="#ring" textLength="281">
                  MEET SIGNAL　✴　MEET SIGNAL　✴　
                </textPath>
              </text>
            </svg>
            <ArrowUpRight size={48} strokeWidth={1.35} />
          </a>
          <span className="figure">Fig. 01 &nbsp;/&nbsp; Signal in Suit</span>
        </div>
      </div>
    </section>
  );
}

export function MoreSoftware() {
  return (
    <div className="other-work" data-lift>
      {[
        ["neoncut", "NEONCUT", "Clip editing", "neon.jpg"],
        [
          "live-sticky-wall",
          "Live Sticky Wall",
          "Audience feedback",
          "wall.png",
        ],
        ["storydesk", "Storydesk", "Storyboard editing", "storydesk.jpg"],
      ].map(([slug, name, type, src]) => (
        <Link key={slug} href={"/projects/" + slug} prefetch={false}>
          <figure>
            <div>
              <Image
                src={"/personal/" + src}
                alt=""
                fill
                sizes="(max-width: 760px) 28vw, 30vw"
              />
            </div>
            <figcaption>
              <div>
                {name}
                <span>{type}</span>
              </div>
              <ArrowUpRight size={20} />
            </figcaption>
          </figure>
        </Link>
      ))}
    </div>
  );
}

export function ProcessNotes() {
  return (
    <details className="practice-notes">
      <summary>
        My engineering process <Plus size={26} />
      </summary>
      <EngineeringProcess />
    </details>
  );
}

export function ProjectIndex() {
  const archive = works();
  const software = archive.filter((p) => p.group === "Software");
  const security = archive.filter((p) => p.group === "University");
  const rows = [
    [
      "studio",
      "Software & tools",
      "Desktop, mobile and web",
      "/work?collection=Software",
      software.length,
    ],
    [
      "featured-apps",
      "Field & security tools",
      "Inspections, incident review and monitoring",
      "/work?collection=Studio",
      archive.filter((p) => p.group === "Studio").length,
    ],
    [
      "university",
      "Cybersecurity & research",
      "Forensics, networking and university investigations",
      "/cybersecurity",
      security.length,
    ],
    [
      "library",
      "Application library",
      "Booking systems, creative tools and browser games",
      "/apps",
      libraryRows().length,
    ],
  ] as const;
  return (
    <section className="index-spread" aria-labelledby="archive">
      <div className="spread">
        <h2 id="archive" data-lift>
          Explore the <em>archive.</em>
        </h2>
        <div>
          {rows.map(([id, title, note, href, count]) => (
            <Link key={id} href={href} id={id} prefetch={false} data-lift>
              <span>
                {title}
                <small>{note}</small>
              </span>
              <span>
                {String(count).padStart(2, "0")} <ArrowUpRight />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
