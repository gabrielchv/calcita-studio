"use client";

import { useCallback, useEffect, useRef } from "react";
import { imageSource } from "@/lib/media";
import type { Photo } from "@/content/site";

type LightboxProps = {
  photos: Photo[];
  /** Open image index, or null when the lightbox is closed. */
  index: number | null;
  onIndexChange: (index: number) => void;
  onClose: () => void;
  label: string;
};

/**
 * Fullscreen image viewer, modelled on the Elementor lightbox the live site
 * uses: an 80% black overlay, the image contained in the viewport, prev/next
 * zones on the sides and a close button. It shows the photograph alone — no
 * caption and no counter — with the position still announced to screen readers.
 * Opens on click, `Esc` closes, arrow keys step through the group. The live site
 * groups its lightbox by carousel, so the same happens here: navigation never
 * leaves the carousel (or about-page row) you clicked.
 */
export function Lightbox({ photos, index, onIndexChange, onClose, label }: LightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);

  // Keep the latest callback without re-binding the dialog listeners (and
  // without releasing the scroll lock on every parent render).
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  const open = index !== null;
  const total = photos.length;
  const current = Math.min(Math.max(index ?? 0, 0), Math.max(0, total - 1));
  const photo = photos[current];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      returnFocus.current = document.activeElement as HTMLElement | null;
      dialog.showModal();
      document.body.style.overflow = "hidden";
      closeRef.current?.focus();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Escape and the backdrop close natively; finish the bookkeeping here.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      document.body.style.overflow = "";
      const target = returnFocus.current;
      returnFocus.current = null;
      if (target && document.contains(target)) target.focus();
      onCloseRef.current();
    };

    dialog.addEventListener("close", handleClose);
    return () => {
      dialog.removeEventListener("close", handleClose);
      document.body.style.overflow = "";
    };
  }, []);

  const go = useCallback(
    (delta: number) => {
      if (total < 2) return;
      onIndexChange((current + delta + total) % total);
    },
    [current, total, onIndexChange],
  );

  return (
    <dialog
      ref={dialogRef}
      className="lightbox"
      aria-label={label}
      onClick={(event) => {
        // Clicks on the overlay around the image close, as on the live site.
        if (event.target === event.currentTarget) dialogRef.current?.close();
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") {
          event.preventDefault();
          go(1);
        }
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          go(-1);
        }
      }}
    >
      {open && photo ? (
        <>
          <button
            ref={closeRef}
            type="button"
            className="lightbox__close"
            aria-label="Fechar (Esc)"
            onClick={() => dialogRef.current?.close()}
          >
            <span aria-hidden="true">✕</span>
          </button>

          {total > 1 && (
            <>
              <button
                type="button"
                className="lightbox__arrow lightbox__arrow--prev"
                aria-label="Imagem anterior"
                onClick={() => go(-1)}
              >
                <span aria-hidden="true">‹</span>
              </button>
              <button
                type="button"
                className="lightbox__arrow lightbox__arrow--next"
                aria-label="Próxima imagem"
                onClick={() => go(1)}
              >
                <span aria-hidden="true">›</span>
              </button>
            </>
          )}

          <LightboxPicture photo={photo} />

          {/* No visible caption or counter: the viewer shows only the image.
              The image's alt still names it and this live region keeps the
              position available to screen readers. */}
          <p className="sr-only" aria-live="polite">
            {`Imagem ${current + 1} de ${total}`}
          </p>
        </>
      ) : null}
    </dialog>
  );
}

function LightboxPicture({ photo }: { photo: Photo }) {
  const source = imageSource(photo.id);

  return (
    <picture className="lightbox__picture">
      <source type="image/avif" srcSet={source.avif} sizes="(max-width: 720px) 96vw, 92vw" />
      <source type="image/webp" srcSet={source.webp} sizes="(max-width: 720px) 96vw, 92vw" />
      <img
        src={source.fallback}
        alt={photo.alt}
        width={source.width}
        height={source.height}
        decoding="async"
      />
    </picture>
  );
}
