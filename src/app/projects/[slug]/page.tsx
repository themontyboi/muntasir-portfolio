import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { works } from "@/lib/work";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { WorkflowPlayer } from "@/components/showcase/WorkflowPlayer";
import { ProjectStatus } from "@/components/ui/ProjectStatus";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return works()
    .filter((p) => p.slug !== "desk-ai-tutor")
    .map(({ slug }) => ({ slug }));
}
async function record(params: Props["params"]) {
  const { slug } = await params;
  return works().find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata({ params }: Props) {
  const p = await record(params);
  return {
    title: p.title + " | Muntasir Hasan",
    description: p.description,
    alternates: { canonical: "/projects/" + p.slug },
  };
}
export default async function CasePage({ params }: Props) {
  const p = await record(params),
    back =
      p.group === "Games"
        ? "/games"
        : p.group === "University"
          ? "/cybersecurity"
          : "/work";
  const gallery = p.gallery.length
    ? p.gallery
    : p.image && !p.video
      ? [
          {
            src: p.image,
            alt: p.title + " preview",
            caption: p.title + " · " + p.status,
          },
        ]
      : [];
  return (
    <main id="main-content" className="studio-wrap collection-shell case-file">
      <Link className="studio-action" href={back}>
        <ArrowLeft size={16} />{" "}
        {p.group === "University"
          ? "University case files"
          : p.group === "Games"
            ? "Games"
            : "Work index"}
      </Link>
      <header>
        <p className="studio-kicker">{p.category}</p>
        <h1>{p.title}</h1>
        <p className="band-intro">{p.description}</p>
        <div className="case-meta">
          <ProjectStatus label={p.status} />
          <span>{p.technologies.join(" · ")}</span>
        </div>
      </header>
      {p.video && (
        <section className="my-8">
          <h2 className="collection-subtitle">
            {p.group === "Games" ? "Gameplay recording" : "Workflow recording"}
          </h2>
          <WorkflowPlayer
            kind={p.group === "Games" ? "gameplay" : "workflow"}
            key={p.slug}
            title={p.title}
            poster={p.image}
            src={p.video}
          />
        </section>
      )}
      {p.slug === "survive-mamagaga" && (
        <section className="my-8">
          <h2 className="collection-subtitle">Character laboratories</h2>
          <WorkflowPlayer title="Larry, Joe, Yola and Pike" poster="/personal/mama.jpg" src="/personal/labs.mp4" kind="gameplay" />
        </section>
      )}
      {gallery.length > 0 && (
        <ProjectGallery projectTitle={p.title} images={gallery} heading="Visual evidence" />
      )}
      {p.slug==="fuze-designer" && <Link href="/projects/fuze-frenzy" className="studio-action">See Fuze Frenzy gameplay</Link>}
      {p.slug==="fuze-frenzy" && <Link href="/projects/fuze-designer" className="studio-action">Explore the level editor</Link>}
      <section className="case-body">
        <h2>
          {p.group === "University"
            ? "Findings"
            : p.group === "Studio"
              ? "Workflow & validation"
              : "Engineering notes"}
        </h2>
        <div>
          {p.details
            .filter((d) => d !== p.description)
            .map((d, i) => (
              <p key={i}>{d}</p>
            ))}
        </div>
      </section>
      {p.contribution && (
        <section className="case-body">
          <h2>My contribution</h2>
          <p>{p.contribution}</p>
        </section>
      )}
      {p.limitations && (
        <section className="case-body">
          <h2>Scope & limitations</h2>
          <p>{p.limitations}</p>
        </section>
      )}
      {(p.github || p.live) && (
        <div className="case-meta">
          {p.github && (
            <a href={p.github} target="_blank" rel="noopener noreferrer">
              GitHub ↗
            </a>
          )}
          {p.live && (
            <a href={p.live} target="_blank" rel="noopener noreferrer">
              Project site ↗
            </a>
          )}
        </div>
      )}
    </main>
  );
}
