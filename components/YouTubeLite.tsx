"use client";

import Image from "next/image";
import { useState } from "react";
import type { ProjectImage } from "@/lib/projects";

// Shows a local poster image (or an empty panel) and loads the YouTube iframe only
// on click, so the page does not pay for YouTube's ~1 MB of scripts up front and
// makes no request to YouTube until the visitor asks for the video.
export function YouTubeLite({
  id,
  title,
  poster,
  vertical = false,
  priority = false,
}: {
  id: string;
  title: string;
  poster?: ProjectImage;
  vertical?: boolean;
  priority?: boolean;
}) {
  const [active, setActive] = useState(false);

  return (
    <div className={vertical ? "media video video--vertical" : "media video"}>
      {active ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <>
          {poster ? (
            <Image
              src={poster.src}
              alt={poster.alt}
              width={poster.width}
              height={poster.height}
              sizes={vertical ? "(min-width: 600px) 20rem, 100vw" : "(min-width: 1200px) 1120px, 100vw"}
              priority={priority}
            />
          ) : (
            // The title is in the caption below; the panel stays empty.
            <span className="video__panel" aria-hidden="true" />
          )}
          {/* Button sits over the poster so the image keeps its own alt text */}
          <button type="button" className="video__button" onClick={() => setActive(true)}>
            <span className="video__play">
              <svg width="14" height="16" viewBox="0 0 14 16" aria-hidden="true"><path d="M0 0v16l14-8z" fill="currentColor" /></svg>
              Play video<span className="visually-hidden">: {title}</span>
            </span>
          </button>
        </>
      )}
    </div>
  );
}
