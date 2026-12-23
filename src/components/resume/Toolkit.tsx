import { skills } from "@/data/portfolio";
import styles from "./Toolkit.module.css";

export function Toolkit() {
  return (
    <dl className={styles.tools}>
      {Object.entries(skills).map(([area, items]) => (
        <div key={area}>
          <dt>{area}</dt>
          <dd>{items.join(" · ")}</dd>
        </div>
      ))}
    </dl>
  );
}
