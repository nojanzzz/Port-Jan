"use client";

import Image from "next/image";
import { useState } from "react";
import type { ProjectImage } from "@/lib/projects";

// Shows a local poster image and loads the YouTube iframe only on click, so the
// page does not pay for YouTube's ~1 MB of scripts up front.
export function YouTubeLite({
  id,
  title,
  poster,
}: {
  id: string;
  title: string;
  poster: ProjectImage;
}) {
  const [active, setActive] = useState(false);

  return (
    <div className="media video">
      {active ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <>
          <Image
            src={poster.src}
            alt={poster.alt}
            width={poster.width}
            height={poster.height}
            sizes="(min-width: 1200px) 1120px, 100vw"
            priority
          />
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
