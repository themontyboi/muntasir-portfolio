"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { useState } from "react";
import { GalleryViewer } from "./GalleryViewer";
import type { ProjectEvidenceImage } from "@/types/portfolio";

type ProjectGalleryProps = {
  images: ProjectEvidenceImage[];
  projectTitle: string;
  heading?: string | null;
  tall?: boolean;
  onEnlarge?: (image: ProjectEvidenceImage, trigger: HTMLButtonElement) => void;
};

export function ProjectGallery({ images, projectTitle, heading = "Screenshot gallery", tall = false, onEnlarge }: ProjectGalleryProps) {
  const [index, setIndex] = useState(0);
  const [enlarged, setEnlarged] = useState<{ image: ProjectEvidenceImage; trigger: HTMLButtonElement } | null>(null);

  if (!images.length) return null;
  const current = images[index];
  function move(direction: number) {
    setIndex((value) => (value + direction + images.length) % images.length);
  }

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label={`${projectTitle} screenshots`}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          move(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        {heading ? <h4 className="display-heading text-lg font-semibold text-[var(--text-primary)]">{heading}</h4> : null}
        <div className="flex gap-2">
          <button type="button" className="icon-control size-10" aria-label={`Show previous ${projectTitle} screenshot`} title="Previous screenshot" onClick={() => move(-1)}>
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <button type="button" className="icon-control size-10" aria-label={`Show next ${projectTitle} screenshot`} title="Next screenshot" onClick={() => move(1)}>
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
      <button
        type="button"
        className={`gallery-main-image relative mt-4 block w-full max-h-[58vh] overflow-hidden border border-[var(--border-primary)] bg-[var(--surface-primary)] ${tall ? "aspect-[4/3]" : "aspect-video"}`}
        aria-label={`Enlarge ${current.title ?? current.alt}`}
        aria-haspopup="dialog"
        onClick={(event) => onEnlarge ? onEnlarge(current, event.currentTarget) : setEnlarged({ image: current, trigger: event.currentTarget })}
      >
        <Image src={current.src} alt={current.alt} fill sizes="(min-width: 1024px) 64rem, 100vw" className="object-contain" />
        <span aria-hidden="true" className="absolute right-2 bottom-2 rounded-sm bg-black/80 p-2 text-white"><Maximize2 size={16} /></span>
      </button>
      <p className="mt-3 text-sm leading-6 text-[var(--text-secondary)]" role="status" aria-live="polite" aria-atomic="true">
        <span className="font-medium text-[var(--text-primary)]">{index + 1} / {images.length}. </span>
        {current.caption}
      </p>
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {images.map((image, position) => (
          <button
            key={image.src}
            type="button"
            className="group text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
            aria-pressed={index === position}
            aria-label={`Show ${image.title ?? `screenshot ${position + 1}`}`}
            onClick={() => setIndex(position)}
          >
            <span className={`relative block aspect-video overflow-hidden border bg-[var(--surface-primary)] transition group-hover:border-[var(--border-hover)] ${index === position ? "border-[var(--border-hover)]" : "border-[var(--border-primary)]"}`}>
              <Image src={image.src} alt="" fill sizes="(min-width: 768px) 12rem, 45vw" className="object-contain" />
            </span>
            <span className="mt-2 block text-xs leading-5 text-[var(--text-secondary)]">{position + 1}. {image.title ?? image.caption}</span>
          </button>
        ))}
      </div>
      {enlarged && <GalleryViewer {...enlarged} projectTitle={projectTitle} dismiss={() => setEnlarged(null)} />}
    </div>
  );
}
