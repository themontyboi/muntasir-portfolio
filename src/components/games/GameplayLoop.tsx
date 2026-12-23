"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import styles from "./GameplayLoop.module.css";

type Props = { src: string; poster: string; alt: string; sizes: string };

export function GameplayLoop({ src, poster, alt, sizes }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || !("IntersectionObserver" in window)) return;
    const root = document.documentElement;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let eligible = false;
    const conceal = () => video.removeAttribute("data-playing");
    const reveal = () => { if (eligible) video.dataset.playing = ""; };
    const sync = () => {
      const allowed = visible && !document.hidden && !motion.matches && !root.hasAttribute("data-motion-paused") && !document.querySelector("dialog[open]");
      if (eligible === allowed) return;
      eligible = allowed;
      video.autoplay = allowed;
      if (!allowed) {
        video.pause();
        conceal();
        return;
      }
      // Keep the source out of server markup: preload="none" alone does not gate autoplay.
      if (!video.hasAttribute("src")) video.src = src;
      void video.play().catch(() => { if (video.paused) conceal(); });
    };
    const viewport = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.1;
      sync();
    }, { threshold: [0, 0.1] });
    const policy = new MutationObserver(sync);
    viewport.observe(video);
    policy.observe(root, { attributes: true, attributeFilter: ["data-motion-paused"] });
    policy.observe(document.body, { subtree: true, attributes: true, attributeFilter: ["open"] });
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);
    video.addEventListener("playing", reveal);
    video.addEventListener("error", conceal);
    return () => {
      eligible = false;
      viewport.disconnect();
      policy.disconnect();
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", sync);
      video.removeEventListener("playing", reveal);
      video.removeEventListener("error", conceal);
      video.pause();
      conceal();
    };
  }, [src]);

  return <span className={styles.frame}>
    <Image src={poster} alt={alt} fill sizes={sizes} />
    <video ref={ref} muted loop playsInline preload="none" disablePictureInPicture aria-hidden="true" />
  </span>;
}
