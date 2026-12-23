"use client";

import { Grid2X2, List } from "lucide-react";
import { useState } from "react";
import styles from "./WorkIndex.module.css";

export function ViewSwitch() {
  const [list, setList] = useState(false);
  return (
    <div role="group" aria-label="Project layout" className={styles.views}>
      <button
        type="button"
        title="Grid view"
        aria-label="Grid view"
        aria-pressed={!list}
        onClick={() => setList(false)}
      >
        <Grid2X2 size={18} aria-hidden />
      </button>
      <button
        type="button"
        title="List view"
        aria-label="List view"
        data-list
        aria-pressed={list}
        onClick={() => setList(true)}
      >
        <List size={20} aria-hidden />
      </button>
    </div>
  );
}
