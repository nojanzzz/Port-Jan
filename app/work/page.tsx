import type { Metadata } from "next";
import { Suspense } from "react";
import { ProjectCard } from "@/components/ProjectCard";
import { WorkFilter } from "@/components/WorkFilter";
import { visibleServices } from "@/content/site";
import { getProjects, toSummary } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Work",
  description: "Hardware projects by Naufal Auzan Ramadhan: CAD models, fabricated frames, IoT devices and UGVs, filterable by service.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  const projects = getProjects().map(toSummary);
  const options = visibleServices
    .filter((s) => projects.some((p) => p.services.includes(s.key)))
    .map((s) => ({ key: s.key, label: s.title }));

  return (
    <div className="container" style={{ paddingBottom: "var(--s-8)" }}>
      <header className="page-head">
        <span className="label">Work</span>
        <h1>Projects</h1>
        <p className="lede">Each project is labelled with its real status — built, deployed, design stage or concept.</p>
      </header>
      {/* Without JS (or before hydration) the full list renders; the filter enhances it. */}
      <Suspense
        fallback={
          <div className="card-grid">
            {projects.map((p) => <ProjectCard key={p.slug} project={p} headingLevel={2} />)}
          </div>
        }
      >
        <WorkFilter projects={projects} options={options} />
      </Suspense>
    </div>
  );
}
