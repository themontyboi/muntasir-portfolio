"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Actor } from "./actor";

export function Signal() {
  const button = useRef<HTMLButtonElement>(null);
  const actor = useRef<Actor | null>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const host = button.current!;
    const policy = matchMedia("(prefers-reduced-motion: reduce)");
    const root = document.documentElement;
    let mounted = true,
      loading = false,
      visible = false;
    const sync = () => {
      const allowed =
        visible &&
        !document.hidden &&
        !policy.matches &&
        !root.hasAttribute("data-motion-paused") &&
        !document.querySelector("dialog[open]");
      if (actor.current) actor.current.animate(allowed);
      else if (allowed && !loading) {
        loading = true;
        import("./actor")
          .then(async ({ createActor }) => {
            const instance = await createActor(host);
            if (!mounted) {
              instance.dispose();
              return;
            }
            actor.current = instance;
            setReady(true);
            sync();
          })
          .catch(() => {
            /* The portrait is also the non-WebGL version. */
          });
      }
    };
    const view = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    const pref = new MutationObserver(sync);
    view.observe(host);
    pref.observe(root, {
      attributes: true,
      attributeFilter: ["data-motion-paused"],
    });
    pref.observe(document.body, {
      subtree: true,
      attributes: true,
      attributeFilter: ["open"],
    });
    document.addEventListener("visibilitychange", sync);
    policy.addEventListener("change", sync);
    return () => {
      mounted = false;
      view.disconnect();
      pref.disconnect();
      document.removeEventListener("visibilitychange", sync);
      policy.removeEventListener("change", sync);
      actor.current?.dispose();
      actor.current = null;
    };
  }, []);
  return (
    <button
      className="actor"
      type="button"
      ref={button}
      disabled={!ready}
      data-ready={ready}
      aria-label="Signal in a suit. Play the next gesture"
      title="Play next gesture"
      onClick={() => actor.current?.play()}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        actor.current?.turn((e.clientX - r.left) / r.width - 0.5);
      }}
      onPointerLeave={() => actor.current?.turn(-0.28)}
    >
      <Image
        src="/personal/signal.png"
        width={600}
        height={1150}
        loading="eager"
        alt="Signal in a suit"
        unoptimized
      />
    </button>
  );
}
