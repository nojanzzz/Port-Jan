import type { ProjectVideo } from "@/lib/projects";
import { YouTubeLite } from "./YouTubeLite";

// The `videos` list from a project's frontmatter (BRIEF §9), shown in the Result
// section. Vertical videos (Shorts) sit side by side on desktop and stack on
// mobile; horizontal ones take the full row.
export function VideoList({ videos }: { videos: ProjectVideo[] }) {
  return (
    <div className="videos-block">
      <h3 className="label videos-block__head">Videos</h3>
      <div className="videos">
        {videos.map((v, i) => {
          const vertical = v.orientation === "vertical";
          const url = vertical ? `https://youtube.com/shorts/${v.id}` : `https://youtu.be/${v.id}`;
          return (
            <figure key={v.id} className={vertical ? "videos__item" : "videos__item videos__item--wide"}>
              <YouTubeLite id={v.id} title={v.title} poster={v.poster} vertical={vertical} />
              <figcaption className="fig">
                <span>
                  <span className="fig__no">Video {String(i + 1).padStart(2, "0")}</span> — {v.title}
                </span>
                <a href={url}>
                  Watch on YouTube<span className="visually-hidden">: {v.title}</span> ↗
                </a>
              </figcaption>
            </figure>
          );
        })}
      </div>
    </div>
  );
}
