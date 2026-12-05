"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Art } from "@/components/art";
import type { Photo } from "@/content/site";

type GalleryProps = {
  items: Photo[];
  label: string;
  sizes?: string;
  caption?: string;
  variant?: "stage" | "strip" | "case";
  /** Side chevrons. Off for the case carousels, which use dots only. */
  arrows?: boolean;
  /** Page dots. Hidden on the home stage at desktop, like the live site. */
  dots?: boolean;
  /** How many leading images load eagerly (first paint). */
  priorityCount?: number;
  /** Advance a whole page (home) or a single slide, one dot per image (cases). */
  stepBy?: "page" | "slide";
};

/**
 * Scroll-snap carousel with real pagination.
 *
 * The track is a native horizontal scroller, so touch and trackpad work with
 * no JS. Arrows and dots move by whole pages, and the current page is derived
 * from scroll position by picking the nearest page anchor — which keeps the
 * arrows and dots in agreement at every width. (The previous version divided a
 * slide index by the page size, so page two was unreachable and the second dot
 * highlighted the third.)
 */
export function Gallery({
  items,
  label,
  sizes,
  caption,
  variant = "stage",
  arrows = true,
  dots = false,
  priorityCount = 0,
  stepBy = "page",
}: GalleryProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(1);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  // Slides visible at once, and whether we have measured yet — the dot count
  // depends on it, so nothing is rendered until the real width is known.
  const [perView, setPerView] = useState(1);
  const [measured, setMeasured] = useState(false);

  const metrics = useCallback(() => {
    const track = trackRef.current;
    if (!track) return null;
    const first = track.querySelector<HTMLElement>("[data-slide]");
    if (!first) return null;
    const gap = parseFloat(getComputedStyle(track).columnGap || "0") || 0;
    const step = first.getBoundingClientRect().width + gap;
    if (step <= 0) return null;
    const padLeft = parseFloat(getComputedStyle(track).paddingLeft || "0") || 0;
    const perView = Math.max(1, Math.round((track.clientWidth + gap) / step));
    const count = Math.max(1, Math.ceil(items.length / perView));
    return { track, step, perView, pages: count, padLeft };
  }, [items.length]);

  /** The last page aligns with the final slides instead of overshooting. */
  const anchorFor = useCallback(
    (index: number, step: number, perView: number, pageCount: number) => {
      const maxSlideStart = Math.max(0, items.length - perView);
      const slide = index >= pageCount - 1 ? maxSlideStart : index * perView;
      return slide * step;
    },
    [items.length],
  );

  /**
   * Distinct scroll positions. Stepping one slide at a time cannot pass the
   * last window start (items − perView), so a 7-image gallery showing 3 at a
   * time has 5 positions, not 7 — dots past that would all clamp to the end
   * and appear dead.
   */
  const steps =
    stepBy === "slide" ? Math.max(1, items.length - perView + 1) : pages;

  const anchorAt = useCallback(
    (index: number, m: NonNullable<ReturnType<typeof metrics>>) =>
      stepBy === "slide"
        ? Math.min(index, Math.max(0, items.length - m.perView)) * m.step
        : anchorFor(index, m.step, m.perView, m.pages),
    [anchorFor, items.length, stepBy],
  );

  const sync = useCallback(() => {
    const m = metrics();
    if (!m) return;
    const maxScroll = Math.max(0, m.track.scrollWidth - m.track.clientWidth);
    const count =
      stepBy === "slide" ? Math.max(1, items.length - m.perView + 1) : m.pages;
    let nearest = 0;
    let best = Infinity;
    for (let i = 0; i < count; i += 1) {
      const distance = Math.abs(m.track.scrollLeft - anchorAt(i, m));
      if (distance < best) {
        best = distance;
        nearest = i;
      }
    }
    setPages(m.pages);
    setPerView(m.perView);
    setMeasured(true);
    setPage(nearest);
    setAtStart(m.track.scrollLeft <= m.padLeft + 12);
    setAtEnd(m.track.scrollLeft >= maxScroll - 12);
  }, [anchorAt, items.length, metrics, stepBy]);

  useEffect(() => {
    const m = metrics();
    if (!m) return;
    sync();

    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(sync);
    };
    m.track.addEventListener("scroll", onScroll, { passive: true });

    const ro = new ResizeObserver(sync);
    ro.observe(m.track);

    return () => {
      cancelAnimationFrame(frame);
      m.track.removeEventListener("scroll", onScroll);
      ro.disconnect();
    };
  }, [metrics, sync]);

  const goToPage = useCallback(
    (index: number) => {
      const m = metrics();
      if (!m) return;
      const target = anchorAt(index, m);
      const maxScroll = Math.max(0, m.track.scrollWidth - m.track.clientWidth);
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      m.track.scrollTo({
        left: Math.max(0, Math.min(target, maxScroll)),
        behavior: reduce ? "auto" : "smooth",
      });
    },
    [anchorFor, metrics],
  );

  return (
    <div className={`gallery gallery--${variant}`} data-gallery>
      <div className="gallery__viewport">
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
                ratio={variant === "strip" ? "163 / 172" : 1}
                sizes={
                  sizes ??
                  (variant === "strip"
                    ? "(max-width: 720px) 40vw, 12vw"
                    : "(max-width: 720px) 100vw, (max-width: 900px) 78vw, 33vw")
                }
                priority={i < priorityCount}
                className="gallery__image"
              />
            </figure>
          ))}
        </div>

        {arrows && (
          <>
            <button
              type="button"
              className="gallery__arrow gallery__arrow--prev"
              onClick={() => goToPage(page - 1)}
              disabled={atStart}
              aria-label="Anteriores"
            >
              <span aria-hidden="true">‹</span>
            </button>
            <button
              type="button"
              className="gallery__arrow gallery__arrow--next"
              onClick={() => goToPage(page + 1)}
              disabled={atEnd}
              aria-label="Próximas"
            >
              <span aria-hidden="true">›</span>
            </button>
          </>
        )}
      </div>

      {dots && measured && steps > 1 && (
        <div className="gallery__dots" role="tablist" aria-label="Páginas">
          {Array.from({ length: steps }, (_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === page}
              aria-label={`Ir para a posição ${i + 1} de ${steps}`}
              className="gallery__dot"
              onClick={() => goToPage(i)}
            />
          ))}
        </div>
      )}

      <p className="sr-only" aria-live="polite">
        {`Página ${Math.min(page, steps - 1) + 1} de ${steps}`}
      </p>

      {caption && <p className="gallery__caption">{caption}</p>}
    </div>
  );
}
