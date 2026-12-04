"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Art } from "@/components/art";
import type { Photo } from "@/content/site";

type GalleryProps = {
  items: Photo[];
  label: string;
  /** How many images fit per page at each breakpoint — mirrors the CSS. */
  sizes?: string;
  /** Optional caption under the carousel (case pages). */
  caption?: string;
  variant?: "tall" | "square" | "wide";
};

/**
 * Scroll-snap carousel with real buttons and a live region.
 *
 * The track is a native scroll container, so touch/trackpad swiping works
 * without JS; the arrows and dots only nudge `scrollLeft`. Keyboard users get
 * the same controls, and each slide is described ("2 de 7"). When JS is off the
 * gallery is simply a horizontal strip the user can scroll.
 */
export function Gallery({ items, label, sizes, caption, variant = "tall" }: GalleryProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [perPage, setPerPage] = useState(1);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const measure = () => {
      const first = track.querySelector<HTMLElement>("[data-slide]");
      if (!first) return;
      const gap = parseFloat(getComputedStyle(track).columnGap || "0");
      const step = first.offsetWidth + gap;
      const visible = Math.max(1, Math.round((track.clientWidth + gap) / step));
      setPerPage(visible);
      setIndex(Math.round(track.scrollLeft / step));
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    const onScroll = () => {
      const first = track.querySelector<HTMLElement>("[data-slide]");
      if (!first) return;
      const gap = parseFloat(getComputedStyle(track).columnGap || "0");
      const step = first.offsetWidth + gap;
      setIndex(Math.round(track.scrollLeft / step));
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      ro.disconnect();
      track.removeEventListener("scroll", onScroll);
    };
  }, []);

  const goTo = useCallback((next: number) => {
    const track = trackRef.current;
    if (!track) return;
    const first = track.querySelector<HTMLElement>("[data-slide]");
    if (!first) return;
    const gap = parseFloat(getComputedStyle(track).columnGap || "0");
    const step = first.offsetWidth + gap;
    track.scrollTo({ left: next * step, behavior: "smooth" });
  }, []);

  const pages = Math.max(1, Math.ceil(items.length / perPage));
  const page = Math.min(index, pages - 1);

  return (
    <div className={`gallery gallery--${variant}`} data-gallery>
      <div
        className="gallery__track"
        ref={trackRef}
        role="region"
        aria-roledescription="carrossel"
        aria-label={label}
        tabIndex={0}
      >
        {items.map((item, i) => (
          <figure
            className="gallery__slide"
            data-slide
            key={`${item.id}-${i}`}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} de ${items.length}`}
          >
            <Art
              id={item.id}
              alt={item.alt}
              ratio={1}
              sizes={sizes ?? "(max-width: 720px) 82vw, 30vw"}
              className="gallery__image"
            />
          </figure>
        ))}
      </div>

      <div className="gallery__foot">
        <div className="gallery__buttons">
          <button
            type="button"
            className="gallery__arrow"
            onClick={() => goTo(Math.max(0, index - perPage))}
            disabled={page === 0}
            aria-label="Imagens anteriores"
          >
            <span aria-hidden="true">←</span>
          </button>
          <button
            type="button"
            className="gallery__arrow"
            onClick={() => goTo(Math.min(pages - 1, index + perPage))}
            disabled={page >= pages - 1}
            aria-label="Próximas imagens"
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>

        {pages > 1 && (
          <div className="gallery__dots" role="tablist" aria-label="Ir para o grupo de imagens">
            {Array.from({ length: pages }, (_, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={i === page}
                aria-label={`Grupo ${i + 1} de ${pages}`}
                className="gallery__dot"
                onClick={() => goTo(i * perPage)}
              />
            ))}
          </div>
        )}

        <p className="gallery__status" aria-live="polite">
          {perPage >= items.length
            ? `${items.length} imagens`
            : `Imagens ${page * perPage + 1}–${Math.min(items.length, page * perPage + perPage)} de ${items.length}`}
        </p>
      </div>

      {caption && <p className="gallery__caption">{caption}</p>}
    </div>
  );
}
