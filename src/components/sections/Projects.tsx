"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ExternalLink,
  GitBranch,
  Images,
  Info,
  ArrowRight,
  X,
} from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import type { Project, ProjectEvidenceImage } from "@/types/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";
import { ProjectGallery } from "@/components/projects/ProjectGallery";

type ProjectPreviewProps = {
  project: Project;
};

function ProjectPreview({ project }: ProjectPreviewProps) {
  const [failed, setFailed] = useState(false);
  const isAnimatedPreview = project.image?.endsWith(".gif") ?? false;

  if (!project.image || failed) {
    return (
      <div className="project-preview-fallback">
        <span>
          <small>{project.category}</small>
          <strong>{project.title}</strong>
          Preview coming soon
        </span>
      </div>
    );
  }

  return (
    <div className="project-preview-image">
      <Image
        src={project.image}
        alt={project.previewAlt ?? `${project.title} preview`}
        fill
        unoptimized={isAnimatedPreview}
        sizes={project.flagship ? "(min-width: 1280px) 48rem, (min-width: 768px) 75vw, 100vw" : "(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"}
        className={project.detailsGallery?.length ? "object-contain" : "object-cover"}
        onError={() => setFailed(true)}
      />
    </div>
  );
}

export function Projects({ projects }: { projects: Project[] }) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedEvidence, setSelectedEvidence] = useState<ProjectEvidenceImage | null>(null);
  const detailsTitleId = useId();
  const evidenceTitleId = useId();
  const detailsRef = useRef<HTMLDivElement | null>(null);
  const evidenceRef = useRef<HTMLDivElement | null>(null);
  const projectTriggerRef = useRef<HTMLButtonElement | null>(null);
  const evidenceTriggerRef = useRef<HTMLButtonElement | null>(null);
  const activeLayerRef = useRef<"details" | "evidence" | null>(null);

  const isModalOpen = Boolean(selectedProject || selectedEvidence);

  useEffect(() => {
    if (!isModalOpen) {
      return;
    }

    const modal = selectedEvidence ? evidenceRef.current : detailsRef.current;
    const trigger = selectedEvidence ? evidenceTriggerRef.current : projectTriggerRef.current;
    const returningToDetails = activeLayerRef.current === "evidence" && !selectedEvidence && Boolean(selectedProject);
    activeLayerRef.current = selectedEvidence ? "evidence" : "details";
    const previousOverflow = document.body.style.overflow;
    const focusableSelector = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
    document.body.style.overflow = "hidden";
    if (returningToDetails && evidenceTriggerRef.current?.isConnected) {
      evidenceTriggerRef.current.focus();
    } else {
      modal?.querySelector<HTMLElement>(focusableSelector)?.focus();
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        if (selectedEvidence) {
          setSelectedEvidence(null);
        } else {
          setSelectedProject(null);
        }
        return;
      }

      if (event.key === "Tab" && modal) {
        const controls = modal.querySelectorAll<HTMLElement>(focusableSelector);
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (!first || !last) {
          return;
        }
        if (event.shiftKey && (document.activeElement === first || !modal.contains(document.activeElement))) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && (document.activeElement === last || !modal.contains(document.activeElement))) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      if (trigger?.isConnected) {
        trigger.focus();
      } else {
        projectTriggerRef.current?.focus();
      }
    };
  }, [isModalOpen, selectedEvidence, selectedProject]);

  function openProjectDetails(project: Project, trigger: HTMLButtonElement) {
    projectTriggerRef.current = trigger;
    setSelectedProject(project);
  }

  function openEvidence(image: ProjectEvidenceImage, trigger: HTMLButtonElement) {
    evidenceTriggerRef.current = trigger;
    setSelectedEvidence(image);
  }

  return (
    <section id="projects" className="section-shell">
      <SectionHeading
        eyebrow="Featured projects"
        title="Selected Projects & Engineering Work"
        description="A collection of personal software projects, experimental AI systems and academic cybersecurity investigations."
      />
      <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-2 xl:grid-cols-3" inert={isModalOpen}>
        {projects
          .filter((project) => project.featured)
          .map((project) => (
            <article
              key={project.slug}
              className="project-card"
              data-gallery={project.detailsGallery?.length ? "true" : "false"}
              data-flagship={project.flagship ? "true" : "false"}
            >
              <div className="project-card-content flex min-h-full flex-col">
                <ProjectPreview project={project} />
                <p className="section-label text-xs font-semibold uppercase tracking-[0.2em]">
                  {project.cardCategoryLabel ?? project.category}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <h3 className="display-heading text-xl font-semibold leading-tight text-[var(--text-primary)]">
                    {project.cardTitleLabel ?? project.title}
                  </h3>
                </div>
                <p className="mt-3 flex-1 text-sm leading-7 text-[var(--text-secondary)]">
                  {project.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.cardTechnologySummary ? (
                    <p className="text-sm font-medium text-[var(--text-secondary)]">
                      {project.cardTechnologySummary}
                    </p>
                  ) : (
                    project.technologies.map((technology) => (
                      <Tag key={technology}>{technology}</Tag>
                    ))
                  )}
                </div>
                <div className="mt-6 flex flex-col gap-3 border-t border-[var(--border-primary)] pt-5">
                  <p className="text-sm text-[var(--text-secondary)]">
                    <span className="text-[var(--text-muted)]">Status:</span>{" "}
                    {project.cardStatusLabel ?? project.status}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.detailsUrl ? (
                      <Link href={project.detailsUrl} className="btn-primary px-4 py-2">
                        Explore Project <ArrowRight size={16} aria-hidden="true" />
                      </Link>
                    ) : null}
                    <button
                      type="button"
                      className="btn-secondary px-4 py-2"
                      onClick={(event) => openProjectDetails(project, event.currentTarget)}
                    >
                      {project.evidenceImages?.length ? (
                        <Images size={16} aria-hidden="true" />
                      ) : (
                        <Info size={16} aria-hidden="true" />
                      )}
                      {project.evidenceLabel ?? "Details"}
                    </button>
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link"
                      >
                        <GitBranch size={16} aria-hidden="true" />
                        GitHub ↗
                      </a>
                    ) : null}
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link"
                      >
                        <ExternalLink size={16} aria-hidden="true" />
                        Live demo
                      </a>
                    ) : null}
                    {!project.githubUrl &&
                    !project.liveUrl &&
                    project.comingSoon &&
                    !project.evidenceImages?.length ? (
                      <span className="inline-flex min-h-10 items-center rounded-md border border-[var(--border-primary)] px-4 py-2 text-sm text-[var(--text-muted)]">
                        Case study coming soon
                      </span>
                    ) : null}
                  </div>
                </div>
              </div>
            </article>
          ))}
      </div>

      {selectedProject ? (
        <div
          ref={detailsRef}
          className="fixed inset-0 z-[60] flex items-end justify-center bg-black/80 px-4 py-6 backdrop-blur-sm sm:items-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby={detailsTitleId}
          inert={Boolean(selectedEvidence)}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedProject(null);
            }
          }}
        >
          <div className="gothic-modal max-h-[90vh] w-full max-w-4xl overflow-y-auto p-6 shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="section-label text-xs font-semibold uppercase tracking-[0.22em]">
                  {selectedProject.category}
                </p>
                <h3
                  id={detailsTitleId}
                  className="display-heading mt-3 text-2xl font-semibold text-[var(--text-primary)]"
                >
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                className="icon-control size-10 rounded-full"
                aria-label="Close project details"
                onClick={() => {
                  setSelectedEvidence(null);
                  setSelectedProject(null);
                }}
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            {selectedProject.flagship ? (
              <h4 className="display-heading mt-6 text-lg font-semibold text-[var(--text-primary)]">Overview</h4>
            ) : null}
            <p className="mt-5 text-base leading-8 text-[var(--text-secondary)]">
              {selectedProject.longDescription}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {selectedProject.technologies.map((technology) => (
                <Tag key={technology}>{technology}</Tag>
              ))}
            </div>

            {selectedProject.features?.length ? (
              <div className="mt-6 border-t border-[var(--border-primary)] pt-5">
                <h4 className="display-heading text-lg font-semibold text-[var(--text-primary)]">
                  {selectedProject.flagship ? "Core capabilities" : "Project features"}
                </h4>
                <ul className="mt-4 grid gap-3 text-sm text-[var(--text-secondary)] sm:grid-cols-2">
                  {selectedProject.features.map((feature) => (
                    <li key={feature} className="flex gap-3">
                      <span className="mt-2 size-1.5 shrink-0 rotate-45 bg-[var(--accent-primary)]" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div className="mt-6 grid gap-4 border-t border-[var(--border-primary)] pt-5 text-sm text-[var(--text-secondary)] md:grid-cols-2">
              <p>
                <span className="font-medium text-[var(--text-primary)]">Status:</span>{" "}
                {selectedProject.status}
              </p>
              {selectedProject.contributionNote ? (
                <p>
                  <span className="font-medium text-[var(--text-primary)]">Contribution:</span>{" "}
                  {selectedProject.contributionNote}
                </p>
              ) : null}
              {selectedProject.ethicsNote ? (
                <p>
                  <span className="font-medium text-[var(--text-primary)]">Ethics:</span>{" "}
                  {selectedProject.ethicsNote}
                </p>
              ) : null}
              {selectedProject.limitationsNote ? (
                <p>
                  <span className="font-medium text-[var(--text-primary)]">Limitations:</span>{" "}
                  {selectedProject.limitationsNote}
                </p>
              ) : null}
            </div>

            {selectedProject.implementationHighlights?.length ? (
              <div className="mt-6 border-t border-[var(--border-primary)] pt-5">
                <h4 className="display-heading text-lg font-semibold text-[var(--text-primary)]">
                  Implementation highlights
                </h4>
                <ul className="mt-4 grid gap-3 text-sm text-[var(--text-secondary)] sm:grid-cols-2">
                  {selectedProject.implementationHighlights.map((highlight) => (
                    <li key={highlight} className="flex gap-3">
                      <span className="mt-2 size-1.5 shrink-0 rotate-45 bg-[var(--accent-primary)]" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {selectedProject.detailsGallery?.length ? (
              <div className="mt-6 border-t border-[var(--border-primary)] pt-5">
                <ProjectGallery
                  images={selectedProject.detailsGallery}
                  projectTitle={selectedProject.cardTitleLabel ?? selectedProject.title}
                  tall={selectedProject.flagship}
                  onEnlarge={openEvidence}
                />
              </div>
            ) : null}

            {selectedProject.engineeringFocus ? (
              <div className="mt-6 border-t border-[var(--border-primary)] pt-5">
                <h4 className="display-heading text-lg font-semibold text-[var(--text-primary)]">Engineering focus</h4>
                <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">{selectedProject.engineeringFocus}</p>
              </div>
            ) : null}
            {selectedProject.developmentNote ? (
              <div className="mt-6 border-t border-[var(--border-primary)] pt-5">
                <h4 className="display-heading text-lg font-semibold text-[var(--text-primary)]">Current status / next steps</h4>
                <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">{selectedProject.developmentNote}</p>
              </div>
            ) : null}

            {selectedProject.evidenceImages?.length ? (
              <div className="mt-6 border-t border-[var(--border-primary)] pt-5">
                <h4 className="display-heading text-lg font-semibold text-[var(--text-primary)]">
                  Evidence gallery
                </h4>
                <div className="mt-4 grid gap-4 md:grid-cols-3">
                  {selectedProject.evidenceImages.map((image) => (
                    <button
                      key={image.src}
                      type="button"
                      className="group text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
                      onClick={(event) => openEvidence(image, event.currentTarget)}
                    >
                      <span className="relative block aspect-video overflow-hidden border border-[var(--border-primary)] bg-[var(--surface-primary)] transition group-hover:border-[var(--border-hover)]">
                        <Image
                          src={image.src}
                          alt={image.alt}
                          fill
                          sizes="(min-width: 768px) 30vw, 100vw"
                          className="object-cover"
                        />
                      </span>
                      <span className="mt-2 block text-xs leading-5 text-[var(--text-secondary)]">
                        {image.caption}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            ) : selectedProject.comingSoon ? (
              <p className="mt-6 border-t border-[var(--border-primary)] pt-5 text-sm text-[var(--text-secondary)]">
                Detailed case study coming soon.
              </p>
            ) : null}
          </div>
        </div>
      ) : null}

      {selectedEvidence ? (
        <div
          ref={evidenceRef}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/90 px-3 py-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby={evidenceTitleId}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedEvidence(null);
            }
          }}
        >
          <div className="gothic-modal w-full max-w-6xl p-4 sm:p-5">
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <p className="section-label text-xs font-semibold uppercase tracking-[0.22em]">
                  Project image
                </p>
                <h3
                  id={evidenceTitleId}
                  className="display-heading mt-2 text-xl font-semibold text-[var(--text-primary)]"
                >
                  {selectedEvidence.caption}
                </h3>
              </div>
              <button
                type="button"
                className="icon-control size-10 rounded-full"
                aria-label="Close evidence image"
                onClick={() => setSelectedEvidence(null)}
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>
            <div className="relative aspect-video max-h-[78vh] w-full overflow-hidden border border-[var(--border-hover)] bg-black">
              <Image
                src={selectedEvidence.src}
                alt={selectedEvidence.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
