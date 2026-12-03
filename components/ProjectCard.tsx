import Image from "next/image";
import Link from "next/link";
import type { ProjectSummary } from "@/lib/projects";
import { StatusBadge } from "./StatusBadge";

export function ProjectCard({
  project,
  priority = false,
  headingLevel = 3,
}: {
  project: ProjectSummary;
  priority?: boolean;
  headingLevel?: 2 | 3;
}) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <article className="card">
      {project.hero ? (
        <div className="media card__media">
          <Image
            src={project.hero.src}
            alt={project.hero.alt}
            width={project.hero.width}
            height={project.hero.height}
            sizes="(min-width: 1200px) 380px, (min-width: 700px) 45vw, 100vw"
            priority={priority}
          />
        </div>
      ) : (
        <div className="media media--placeholder card__media" role="img" aria-label="Image to come">
          TODO: image
        </div>
      )}
      <div className="card__body">
        <div><StatusBadge status={project.status} label={project.statusLabel} /></div>
        <H className="card__title">
          <Link href={`/work/${project.slug}`} className="card__link">
            {project.title}
          </Link>
        </H>
        <p className="card__summary">{project.summary}</p>
      </div>
    </article>
  );
}
