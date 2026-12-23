import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Row } from "@/lib/work";
import styles from "./WorkIndex.module.css";

type Exhibit = Row & { alt?: string };

export function WorkList({ rows, compact = false, offset = 0 }: {
  rows: Exhibit[];
  compact?: boolean;
  offset?: number;
}) {
  return (
    <ul className={compact ? styles.contactSheet : styles.gallery}>
      {rows.map((project, i) => (
        <li key={project.href}>
          <Link href={project.href} prefetch={false} className={styles.exhibit}>
            {project.image && (
              <div className={styles.picture}>
                <Image src={project.image} alt={project.alt ?? ""} fill
                  sizes={compact
                    ? "(min-width: 1280px) 295px, (min-width: 1000px) 24vw, (min-width: 680px) 32vw, (min-width: 480px) 48vw, 96vw"
                    : i < 2
                      ? "(min-width: 1280px) 600px, (min-width: 680px) 48vw, 96vw"
                      : "(min-width: 1280px) 395px, (min-width: 1000px) 32vw, (min-width: 680px) 48vw, 96vw"} />
              </div>
            )}
            <div className={styles.caption}>
              <span className={styles.ordinal} aria-hidden="true">{String(i + 1 + offset).padStart(2, "0")}</span>
              <div>
                <span className={styles.category}>{project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                {project.stack && <small>{project.stack}</small>}
              </div>
              <ArrowUpRight size={18} aria-hidden="true" />
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
