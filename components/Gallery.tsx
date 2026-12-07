import Image from "next/image";
import type { GalleryImage } from "@/lib/projects";

// Captions in content files may already carry their figure number
// ("FIG. 02 — PCB layout"); split it off so it gets the annotation style.
// Captions without one are numbered after the hero (Fig. 01).
const FIG = /^fig\.?\s*(\d+)\s*[—–-]\s*/i;

export function Gallery({ images }: { images: GalleryImage[] }) {
  return (
    <div className="gallery">
      {images.map((img, i) => {
        const m = img.caption.match(FIG);
        const no = m ? m[1].padStart(2, "0") : String(i + 2).padStart(2, "0");
        const text = m ? img.caption.slice(m[0].length) : img.caption;
        return (
          <figure key={img.src} className="gallery__item">
            <div className="media">
              <Image
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                sizes="(min-width: 700px) 20rem, 100vw"
              />
            </div>
            <figcaption className="fig">
              <span>
                <span className="fig__no">Fig. {no}</span> — {text}
              </span>
              <a href={img.src}>
                Full size<span className="visually-hidden">: {text}</span> ↗
              </a>
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}
