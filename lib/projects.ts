import "server-only";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import type { ServiceKey } from "@/content/site";

const DIR = join(process.cwd(), "content", "projects");

export type Status = "built" | "deployed" | "prototype" | "design" | "concept" | "todo";

export type ProjectImage = { src: string; width: number; height: number; alt: string };

export type Section = { key: string; title: string; html: string };

export type Project = {
  slug: string;
  title: string;
  tier: 1 | 2;
  order: number;
  status: Status;
  statusLabel: string;
  summary: string;
  services: ServiceKey[];
  hero?: ProjectImage;
  heroCaption?: string;
  youtube?: string;
  videoTitle?: string;
  cad?: string;
  tools: string[];
  aiAssisted: boolean;
  sections: Section[];
};

// Case study template, BRIEF §5. Tier 1 pages always show every section, in this
// order; a section missing from the content file renders as a visible TODO.
export const CASE_STUDY_SECTIONS = [
  { key: "problem", title: "Problem" },
  { key: "constraints", title: "Constraints" },
  { key: "my-role", title: "My role" },
  { key: "design-decisions", title: "Design decisions" },
  { key: "build", title: "Build" },
  { key: "result", title: "Result" },
  { key: "what-id-do-differently", title: "What I'd do differently" },
] as const;

const slugify = (s: string) =>
  s.toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// Paragraphs and list items that start with "TODO:" get a class so they are
// impossible to miss on a preview deploy.
const markTodos = (html: string) =>
  html
    .replace(/<p>TODO:/g, '<p class="todo">TODO:')
    .replace(/<li>TODO:/g, '<li class="todo">TODO:');


function parseSections(body: string): Section[] {
  const parts = body.split(/^## +(.+)$/m);
  const sections: Section[] = [];
  for (let i = 1; i < parts.length; i += 2) {
    const title = parts[i].trim();
    sections.push({
      key: slugify(title),
      title,
      html: markTodos(marked.parse(parts[i + 1].trim(), { async: false }) as string),
    });
  }
  return sections;
}

function load(file: string): Project {
  const { data, content } = matter(readFileSync(join(DIR, file), "utf8"));
  const slug = file.replace(/\.md$/, "");
  const sections = parseSections(content);

  if (data.tier === 1) {
    // Enforce the case study template: fixed order, nothing silently missing.
    const byKey = new Map(sections.map((s) => [s.key, s]));
    const ordered = CASE_STUDY_SECTIONS.map(
      ({ key, title }) =>
        byKey.get(key) ?? {
          key,
          title,
          html: `<p class="todo">TODO: ${title} — not written yet.</p>`,
        },
    );
    sections.splice(0, sections.length, ...ordered);
  }

  return {
    slug,
    title: data.title,
    tier: data.tier,
    order: data.order ?? 99,
    status: data.status ?? "todo",
    statusLabel: data.statusLabel ?? "TODO: status",
    summary: data.summary ?? "TODO: summary",
    services: data.services ?? [],
    hero: data.hero,
    heroCaption: data.heroCaption,
    youtube: data.youtube,
    videoTitle: data.videoTitle,
    cad: data.cad,
    tools: data.tools ?? [],
    aiAssisted: Boolean(data.aiAssisted),
    sections,
  };
}

let cache: Project[] | null = null;

export function getProjects(): Project[] {
  if (!cache) {
    cache = readdirSync(DIR)
      .filter((f) => f.endsWith(".md"))
      // `hidden: true` keeps a content file out of the site entirely (no card,
      // no page, no sitemap entry) until it has real content — BRIEF §5.
      .filter((f) => !matter(readFileSync(join(DIR, f), "utf8")).data.hidden)
      .map(load)
      .sort((a, b) => a.tier - b.tier || a.order - b.order);
  }
  return cache;
}

export const getProject = (slug: string) => getProjects().find((p) => p.slug === slug);

export const getFeatured = () => getProjects().filter((p) => p.tier === 1);

// The slice of a project that list views need (keeps client payloads small).
export type ProjectSummary = Pick<
  Project,
  "slug" | "title" | "status" | "statusLabel" | "summary" | "services" | "hero"
>;

export const toSummary = ({ slug, title, status, statusLabel, summary, services, hero }: Project): ProjectSummary => ({
  slug, title, status, statusLabel, summary, services, hero,
});
