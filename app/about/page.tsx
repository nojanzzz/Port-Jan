import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { education, english, experience, site, skills } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: "Naufal Auzan Ramadhan — computer engineering student at IPB University building hardware prototypes: PCBs, enclosures and firmware.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="container" style={{ paddingBottom: "var(--s-8)" }}>
      <header className="page-head">
        <span className="label">About</span>
        <h1>{site.name}</h1>
        <p className="lede">Hardware-first engineer · {site.location}</p>
      </header>

      <div className="two-col" style={{ marginBottom: "var(--s-8)" }}>
        <div>
          <p className="todo">TODO: short story — written with Naufal in Phase 2.</p>
          <p className="btn-row">
            <a href={site.cv} className="btn btn--secondary" download>Download CV (PDF)</a>
            <Link href="/contact" className="btn btn--primary">Start a project</Link>
          </p>
          <p className="todo">TODO: Naufal supplies an updated English CV (current file is from v1).</p>
        </div>
        <div className="media" style={{ maxWidth: "22rem" }}>
          <Image src="/images/naufal.webp" alt={`Portrait of ${site.name}`} width={900} height={900} sizes="352px" />
        </div>
      </div>

      <section aria-labelledby="exp" style={{ marginBottom: "var(--s-7)" }}>
        <h2 id="exp" style={{ marginBottom: "var(--s-5)" }}>Experience</h2>
        <dl className="dl">
          {experience.map((e) => (
            <div key={e.role} className="dl__row">
              <dt className="label">{e.period}</dt>
              <dd>
                <div className="dl__title">{e.role}</div>
                <div className="dl__sub">{e.org}</div>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="edu" style={{ marginBottom: "var(--s-7)" }}>
        <h2 id="edu" style={{ marginBottom: "var(--s-5)" }}>Education</h2>
        <dl className="dl">
          {education.map((e) => (
            <div key={e.degree} className="dl__row">
              <dt className="label">{e.period}</dt>
              <dd>
                <div className="dl__title">{e.degree}</div>
                <div className="dl__sub">{e.institution} · {e.detail}</div>
              </dd>
            </div>
          ))}
          <div className="dl__row">
            <dt className="label">English</dt>
            <dd><div className="dl__title">{english}</div></dd>
          </div>
        </dl>
      </section>

      <section aria-labelledby="skills">
        <h2 id="skills" style={{ marginBottom: "var(--s-5)" }}>Tools and skills</h2>
        <dl className="dl">
          {skills.map((g) => (
            <div key={g.group} className="dl__row">
              <dt className="label">{g.group}</dt>
              <dd>
                <ul className="tags">
                  {g.items.map((item) =>
                    item.startsWith("TODO:") ? (
                      <li key={item} className="tag status--todo">{item}</li>
                    ) : (
                      <li key={item} className="tag">{item}</li>
                    ),
                  )}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
