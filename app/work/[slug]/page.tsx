import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Gallery } from "@/components/Gallery";
import { StatusBadge } from "@/components/StatusBadge";
import { VideoList } from "@/components/VideoList";
import { YouTubeLite } from "@/components/YouTubeLite";
import { serviceLabel, site, visibleServices } from "@/content/site";
import { getProject, getProjects } from "@/lib/projects";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title: project.title,
      description: project.summary,
      url: `/work/${project.slug}`,
      images: project.hero ? [{ url: project.hero.src, width: project.hero.width, height: project.hero.height, alt: project.hero.alt }] : undefined,
    },
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const all = getProjects();
  const i = all.findIndex((p) => p.slug === project.slug);
  const prev = all[i - 1];
  const next = all[i + 1];
  const isCaseStudy = project.tier === 1;
  const portraitHero = project.hero && !project.youtube && project.hero.height > project.hero.width;
  // The gallery goes in the Build section (BRIEF §9), or after the last section
  // on pages without one.
  const galleryKey = project.sections.some((s) => s.key === "build")
    ? "build"
    : project.sections.at(-1)?.key;
  // The videos list goes in the Result section (BRIEF §9), with the same fallback.
  const videosKey = project.sections.some((s) => s.key === "result")
    ? "result"
    : project.sections.at(-1)?.key;

  return (
    <article>
      <div className="container">
        {/* 1. Title, status, one-line summary */}
        <header className="cs-head">
          <div className="cs-head__meta">
            <Link href="/work" className="label">← All work</Link>
            <StatusBadge status={project.status} label={project.statusLabel} />
          </div>
          <h1>{project.title}</h1>
          <p className="lede">{project.summary}</p>
          {project.aiAssisted && (
            <p className="note" style={{ marginTop: "var(--s-4)" }}>
              Built with AI-assisted development: I came up with the concept and the features and adjusted the result; most of the code was written with AI tools.
            </p>
          )}
        </header>

        {/* Hero image or video */}
        <figure className={portraitHero ? "cs-hero cs-hero--portrait" : "cs-hero"}>
          {project.youtube && project.hero ? (
            <YouTubeLite id={project.youtube} title={project.videoTitle ?? project.title} poster={project.hero} priority />
          ) : project.hero ? (
            <div className="media">
              <Image
                src={project.hero.src}
                alt={project.hero.alt}
                width={project.hero.width}
                height={project.hero.height}
                sizes={portraitHero ? "(min-width: 560px) 30rem, 100vw" : "(min-width: 1200px) 1120px, 100vw"}
                priority
              />
            </div>
          ) : (
            <div className="media media--placeholder" role="img" aria-label="Image to come">TODO: hero image</div>
          )}
          {/* Caption styled as a drawing annotation: FIG. 01 — ... */}
          <figcaption className="fig">
            <span>
              <span className="fig__no">Fig. 01</span> —{" "}
              {project.heroCaption ?? (project.youtube ? project.videoTitle ?? project.title : project.title)}
            </span>
            {project.youtube && (
              <a href={`https://youtu.be/${project.youtube}`}>Watch on YouTube ↗</a>
            )}
            {project.cad && <a href={project.cad}>Inspect the 3D model ↗</a>}
          </figcaption>
        </figure>

        {/* 2–8. Sections from the content file (template enforced in lib/projects.ts) */}
        <div className={isCaseStudy ? "cs-layout" : undefined} style={isCaseStudy ? undefined : { paddingBottom: "var(--s-7)" }}>
          {isCaseStudy && (
            <nav className="cs-toc" aria-label="On this page">
              <span className="label">On this page</span>
              <ol>
                {project.sections.map((s) => (
                  <li key={s.key}><a href={`#${s.key}`}>{s.title}</a></li>
                ))}
              </ol>
            </nav>
          )}
          <div>
            {project.sections.map((s, n) => (
              <section key={s.key} id={s.key} className="cs-section" aria-labelledby={`${s.key}-h`}>
                <h2 id={`${s.key}-h`}>
                  {isCaseStudy && <span className="label" aria-hidden="true">{String(n + 2).padStart(2, "0")}</span>}
                  {s.title}
                </h2>
                <div dangerouslySetInnerHTML={{ __html: s.html }} />
                {s.key === galleryKey && project.gallery.length > 0 && <Gallery images={project.gallery} />}
                {s.key === videosKey && project.videos.length > 0 && <VideoList videos={project.videos} />}
              </section>
            ))}
          </div>
        </div>
      </div>

      {/* 9. Tools (bottom, not top) + services + next steps */}
      <footer className="container cs-foot">
        <div className="two-col">
          <div>
            <h2 className="label" style={{ marginBottom: "var(--s-3)" }}>Tools used</h2>
            {project.tools.length ? (
              <ul className="tags">{project.tools.map((t) => <li key={t} className="tag">{t}</li>)}</ul>
            ) : (
              <p className="todo">TODO: tools</p>
            )}
          </div>
          <div>
            <h2 className="label" style={{ marginBottom: "var(--s-3)" }}>Related services</h2>
            <ul className="tags">
              {project.services.filter((s) => visibleServices.some((v) => v.key === s)).map((s) => (
                <li key={s}><Link className="tag" href={`/work?service=${s}`}>{serviceLabel(s)}</Link></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="cta-band">
          <h2>Need something like this built?</h2>
          <p>Tell me what the device has to do. I work remotely from {site.location.split(" · ")[0]}.</p>
          <div className="btn-row">
            <Link href="/contact" className="btn btn--primary">Start a project</Link>
            <Link href="/work" className="btn btn--secondary">See more work</Link>
          </div>
        </div>
        <nav className="cs-nav" aria-label="More projects">
          {prev ? <Link href={`/work/${prev.slug}`}>← {prev.title}</Link> : <span />}
          {next ? <Link href={`/work/${next.slug}`}>{next.title} →</Link> : <span />}
        </nav>
      </footer>
    </article>
  );
}
