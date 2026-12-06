import Image from "next/image";
import Link from "next/link";
import { ProjectCard } from "@/components/ProjectCard";
import { heroFigure, process, proof, selectedWork, site, visibleServices } from "@/content/site";
import { getProject, type Project } from "@/lib/projects";

function SectionRule() {
  return <div className="container" aria-hidden="true"><div className="rule" /></div>;
}

export default function HomePage() {
  const featured = selectedWork.map(getProject).filter((p): p is Project => Boolean(p));
  const heroProject = getProject(heroFigure.slug);

  return (
    <>
      <section className="hero grid-paper" aria-labelledby="hero-title">
        <div className="container hero__grid">
          <div>
            <span className="label label--blue">{site.name}</span>
            <h1 id="hero-title">{site.headline}</h1>
            <p className="hero__support">{site.support}</p>
            <div className="btn-row">
              <Link href="/contact" className="btn btn--primary">Start a project</Link>
              <Link href="/work" className="btn btn--secondary">See work</Link>
            </div>
            <p className="label hero__meta">{site.location}</p>
          </div>
          {heroProject?.hero && (
            <figure className="hero__figure">
              <div className="media">
                <Image
                  src={heroProject.hero.src}
                  alt={heroProject.hero.alt}
                  width={heroProject.hero.width}
                  height={heroProject.hero.height}
                  sizes="(min-width: 960px) 560px, 100vw"
                  priority
                />
              </div>
              <figcaption className="fig">
                <span>
                  <span className="fig__no">Fig. 01</span> —{" "}
                  <Link href={`/work/${heroProject.slug}`}>{heroFigure.caption}</Link>
                </span>
              </figcaption>
            </figure>
          )}
        </div>
      </section>

      <section className="section" aria-labelledby="services-title">
        <div className="container">
          <div className="section-head">
            <span className="label">01 / Services</span>
            <h2 id="services-title">What I can build for you</h2>
          </div>
          <div className="service-grid">
            {visibleServices.filter((s) => s.onHome).map((s) => (
              <div key={s.key} className="service-card">
                <h3>{s.title}</h3>
                <p>{s.short}</p>
              </div>
            ))}
          </div>
          <p style={{ marginTop: "var(--s-4)" }}>
            <Link href="/services">All services and deliverables →</Link>
          </p>
        </div>
      </section>

      <SectionRule />

      <section className="section" aria-labelledby="work-title">
        <div className="container">
          <div className="section-head">
            <span className="label">02 / Selected work</span>
            <h2 id="work-title">Selected projects</h2>
          </div>
          <div className="card-grid card-grid--featured">
            {featured.map((p) => <ProjectCard key={p.slug} project={p} />)}
          </div>
          <p style={{ marginTop: "var(--s-5)" }}>
            <Link href="/work">All projects →</Link>
          </p>
        </div>
      </section>

      <SectionRule />

      <section className="section" aria-labelledby="process-title">
        <div className="container">
          <div className="section-head">
            <span className="label">03 / How I work</span>
            <h2 id="process-title">From brief to files in four steps</h2>
          </div>
          <ol className="steps">
            {process.map((step) => (
              <li key={step.title} className="step">
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <SectionRule />

      <section className="section" aria-label="Proof" style={{ paddingBlock: "var(--s-6)" }}>
        <div className="container">
          <ul className="proof">
            {proof.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="cta-title" style={{ paddingTop: "var(--s-5)" }}>
        <div className="container">
          <div className="cta-band grid-paper">
            <h2 id="cta-title">Have a device that needs to exist?</h2>
            <p>Send a short description of what it should do and where it will be used.</p>
            <div className="btn-row">
              <Link href="/contact" className="btn btn--primary">Start a project</Link>
              <a href={`mailto:${site.email}`} className="btn btn--secondary">{site.email}</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
