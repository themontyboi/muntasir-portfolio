import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { GameplayLoop } from "@/components/games/GameplayLoop";
import { exhibitGames } from "@/data/game-projects";
import styles from "./GameExhibit.module.css";

export function GameExhibit() {
  return (
    <section id="games" className={styles.exhibit} aria-labelledby="game-exhibit-title">
      <header className={styles.header}>
        <div>
          <p className="studio-kicker">Gameplay studies / 01&ndash;03</p>
          <h2 id="game-exhibit-title">Games &amp; interaction</h2>
        </div>
        <Link href="/games">Game collection <ArrowRight size={17} aria-hidden /></Link>
      </header>
      <div className={styles.reel}>
        {exhibitGames.map((game, index) => (
          <Link key={game.slug} href={`/projects/${game.slug}`} className={styles.scene}
            aria-label={`View ${game.title} project`}>
            <div className={styles.screen}>
              <GameplayLoop src={game.preview.src} poster={game.recording.poster} alt={game.preview.alt}
                sizes={index === 0 ? "(min-width: 900px) 48rem, 92vw" : "(min-width: 900px) 24rem, (min-width: 600px) 45vw, 92vw"} />
            </div>
            <div className={styles.caption}>
              <div>
                <small><span>0{index + 1}</span> {game.technologies[0]} / {game.preview.discipline}</small>
                <h3>{game.title}</h3>
              </div>
              <ArrowUpRight size={22} aria-hidden />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
