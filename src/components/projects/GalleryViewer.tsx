import Image from "next/image";
import { RotateCcw, X, ZoomIn, ZoomOut } from "lucide-react";
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import type { ProjectEvidenceImage } from "@/types/portfolio";
import styles from "./GalleryViewer.module.css";

// Only these public PNGs have a reviewed, pixel-matched vector counterpart.
const vectors = new Set([
  "azure-networking/storage-access-boundary", "azure-networking/vnet-gateway-topology",
  "codeqa/reported-test-results", "codeqa/submission-flow",
  "computer-forensics/disk-evidence-workflow",
  "network-forensics/evidence-correlation", "network-forensics/evidence-handling",
  "network-forensics/protocol-distribution", "streamfast/deployment-monitoring-overview",
  "streamfast/target-health-summary", "trustworthy-systems/control-evidence-matrix",
  "trustworthy-systems/marketplace-trust-boundaries", "web-assessment/defensive-retest-result",
].map((name) => `/projects/university/${name}.png`));

export function GalleryViewer({ image, projectTitle, trigger, dismiss }: {
  image: ProjectEvidenceImage;
  projectTitle: string;
  trigger: HTMLButtonElement;
  dismiss: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; left: number; top: number } | null>(null);
  const anchor = useRef({ x: 0.5, y: 0.5 });
  const [zoom, setZoom] = useState(1);
  const id = useId();
  const vector = vectors.has(image.src);
  const src = vector ? image.src.replace(/\.png$/, ".svg") : image.src;

  useEffect(() => {
    const modal = dialog.current!;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    modal.showModal();
    close.current?.focus();
    return () => {
      modal.close();
      document.body.style.overflow = overflow;
      trigger.focus({ preventScroll: true });
    };
  }, [trigger]);

  function changeZoom(value: number) {
    const v = viewport.current!;
    anchor.current = {
      x: (v.scrollLeft + v.clientWidth / 2) / v.scrollWidth,
      y: (v.scrollTop + v.clientHeight / 2) / v.scrollHeight,
    };
    setZoom(Math.max(1, Math.min(4, value)));
  }

  useLayoutEffect(() => {
    const v = viewport.current!;
    v.scrollLeft = anchor.current.x * v.scrollWidth - v.clientWidth / 2;
    v.scrollTop = anchor.current.y * v.scrollHeight - v.clientHeight / 2;
  }, [zoom]);

  return (
    <dialog ref={dialog} className={styles.viewer} aria-labelledby={id} aria-describedby={id + "-caption"}
      onCancel={(e) => { e.preventDefault(); dismiss(); }}
      onClick={(e) => { if (e.target === e.currentTarget) dismiss(); }}
      onKeyDown={(e) => {
        e.stopPropagation();
        if (e.ctrlKey || e.metaKey || e.altKey) return;
        const v = viewport.current!;
        switch (e.key) {
          case "+": case "=": changeZoom(zoom + 0.5); break;
          case "-": changeZoom(zoom - 0.5); break;
          case "0": changeZoom(1); break;
          case "ArrowLeft": v.scrollLeft -= 64; break;
          case "ArrowRight": v.scrollLeft += 64; break;
          case "ArrowUp": v.scrollTop -= 64; break;
          case "ArrowDown": v.scrollTop += 64; break;
          case "Tab":
            if (e.shiftKey && document.activeElement === close.current) v.focus();
            else if (!e.shiftKey && document.activeElement === v) close.current?.focus();
            else return;
            break;
          default: return;
        }
        e.preventDefault();
      }}>
      <div className={styles.panel}>
        <header className={styles.header}>
          <h3 id={id}>{image.title ?? projectTitle}</h3>
          <button ref={close} type="button" aria-label="Close viewer" title="Close viewer" onClick={dismiss}><X /></button>
        </header>
        <div className={styles.controls} role="group" aria-label="Image zoom">
          <button type="button" aria-label="Zoom out" aria-disabled={zoom === 1} title="Zoom out" onClick={() => changeZoom(zoom - 0.5)}><ZoomOut /></button>
          <output aria-label="Zoom level" aria-live="polite">{zoom * 100}%</output>
          <button type="button" aria-label="Zoom in" aria-disabled={zoom === 4} title="Zoom in" onClick={() => changeZoom(zoom + 0.5)}><ZoomIn /></button>
          <button type="button" aria-label="Reset view" title="Reset view" onClick={() => changeZoom(1)}><RotateCcw /></button>
        </div>
        <div ref={viewport} className={styles.viewport} tabIndex={0} role="region"
          aria-label={vector ? "Diagram viewport" : "Image viewport"} data-zoomed={zoom > 1}
          onPointerDown={(e) => {
            if (zoom === 1 || e.pointerType === "touch" || e.button !== 0) return;
            const v = e.currentTarget;
            drag.current = { x: e.clientX, y: e.clientY, left: v.scrollLeft, top: v.scrollTop };
            v.setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            const start = drag.current;
            if (!start) return;
            e.currentTarget.scrollLeft = start.left + start.x - e.clientX;
            e.currentTarget.scrollTop = start.top + start.y - e.clientY;
          }}
          onLostPointerCapture={() => { drag.current = null; }}>
          <div className={styles.stage} style={{ width: zoom * 100 + "%", height: zoom * 100 + "%" }}>
            <Image src={src} alt={image.alt} fill sizes="100vw" unoptimized={vector} draggable={false} className="object-contain" />
          </div>
        </div>
        <p id={id + "-caption"}>{image.caption}</p>
      </div>
    </dialog>
  );
}
