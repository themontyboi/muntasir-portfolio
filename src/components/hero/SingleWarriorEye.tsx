"use client";

import { useEffect, useRef } from "react";

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export function SingleWarriorEye() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const eyeRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    const eye = eyeRef.current;

    if (!root || !eye) {
      return;
    }

    const pref = matchMedia("(prefers-reduced-motion: reduce)");
    const html = document.documentElement;
    let visible = false;
    let running = false;
    let frame = 0;
    let blinkTimer = 0;
    let lidTimer = 0;
    let idleTimer = 0;
    let x = 0, y = 0, tx = 0, ty = 0;

    const draw = () => {
      x += (tx - x) * 0.12;
      y += (ty - y) * 0.12;
      root.style.setProperty("--look-x", `${x.toFixed(2)}px`);
      root.style.setProperty("--look-y", `${y.toFixed(2)}px`);
      frame = Math.abs(tx - x) + Math.abs(ty - y) > 0.06 ? requestAnimationFrame(draw) : 0;
    };
    const look = (nextX: number, nextY: number) => {
      tx = nextX;
      ty = nextY;
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const scheduleIdle = (delay: number) => {
      clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => {
        const direction = Math.random() < 0.5 ? -1 : 1;
        look(direction * (5 + Math.random() * 5), Math.random() * 4 - 2);
        idleTimer = window.setTimeout(() => {
          look(0, 0);
          scheduleIdle(2200 + Math.random() * 2400);
        }, 650 + Math.random() * 550);
      }, delay);
    };
    const blink = () => {
      eye.classList.add("is-blinking");
      lidTimer = window.setTimeout(() => eye.classList.remove("is-blinking"), 145);
      blinkTimer = window.setTimeout(blink, 3600 + Math.random() * 3400);
    };
    const follow = (e: PointerEvent) => {
      if (!running || (e.type === "pointermove" && e.pointerType === "touch")) return;
      const rect = eye.getBoundingClientRect();
      const style = getComputedStyle(root);
      const limitX = parseFloat(style.getPropertyValue("--look-max-x")) || 14;
      const limitY = parseFloat(style.getPropertyValue("--look-max-y")) || 7;
      look(clamp((e.clientX - rect.left - rect.width / 2) / 18, -limitX, limitX),
        clamp((e.clientY - rect.top - rect.height / 2) / 24, -limitY, limitY));
      scheduleIdle(1900);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(frame);
      frame = 0;
      clearTimeout(idleTimer);
      clearTimeout(blinkTimer);
      clearTimeout(lidTimer);
      eye.classList.remove("is-blinking");
    };
    const sync = () => {
      const allowed = visible && !document.hidden && !pref.matches && !html.hasAttribute("data-motion-paused");
      if (allowed === running) return;
      if (!allowed) { stop(); return; }
      running = true;
      scheduleIdle(1200);
      blinkTimer = window.setTimeout(blink, 2000 + Math.random() * 1100);
    };
    const visibility = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    const motion = new MutationObserver(sync);
    visibility.observe(root);
    motion.observe(html, { attributes: true, attributeFilter: ["data-motion-paused"] });
    document.addEventListener("visibilitychange", sync);
    pref.addEventListener("change", sync);
    window.addEventListener("pointermove", follow, { passive: true });
    root.addEventListener("pointerdown", follow, { passive: true });
    return () => {
      stop();
      visibility.disconnect();
      motion.disconnect();
      document.removeEventListener("visibilitychange", sync);
      pref.removeEventListener("change", sync);
      window.removeEventListener("pointermove", follow);
      root.removeEventListener("pointerdown", follow);
    };
  }, []);

  return (
    <div ref={rootRef} className="reference-eye" aria-hidden="true">
      <div className="outer-orbit" />
      <div ref={eyeRef} className="reference-eye-stage">
        <div className="reference-sclera">
          <div className="iris-track">
            <div className="iris-core">
              <div className="iris-texture" />
              <div className="pupil" />
              <div className="eye-highlight highlight-main" />
              <div className="eye-highlight highlight-small" />
            </div>
          </div>
        </div>
        <div className="upper-lid" />
        <div className="lower-lid" />
        <div className="corner-fade corner-fade-left" />
        <div className="corner-fade corner-fade-right" />
        <div className="blink-lid blink-upper" />
        <div className="blink-lid blink-lower" />
      </div>

      {/* Future transition boundary: this central iris can later expand into a scroll-driven tunnel handoff. */}
    </div>
  );
}
