import fs from "node:fs";
import path from "node:path";
import { IMAGES, type ImageKey } from "@/content/images";
import Icon from "./Icon";

const EXTENSIONS = ["jpg", "jpeg", "png", "webp"];

/** Finds public/images/<name>.<ext> at build time. */
function findImage(name: string) {
  for (const ext of EXTENSIONS) {
    if (fs.existsSync(path.join(process.cwd(), "public", "images", `${name}.${ext}`))) return `/images/${name}.${ext}`;
  }
  return null;
}

/** Shows the photo if it has been added, otherwise a clear placeholder telling you what to add. */
export default function ImageSlot({ image, className = "", priority = false }: { image: ImageKey; className?: string; priority?: boolean }) {
  const spec = IMAGES[image];
  const src = findImage(spec.name);

  return (
    <div className={`img-slot ${className}`}>
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={spec.alt} loading={priority ? "eager" : "lazy"} decoding="async" />
      ) : (
        <div className="img-placeholder">
          <Icon name="camera" />
          <strong>Image placeholder</strong>
          <span>
            Add <code>public/images/{spec.name}.jpg</code>
          </span>
          <span>{spec.size}</span>
          <span>
            Search: <em>&ldquo;{spec.search}&rdquo;</em>
          </span>
          <span className="img-sources">Free photos: unsplash.com · pexels.com · pixabay.com</span>
        </div>
      )}
    </div>
  );
}
