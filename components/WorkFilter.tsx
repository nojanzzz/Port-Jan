"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { ServiceKey } from "@/content/site";
import type { ProjectSummary } from "@/lib/projects";
import { ProjectCard } from "./ProjectCard";

type Option = { key: ServiceKey; label: string };

// Filter state lives in the URL (?service=pcb) so back/forward, refresh and
// shared links all work.
export function WorkFilter({ projects, options }: { projects: ProjectSummary[]; options: Option[] }) {
  const params = useSearchParams();
  const raw = params.get("service");
  const active = options.some((o) => o.key === raw) ? (raw as ServiceKey) : null;
  const shown = active ? projects.filter((p) => p.services.includes(active)) : projects;

  return (
    <>
      <nav aria-label="Filter projects by service">
        <ul className="filter">
          <li>
            <Link href="/work" scroll={false} className="filter__link" aria-current={active === null ? "true" : undefined}>
              All
            </Link>
          </li>
          {options.map((o) => (
            <li key={o.key}>
              <Link
                href={`/work?service=${o.key}`}
                scroll={false}
                className="filter__link"
                aria-current={active === o.key ? "true" : undefined}
              >
                {o.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <p className="visually-hidden" aria-live="polite">
        {shown.length} project{shown.length === 1 ? "" : "s"} shown
      </p>
      <div className="card-grid">
        {shown.map((p) => <ProjectCard key={p.slug} project={p} headingLevel={2} />)}
      </div>
    </>
  );
}
