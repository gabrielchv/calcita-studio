"use client";

import { useState } from "react";
import { Art } from "@/components/art";
import { Lightbox } from "@/components/lightbox";
import type { Photo } from "@/content/site";

type PhotoRowProps = {
  photos: Photo[];
  /** Shell + grid classes, kept on the grid element so the layout CSS is untouched. */
  className: string;
  ratio: number;
  sizes: string;
  label: string;
};

/**
 * About-page photo grid where each photograph opens full screen. The live site
 * lights up these two rows — a group of three portraits and a pair of
 * editorials — but leaves the wide hero alone, so the groups match that.
 */
export function PhotoRow({ photos, className, ratio, sizes, label }: PhotoRowProps) {
  const [index, setIndex] = useState<number | null>(null);

  return (
    <>
      <div className={className}>
        {photos.map((photo, i) => (
          <div key={photo.id} data-reveal>
            <button
              type="button"
              className="about-photo"
              onClick={() => setIndex(i)}
              aria-label={`Ampliar imagem ${i + 1} de ${photos.length}: ${photo.alt}`}
            >
              <Art id={photo.id} alt={photo.alt} ratio={ratio} sizes={sizes} draggable={false} />
            </button>
          </div>
        ))}
      </div>

      <Lightbox
        photos={photos}
        index={index}
        onIndexChange={setIndex}
        onClose={() => setIndex(null)}
        label={label}
      />
    </>
  );
}
