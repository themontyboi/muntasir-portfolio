import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { WorkflowPlayer } from "@/components/showcase/WorkflowPlayer";
import { exhibitGames } from "@/data/game-projects";
import styles from "./games.module.css";

const description =
  "Gameplay captures and development notes from four personal Unity and Roblox prototypes.";
export const metadata: Metadata = {
  title: "Games & Interactive Experiences | Muntasir Hasan",
  description,
  alternates: { canonical: "/games" },
  openGraph: {
    title: "Games & Interactive Experiences",
    description,
    url: "/games",
    images: ["/projects/fuze-frenzy/harbour-dispatch.jpg"],
  },
};

export default function GamesPage() {
  return (
    <main id="main-content" className={styles.collection}>
      <header>
        <p className={styles.label}>03 / Unity &amp; Roblox</p>
        <h1>
          Game <em>room.</em>
        </h1>
        <nav aria-label="Games in this collection" className={styles.index}>
          {exhibitGames.map((game, i) => (
            <a key={game.slug} href={`#${game.slug}`}>
              <Image
                src={game.recording.poster}
                alt=""
                width={320}
                height={180}
                sizes="(max-width: 620px) 44vw, 96px"
              />
              <span>
                <small>0{i + 1}</small>
                {game.title}
              </span>
              <ArrowDown size={17} aria-hidden />
            </a>
          ))}
        </nav>
      </header>
      {exhibitGames.map((game, i) => (
        <section
          key={game.slug}
          id={game.slug}
          aria-labelledby={`title-${game.slug}`}
          className={styles.entry}
        >
          <div className={styles.intro}>
            <p className={styles.label}>
              0{i + 1} / {game.category}
            </p>
            <h2 id={`title-${game.slug}`} className="display-heading">
              {game.title}
            </h2>
            <p>{game.description}</p>
          </div>
          <div className={styles.media}>
            <figure>
              <WorkflowPlayer
                kind="gameplay"
                title={game.title}
                poster={game.recording.poster}
                src={game.recording.src}
                preview={game.preview}
              />
              <figcaption>{game.recording.caption}</figcaption>
            </figure>
            {game.detailsGallery && (
              <details className={styles.captures}>
                <summary>
                  Gameplay captures ({game.detailsGallery.length})
                </summary>
                <ProjectGallery
                  images={game.detailsGallery}
                  projectTitle={game.title}
                  heading={null}
                />
              </details>
            )}
          </div>
          <div className={styles.story}>
            <p className={styles.tech}>{game.technologies.join(" / ")}</p>
            <details>
              <summary>Development notes</summary>
              <p>{game.longDescription}</p>
              {game.developmentNote && <p>{game.developmentNote}</p>}
            </details>
            <Link
              href={`/projects/${game.slug}`}
              className={styles.link}
              aria-label={`View ${game.title} project`}
            >
              View project <ArrowUpRight size={16} aria-hidden />
            </Link>
          </div>
        </section>
      ))}
    </main>
  );
}
