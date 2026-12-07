"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Art } from "@/components/art";
import { Lightbox } from "@/components/lightbox";
import type { Photo } from "@/content/site";

type GalleryProps = {
  items: Photo[];
  label: string;
  sizes?: string;
  caption?: string;
  variant?: "stage" | "strip" | "case";
  /** Chevrons. Off for the case carousels, which use dots only. */
  arrows?: boolean;
  /** Dots: "slides" gives one per image, as the live case carousels do. */
  dots?: false | "slides";
  /**
   * Clicking a slide opens it full screen. The live site only does this for the
   * case carousels on /servicos, so keep it off for the home carousels.
   */
  lightbox?: boolean;
  /** How many leading images load eagerly (first paint). */
  priorityCount?: number;
  /** Autoplay interval in ms. 0 disables it. */
  autoplay?: number;
  /** Transition duration in ms. */
  speed?: number;
};

/**
 * Carousel that behaves like the live site's Swiper:
 * `slidesPerView` comes from the stylesheet, `slidesPerGroup: 1`, seamless
 * `loop`, autoplay (3000 ms on the home stage and case rows, 1500 ms on the
 * strip), arrows, and dots on the case rows only.
 *
 * Motion is a transform on a flex track with a tail of cloned slides, so the
 * wrap is seamless rather than a rewind. Pointer events add drag on touch and
 * mouse; arrows, dots and arrow keys do the same. Autoplay stops for good on any
 * manual interaction (`disableOnInteraction`), is skipped under
 * `prefers-reduced-motion`, and pauses while off screen or when the tab hides.
 */
export function Gallery({
  items,
  label,
  sizes,
  caption,
  variant = "stage",
  arrows = true,
  dots = false,
  lightbox = false,
  priorityCount = 0,
  autoplay = 0,
  speed = 500,
}: GalleryProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [perView, setPerView] = useState(1);
  const [index, setIndex] = useState(0);
  const [step, setStep] = useState(0);
  const [instant, setInstant] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [dragX, setDragX] = useState(0);
  const [autoplayOn, setAutoplayOn] = useState(autoplay > 0);
  const [inView, setInView] = useState(true);
  const [warm, setWarm] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Trailing clones make the last → first step seamless.
  const clones = Math.max(1, perView);
  const slides = [...items, ...items.slice(0, clones)];
  const total = items.length;
  const last = total - 1;

  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const first = track.querySelector<HTMLElement>("[data-slide]");
    if (!first) return;
    const gap = parseFloat(getComputedStyle(track).columnGap || "0") || 0;
    const width = first.getBoundingClientRect().width;
    if (width <= 0) return;
    setStep(width + gap);
    setPerView(Math.max(1, Math.round((track.clientWidth + gap) / (width + gap))));
  }, []);

  useEffect(() => {
    measure();
    const el = trackRef.current;
    if (!el) return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [measure]);

  // Pause while off screen — no point animating what nobody sees.
  useEffect(() => {
    const el = viewportRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      rootMargin: "200px",
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /**
   * Fetch the whole row as the carousel approaches the viewport. A drag moves
   * the track faster and further than lazy loading anticipates — it can reveal
   * three or four slides at once — so leaving the tail of the row unfetched is
   * what makes a long drag look like blank boxes on the right. One screen of
   * lead time is enough to have every slide decoded before the pointer lands.
   *
   * These stay at `fetchPriority: auto`, so they queue behind the page's
   * preloaded LCP images rather than competing with them. The case rows (the
   * dot carousels) get the longer lead because they are the page content and
   * start in the first viewport; the home rows are decorative and keep their
   * distance so the hero is not crowded on first load.
   */
  useEffect(() => {
    const el = viewportRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setWarm(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setWarm(true);
        io.disconnect();
      },
      { rootMargin: variant === "case" ? "600px" : "300px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [variant]);

  const goTo = useCallback((next: number) => {
    setInstant(false);
    setIndex(next);
  }, []);

  const nextSlide = useCallback(() => {
    setIndex((current) => (current >= last ? total : current + 1));
  }, [last, total]);

  const prevSlide = useCallback(() => {
    setIndex((current) => {
      if (current > 0) return current - 1;
      // From the first slide, jump silently into the clone zone and step back.
      setInstant(true);
      requestAnimationFrame(() => {
        setIndex(total - 1);
        requestAnimationFrame(() => setInstant(false));
      });
      return total;
    });
  }, [total]);

  // Seamless wrap: after animating into the clones, snap to the real first.
  useEffect(() => {
    if (index !== total) return;
    const id = window.setTimeout(() => {
      setInstant(true);
      setIndex(0);
      requestAnimationFrame(() => setInstant(false));
    }, speed + 40);
    return () => window.clearTimeout(id);
  }, [index, total, speed]);

  // Autoplay.
  useEffect(() => {
    if (!autoplay || !autoplayOn || dragging || lightboxIndex !== null) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!inView || document.hidden) return;
    const id = window.setInterval(nextSlide, autoplay);
    return () => window.clearInterval(id);
  }, [autoplay, autoplayOn, dragging, inView, lightboxIndex, nextSlide]);

  const stopAutoplay = useCallback(() => {
    if (autoplay > 0) setAutoplayOn(false);
  }, [autoplay]);

  // Drag / swipe. The pointer is only captured once the gesture is clearly a
  // drag, so a plain click still reaches the slide (and opens the lightbox),
  // while a drag that leaves the viewport keeps receiving pointer events.
  const startX = useRef(0);
  const moved = useRef(0);
  const captured = useRef(false);
  const suppressClickUntil = useRef(0);

  const onPointerDown = (event: React.PointerEvent) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    // Belt and braces: if the pointer beats the warm observer, start fetching
    // now so the next drag already has the tail of the row.
    setWarm(true);
    startX.current = event.clientX;
    moved.current = 0;
    captured.current = false;
    suppressClickUntil.current = 0;
    setDragging(true);
  };

  const onPointerMove = (event: React.PointerEvent) => {
    if (!dragging) return;
    const dx = event.clientX - startX.current;
    moved.current = dx;

    if (Math.abs(dx) > 5 && !captured.current) {
      captured.current = true;
      event.currentTarget.setPointerCapture(event.pointerId);
    }

    // Stop the browser from starting a native image drag or selecting text.
    if (Math.abs(dx) > 5 && event.cancelable) event.preventDefault();

    // Only the slides that exist can be revealed: the loop has clones after the
    // last slide but none before the first, so clamp the translation to the
    // real track instead of letting a long drag pull it into empty space.
    const rightRoom = index * step;
    const leftRoom = Math.max(0, (total + clones - perView - index) * step);
    setDragX(Math.max(-leftRoom, Math.min(rightRoom, dx)));
  };

  const endDrag = () => {
    if (!dragging) return;
    const threshold = Math.min(120, step * 0.3);
    if (moved.current <= -threshold) {
      stopAutoplay();
      nextSlide();
    } else if (moved.current >= threshold) {
      stopAutoplay();
      prevSlide();
    }
    // A click is dispatched right after pointerup; swallow that one so a drag
    // that ends on an image never opens its lightbox.
    if (Math.abs(moved.current) > 5) suppressClickUntil.current = Date.now() + 400;
    setDragging(false);
    setDragX(0);
  };

  const current = Math.min(index, last);
  // `index` may sit one past the last slide while wrapping: translate onto the
  // clone so the last step animates, then snap back to 0 (identical picture).
  const offset = -(index * step) + (dragging ? dragX : 0);

  return (
    <div
      className={`gallery gallery--${variant}`}
      data-gallery
      data-dragging={dragging ? "true" : undefined}
    >
      <div
        className="gallery__viewport"
        ref={viewportRef}
        role="region"
        aria-roledescription="carrossel"
        aria-label={label}
        tabIndex={0}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onDragStart={(event) => event.preventDefault()}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") {
            event.preventDefault();
            stopAutoplay();
            nextSlide();
          }
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            stopAutoplay();
            prevSlide();
          }
        }}
      >
        <div
          className="gallery__track"
          ref={trackRef}
          style={{
            transform: `translate3d(${offset}px, 0, 0)`,
            transition: dragging || instant ? "none" : `transform ${speed}ms ease`,
          }}
        >
          {slides.map((item, i) => {
            const real = i % total;
            const image = (
              <Art
                id={item.id}
                alt={i >= total ? "" : item.alt}
                ratio={variant === "strip" ? "163 / 172" : 1}
                sizes={
                  sizes ??
                  (variant === "strip"
                    ? "(max-width: 720px) 40vw, 12vw"
                    : "(max-width: 720px) 100vw, (max-width: 900px) 78vw, 33vw")
                }
                priority={i < priorityCount}
                eager={warm}
                placeholder
                className="gallery__image"
                draggable={false}
              />
            );

            if (lightbox) {
              return (
                <button
                  type="button"
                  key={`${item.id}-${i}`}
                  className="gallery__slide gallery__slide--zoom"
                  data-slide
                  tabIndex={i >= total ? -1 : undefined}
                  aria-hidden={i >= total ? true : undefined}
                  aria-label={`Ampliar imagem ${real + 1} de ${total}: ${item.alt}`}
                  onClick={() => {
                    // The click that ends a drag is not a request to enlarge.
                    if (Date.now() < suppressClickUntil.current) return;
                    stopAutoplay();
                    setLightboxIndex(real);
                  }}
                >
                  {image}
                </button>
              );
            }

            return (
              <figure
                className="gallery__slide"
                data-slide
                key={`${item.id}-${i}`}
                aria-hidden={i >= total ? true : undefined}
                aria-roledescription="slide"
                aria-label={`${real + 1} de ${total}`}
              >
                {image}
              </figure>
            );
          })}
        </div>
      </div>

      {arrows && (
        <>
          <button
            type="button"
            className="gallery__arrow gallery__arrow--prev"
            onClick={() => {
              stopAutoplay();
              prevSlide();
            }}
            aria-label="Anterior"
          >
            <span aria-hidden="true">‹</span>
          </button>
          <button
            type="button"
            className="gallery__arrow gallery__arrow--next"
            onClick={() => {
              stopAutoplay();
              nextSlide();
            }}
            aria-label="Próxima"
          >
            <span aria-hidden="true">›</span>
          </button>
        </>
      )}

      {dots === "slides" && total > 1 && (
        <div className="gallery__dots" role="group" aria-label="Imagens">
          {items.map((item, i) => (
            <button
              key={`${item.id}-${i}`}
              type="button"
              // A plain button with `aria-current`, not a tab: there are no
              // tabpanels here and arrow keys already move the carousel, so
              // the tab roles would promise behaviour this does not have.
              aria-current={i === current ? "true" : undefined}
              aria-label={`Imagem ${i + 1} de ${total}`}
              className="gallery__dot"
              onClick={() => {
                stopAutoplay();
                goTo(i);
              }}
            />
          ))}
        </div>
      )}

      <p className="sr-only" aria-live="polite">
        {`Imagem ${current + 1} de ${total}`}
      </p>

      {lightbox && (
        <Lightbox
          photos={items}
          index={lightboxIndex}
          onIndexChange={setLightboxIndex}
          onClose={() => setLightboxIndex(null)}
          label={`${label} — imagem ampliada`}
        />
      )}

      {caption && <p className="gallery__caption">{caption}</p>}
    </div>
  );
}
