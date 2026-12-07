"use client";

import Image from "next/image";
import { GameplayLoop } from "@/components/games/GameplayLoop";
import { Play, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import styles from "./WorkflowPlayer.module.css";

type Props = { title: string; poster: string; src: string; kind?: "workflow" | "gameplay"; preview?: { src: string; alt: string } };

export function WorkflowPlayer({ title, poster, src, kind = "workflow", preview }: Props) {
  const [state, setState] = useState<"poster" | "loading" | "ready" | "failed">("poster");
  const videoRef = useRef<HTMLVideoElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const restoreFocus = useRef(false);
  const active = state !== "poster";
  const label = `${title} ${kind} recording`;

  useEffect(() => {
    const video = videoRef.current;
    if (!active || !video) {
      if (restoreFocus.current) triggerRef.current?.focus({ preventScroll: true });
      restoreFocus.current = false;
      return;
    }

    const pause = () => video.pause();
    const visibility = () => { if (document.hidden) pause(); };
    const cover = () => {
      const modal = document.querySelector("dialog:modal, [role='dialog'][aria-modal='true']:not([hidden])");
      if (modal && !modal.contains(video)) pause();
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting && !document.fullscreenElement) pause();
    });
    observer.observe(video);
    document.addEventListener("visibilitychange", visibility);
    document.addEventListener("focusin", cover);
    window.addEventListener("pagehide", pause);
    video.focus({ preventScroll: true });
    if (!document.hidden) {
      void video.play().catch(() => {
        // A visibility pause or browser policy can interrupt play; native controls remain available.
        if (video.isConnected && !video.error) setState("ready");
      });
    }
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", visibility);
      document.removeEventListener("focusin", cover);
      window.removeEventListener("pagehide", pause);
      pause();
    };
  }, [active, src]);

  return (
    <div className={styles.player} data-kind={kind}>
      {active ? (
        <>
          <video ref={videoRef} aria-label={label} src={src} poster={poster} controls
            playsInline preload="none" muted={kind === "gameplay"} tabIndex={0}
            onPlaying={() => setState("ready")} onWaiting={() => setState("loading")}
            onPause={() => setState(s => s === "failed" ? s : "ready")} onError={() => setState("failed")} />
          <button type="button" className={styles.close} title="Close recording" aria-label={`Close ${label}`}
            onClick={() => { videoRef.current?.pause(); restoreFocus.current = true; setState("poster"); }}>
            <X size={18} aria-hidden />
          </button>
          {state === "loading" && <span className={styles.message} role="status">Loading recording...</span>}
          {state === "failed" && <span className={styles.message} role="status">Playback unavailable. <a href={src}>Open recording</a></span>}
        </>
      ) : (
        <button ref={triggerRef} type="button" className={styles.poster} aria-label={`Play ${label}`}
          onClick={() => setState("loading")}>
          {preview
            ? <GameplayLoop {...preview} poster={poster} sizes="(min-width: 1100px) 44rem, 100vw" />
            : <Image src={poster} alt="" fill sizes="(min-width: 1100px) 64rem, 100vw" className="object-contain" />}
          <span className={styles.badge}><Play size={16} aria-hidden /> {preview ? "Full recording" : `Play ${kind}`}</span>
        </button>
      )}
    </div>
  );
}
