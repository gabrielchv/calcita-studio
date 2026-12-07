"use client";

import { useState } from "react";
import { Art } from "@/components/art";
import { Lightbox } from "@/components/lightbox";
import type { Photo } from "@/content/site";

type ZoomablePhotoProps = {
  photo: Photo;
  /** Other photos to step through; defaults to this photo alone. */
  photos?: Photo[];
  label: string;
  ratio?: number | string;
  sizes?: string;
  focus?: string;
  priority?: boolean;
  /** Extra class for the button (border radius, width…). */
  className?: string;
};

/**
 * A single photograph that opens in the fullscreen viewer. Used for the wide
 * hero on /sobre-nos, which the photo rows cannot cover because it sits on its
 * own above them.
 */
export function ZoomablePhoto({
  photo,
  photos,
  label,
  ratio,
  sizes,
  focus,
  priority,
  className = "",
}: ZoomablePhotoProps) {
  const group = photos ?? [photo];
  const ownIndex = Math.max(
    0,
    group.findIndex((entry) => entry.id === photo.id),
  );
  const [index, setIndex] = useState<number | null>(null);

  return (
    <>
      <button
        type="button"
        className={`about-photo ${className}`.trim()}
        onClick={() => setIndex(ownIndex)}
        aria-label={`Ampliar imagem: ${photo.alt}`}
      >
        <Art
          id={photo.id}
          alt={photo.alt}
          ratio={ratio}
          sizes={sizes}
          focus={focus}
          priority={priority}
          draggable={false}
        />
      </button>

      <Lightbox
        photos={group}
        index={index}
        onIndexChange={setIndex}
        onClose={() => setIndex(null)}
        label={label}
      />
    </>
  );
}
