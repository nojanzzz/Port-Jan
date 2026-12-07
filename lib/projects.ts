import "server-only";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import type { ServiceKey } from "@/content/site";

const DIR = join(process.cwd(), "content", "projects");

export type Status = "built" | "deployed" | "prototype" | "design" | "concept" | "todo";

export type ProjectImage = { src: string; width: number; height: number; alt: string };

// Optional `gallery` in frontmatter (BRIEF §9), rendered in the Build section.
// width/height come from `npm run images` so next/image can reserve space.
export type GalleryImage = ProjectImage & { caption: string };

// Optional `videos` in frontmatter (BRIEF §9), rendered in the Result section.
// Vertical videos are YouTube Shorts and get a 9:16 frame. `poster` is an optional
// local image (crop it to the frame) shown until the visitor presses play.
export type ProjectVideo = {
  id: string;
  title: string;
  orientation: "vertical" | "horizontal";
  poster?: ProjectImage;
};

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
  gallery: GalleryImage[];
  videos: ProjectVideo[];
  youtube?: string;
  videoTitle?: string;
  cad?: string;
  tools: string[];
  aiAssisted: boolean;
  sections: Section[];
};

// Case study template, BRIEF §5. Tier 1 pages always show every section, in this
// order; a section missing from the content file renders as a visible TODO
// (except "What I'd do differently" on design-stage projects, BRIEF §12).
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
    // Extra sections in the content file (e.g. "How it works") are kept, right
    // after the template section they follow in the file.
    const templateKeys = new Set<string>(CASE_STUDY_SECTIONS.map((s) => s.key));
    const byKey = new Map(sections.map((s) => [s.key, s]));
    const extrasAfter = new Map<string, Section[]>();
    let anchor = "";
    for (const s of sections) {
      if (templateKeys.has(s.key)) anchor = s.key;
      else extrasAfter.set(anchor, [...(extrasAfter.get(anchor) ?? []), s]);
    }
    const ordered = [
      ...(extrasAfter.get("") ?? []),
      ...CASE_STUDY_SECTIONS.flatMap(({ key, title }) => [
        // BRIEF §12: a design-stage project may leave out "What I'd do differently".
        ...(!byKey.has(key) && key === "what-id-do-differently" && data.status === "design"
          ? []
          : [byKey.get(key) ?? {
          key,
          title,
          html: `<p class="todo">TODO: ${title} — not written yet.</p>`,
        }]),
        ...(extrasAfter.get(key) ?? []),
      ]),
    ];
    sections.splice(0, sections.length, ...ordered);
  }

  const gallery: GalleryImage[] = data.gallery ?? [];
  for (const g of gallery) {
    if (!g.src || !g.alt || !g.caption || !g.width || !g.height) {
      throw new Error(`${file}: every gallery item needs src, width, height, alt and caption`);
    }
  }

  const videos: ProjectVideo[] = (data.videos ?? []).map((v: Partial<ProjectVideo>) => {
    const orientation = v.orientation ?? "horizontal";
    if (!v.id || !v.title || (orientation !== "vertical" && orientation !== "horizontal")) {
      throw new Error(`${file}: every video needs an id, a title and orientation vertical|horizontal`);
    }
    const p = v.poster;
    if (p && (!p.src || !p.width || !p.height || !p.alt)) {
      throw new Error(`${file}: video ${v.id} poster needs src, width, height and alt`);
    }
    return { id: String(v.id), title: v.title, orientation, poster: p };
  });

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
    gallery,
    videos,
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

// The slice of a project that list views need (keeps client payloads small).
export type ProjectSummary = Pick<
  Project,
  "slug" | "title" | "status" | "statusLabel" | "summary" | "services" | "hero"
>;

export const toSummary = ({ slug, title, status, statusLabel, summary, services, hero }: Project): ProjectSummary => ({
  slug, title, status, statusLabel, summary, services, hero,
});
