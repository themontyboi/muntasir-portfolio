"use client";
import { useEffect, useRef, type CSSProperties } from "react";

// Deterministic placement gives server markup and the hydrated scene identical frames.
function field() {
  let seed = 1574;
  const sample = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
  const tones = ["#327e59", "#4bb37d", "#73da98", "#9cfabe", "#c7f8cf"];
  return Array.from({ length: 60 }, (_, i) => {
    const near = i % 9 === 0;
    const size = near ? 4 + 2 * sample() : 1.6 + 2 * sample();
    return {
      left: `${sample() * 100}%`, top: `${sample() * 100}%`,
      width: size, height: size * (near ? 1.45 : 0.6 + sample()),
      color: tones[Math.floor(sample() * tones.length)],
      "--dx": `${(sample() - 0.45) * 150}px`,
      "--dy": `${(i % 5 === 0 ? 1 : -1) * (30 + sample() * 170)}px`,
      "--twist": `${Math.round(sample() * 135) + 30}deg`,
      "--intensity": near ? 0.9 : 0.4 + sample() * 0.45,
      animationDelay: `-${sample() * 24}s`,
      animationDuration: `${8 + sample() * 15}s`,
    } as CSSProperties;
  });
}
const embers = field();
export function EmeraldParticles() {
  const layer = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const update = () =>
      layer.current?.toggleAttribute("data-paused", document.hidden);
    update();
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);
  return (
    <div ref={layer} aria-hidden="true" className="exhibit-embers">
      {embers.map((style, i) => <i key={i} style={style} />)}
    </div>
  );
}
