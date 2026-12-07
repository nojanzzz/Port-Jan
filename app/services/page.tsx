import type { Metadata } from "next";
import Link from "next/link";
import { process, visibleServices, workingTogether } from "@/content/site";
import { getProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Services",
  description: "Mechanical CAD and enclosures, prototype fabrication, PCB design in KiCad, electronics and ESP32/Arduino firmware, and IoT devices — what you receive and how a project runs.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  const projects = getProjects();

  return (
    <div className="container" style={{ paddingBottom: "var(--s-8)" }}>
      <header className="page-head">
        <span className="label">Services</span>
        <h1>What you can hire me for</h1>
        <p className="lede">Prototype hardware for small hardware startups, product designers, makers and agencies — delivered remotely, with every source file handed over.</p>
      </header>

      <section aria-labelledby="svc-list" style={{ marginBottom: "var(--s-8)" }}>
        <h2 id="svc-list" className="visually-hidden">Services and deliverables</h2>
        <dl className="dl">
          {visibleServices.map((s) => {
            const proof = projects.filter((p) => p.services.includes(s.key));
            return (
              <div key={s.key} className="dl__row">
                <dt>
                  <div className="dl__title">{s.title}</div>
                  {s.note && <div className="dl__sub">{s.note}</div>}
                </dt>
                <dd>
                  <p style={{ marginBottom: "var(--s-3)" }}>{s.short}</p>
                  <ul className="tags" aria-label="Deliverables" style={{ marginBottom: "var(--s-3)" }}>
                    {s.deliverables.map((d) => <li key={d} className="tag">{d}</li>)}
                  </ul>
                  {proof.length > 0 && (
                    <p className="dl__sub" style={{ margin: 0 }}>
                      Examples:{" "}
                      {proof.map((p, i) => (
                        <span key={p.slug}>
                          {i > 0 && " · "}
                          <Link href={`/work/${p.slug}`}>{p.title}</Link>
                        </span>
                      ))}
                    </p>
                  )}
                </dd>
              </div>
            );
          })}
        </dl>
      </section>

      <section aria-labelledby="process-title" style={{ marginBottom: "var(--s-8)" }}>
        <div className="section-head">
          <span className="label">Process</span>
          <h2 id="process-title">How a project runs</h2>
        </div>
        <ol className="steps">
          {process.map((step) => (
            <li key={step.title} className="step">
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="terms-title" style={{ marginBottom: "var(--s-8)" }}>
        <div className="section-head">
          <span className="label">Terms</span>
          <h2 id="terms-title">Working together</h2>
        </div>
        <dl className="dl">
          {workingTogether.map((item) => (
            <div key={item.title} className="dl__row">
              <dt><div className="dl__title">{item.title}</div></dt>
              <dd><p style={{ margin: 0 }}>{item.text}</p></dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="cta-band">
        <h2>Tell me about your device</h2>
        <div className="btn-row">
          <Link href="/contact" className="btn btn--primary">Start a project</Link>
        </div>
      </div>
    </div>
  );
}
