"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Images } from "lucide-react";
import { useState } from "react";
import { appMedia, type ShowcaseApp } from "@/data/app-showcase";

export function AppCard({ app, lead = false, query = "" }: { app: ShowcaseApp; lead?: boolean; query?: string }) {
  const [preview, setPreview] = useState(false);
  const media = appMedia(app.slug);
  const sizes = lead ? "(min-width: 1200px) 740px, (min-width: 768px) 65vw, 100vw" : "(min-width: 1280px) 295px, (min-width: 1000px) 24vw, (min-width: 640px) 50vw, 100vw";
  return (
    <article className={`app-card relative${lead ? " app-card--lead" : ""}`}
      onPointerEnter={(event) => { if (event.pointerType === "mouse") setPreview(true); }}
      onPointerLeave={(event) => { if (event.pointerType === "mouse") setPreview(false); }}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setPreview(false); }}
      onKeyDown={(event) => { if (event.key === "Escape") setPreview(false); }}>
      <Link href={`/apps/${app.slug}${query}`} prefetch={false} className="app-card-link"
        onFocus={(event) => { if (event.currentTarget.matches(":focus-visible")) setPreview(true); }}>
        <div className="app-card-image">
          <Image
            src={media.desktop}
            alt={preview ? "" : `${app.title} desktop workspace`}
            fill
            sizes={sizes}
            className="object-cover object-top"
          />
          {preview && <Image src={media.detail} alt={`${app.title} workflow detail`} fill sizes={sizes}
            className="object-cover object-top motion-safe:transition-opacity motion-safe:duration-200 motion-safe:starting:opacity-0" />}
          {preview && <span className="absolute bottom-2 left-2 rounded-sm bg-black/85 px-2 py-1 text-xs font-medium text-white">
            Workflow detail
          </span>}
        </div>
        <div className="app-card-body">
          <p className="section-label text-xs font-semibold uppercase">{app.category}</p>
          <h3 className="display-heading mt-2 text-xl font-semibold sm:text-2xl">{app.title}</h3>
          <p className="app-brief hidden">{app.description}</p>
          <ArrowUpRight aria-hidden="true" className="app-card-arrow" size={18} />
        </div>
      </Link>
      <button type="button" aria-pressed={preview} aria-label={`Workflow preview for ${app.title}`}
        title="Toggle workflow preview" onClick={() => setPreview(!preview)}
        className="absolute top-2 right-2 grid size-11 cursor-pointer place-items-center rounded-sm border border-white/40 bg-black/85 text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]">
        <Images size={18} aria-hidden="true" />
      </button>
    </article>
  );
}
