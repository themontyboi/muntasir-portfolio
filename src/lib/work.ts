import "server-only";
import { studioV2 } from "@/data/studio-v2";
import { personalWork } from "@/data/personal-work";
import { gameProjects } from "@/data/game-projects";
import { universityCases } from "@/data/university";
import { showcaseApps, appMedia } from "@/data/app-showcase";
import { getPortfolioProjects } from "./project-gallery";
import type { ProjectEvidenceImage } from "@/types/portfolio";

export type Group = "Software" | "Studio" | "Games" | "University" | "Library";
export interface Work {
  slug: string;
  title: string;
  category: string;
  description: string;
  status: string;
  group: Group;
  image: string;
  technologies: string[];
  gallery: ProjectEvidenceImage[];
  details: string[];
  limitations: string;
  contribution?: string;
  github?: string;
  live?: string;
  video?: string;
}
export type Row = Pick<
  Work,
  "title" | "status" | "category" | "image" | "description"
> & { href: string; stack?: string };
export function works(): Work[] {
  const legacy: Work[] = getPortfolioProjects().map((p) => ({
    slug: p.slug,
    title: p.title,
    category: p.category,
    description: p.description,
    status: p.status,
    group: gameProjects.some(game => game.slug === p.slug)
      ? "Games"
      : /academic/i.test(p.category)
        ? "University"
        : "Software",
    image:
      gameProjects.find((g) => g.slug === p.slug)?.recording?.poster ??
      p.image ??
      "",
    technologies: p.technologies,
    gallery: p.detailsGallery ?? p.evidenceImages ?? [],
    details: [
      p.longDescription,
      ...(p.features ?? []),
      ...(p.implementationHighlights ?? []),
      p.engineeringFocus,
      p.developmentNote,
    ].filter((x): x is string => !!x),
    limitations: [p.limitationsNote, p.ethicsNote].filter(Boolean).join(" "),
    contribution: p.contributionNote,
    github: p.githubUrl ?? undefined,
    live: p.liveUrl ?? undefined,
    video: p.recording?.src,
  }));
  return [
    ...legacy,
    ...personalWork,
    ...studioV2.map((p) => ({ ...p, group: "Studio" as const })),
    ...universityCases.map((p) => ({
      ...p,
      contribution: p.details[0],
      details: p.details.slice(1),
      group: "University" as const,
    })),
  ];
}
export const workRow = (p: Work): Row => ({
  title: p.title,
  category: p.category,
  image: p.image,
  status: p.status,
  description: p.description,
  stack: p.technologies.slice(0, 3).join(" · "),
  href: "/projects/" + p.slug,
});
export const libraryRows = (): Row[] =>
  showcaseApps.map((p) => ({
    title: p.title,
    category: p.category,
    image: appMedia(p.slug).desktop,
    status: "Application prototype",
    description: p.description,
    href: "/apps/" + p.slug,
  }));
