import type { Metadata } from "next";
import { ProjectStatus } from "@/components/ui/ProjectStatus";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Suspense } from "react";
import { CatalogueBackLink } from "@/components/showcase/CatalogueBackLink";
import { WorkflowPlayer } from "@/components/showcase/WorkflowPlayer";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { appMedia, showcaseApps } from "@/data/app-showcase";

type AppPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return showcaseApps.map(({ slug }) => ({ slug }));
}

async function findApp(params: AppPageProps["params"]) {
  const { slug } = await params;
  const app = showcaseApps.find((item) => item.slug === slug);
  if (!app) notFound();
  return app;
}

export async function generateMetadata({ params }: AppPageProps): Promise<Metadata> {
  const app = await findApp(params);
  const title = `${app.title} | Muntasir Hasan`;
  const url = `/apps/${app.slug}`;
  return {
    title,
    description: app.description,
    alternates: { canonical: url },
    openGraph: { title, description: app.description, url, images: [appMedia(app.slug).desktop] },
  };
}

export default async function AppDetailPage({ params }: AppPageProps) {
  const app = await findApp(params);
  const media = appMedia(app.slug);

  return (
    <main id="main-content" className="case-study">
      <header>
        <Suspense fallback={<Link href="/apps#app-gallery" className="case-back-link"><ArrowLeft size={16} aria-hidden="true" /> Back to catalogue</Link>}>
          <CatalogueBackLink />
        </Suspense>
        <p className="section-label mt-6 text-xs font-semibold uppercase">Original collection / {app.collection} / {app.category}</p>
        <h1 className="display-heading mt-3 text-4xl font-semibold sm:text-5xl">{app.title}</h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-[var(--text-secondary)]">{app.description}</p>
        <ProjectStatus label="Working prototype" />
        <div className="relative mt-7 aspect-[8/5] overflow-hidden border border-[var(--border-primary)] bg-[var(--surface-primary)]">
          <Image src={media.desktop} alt={`${app.title} desktop workspace`} fill sizes="(min-width: 1100px) 64rem, 100vw" className="object-contain" loading="eager" />
        </div>
      </header>
      <section className="case-section">
        <h2>Workflow</h2>
        <figure>
          <WorkflowPlayer key={app.slug} title={app.title} poster={media.detail} src={media.video} />
          <figcaption className="mt-3 text-sm leading-6 text-[var(--text-secondary)]">{app.workflow}</figcaption>
        </figure>
      </section>
      {app.evidence ? <section className="case-section"><h2>Local verification</h2><p>{app.evidence}</p></section> : null}
      <section className="case-section">
        <h2>Screenshots</h2>
        <div className="mt-5">
          <ProjectGallery projectTitle={app.title} heading={null} images={[
            { src: media.desktop, title: "Desktop workspace", alt: `${app.title} desktop workspace`, caption: app.description },
            { src: media.detail, title: "Workflow detail", alt: `${app.title} workflow detail`, caption: app.workflow },
          ]} />
        </div>
      </section>
    </main>
  );
}
