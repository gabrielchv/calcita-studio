"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Picture } from "@/components/picture";
import type { PictureSource } from "@/lib/media";

export type GalleryItem = {
  src: PictureSource;
  alt: string;
  wide?: boolean;
};

export function Gallery({ items }: { items: GalleryItem[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const open = useCallback((i: number, el: HTMLButtonElement) => {
    triggerRef.current = el;
    setIndex(i);
    setZoom(false);
    setIsOpen(true);
  }, []);

  // Native <dialog> gives us Escape handling, top-layer painting and a focus trap.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      dialog.showModal();
      document.body.style.overflow = "hidden";
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => {
      setIsOpen(false);
      document.body.style.overflow = "";
      triggerRef.current?.focus();
    };
    dialog.addEventListener("close", onClose);
    return () => {
      dialog.removeEventListener("close", onClose);
      document.body.style.overflow = "";
    };
  }, []);

  const move = useCallback(
    (delta: number) => {
      setZoom(false);
      setIndex((current) => (current + delta + items.length) % items.length);
    },
    [items.length],
  );

  const item = items[index];

  return (
    <>
      <div className="case-gallery">
        {items.map((entry, i) => (
          <button
            key={`${entry.alt}-${i}`}
            type="button"
            className="case-gallery__item"
            data-span={entry.wide ? "12" : "6"}
            onClick={(event) => open(i, event.currentTarget)}
            aria-label={`Ampliar imagem ${i + 1} de ${items.length}: ${entry.alt}`}
          >
            <Picture source={entry.src} alt={entry.alt} sizes="(max-width: 860px) 92vw, 46vw" />
            <span aria-hidden="true">Ampliar ↗</span>
          </button>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label="Galeria do projeto"
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") {
            event.preventDefault();
            move(1);
          }
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            move(-1);
          }
        }}
      >
        {item ? (
          <div className="lightbox__frame">
            <div
              className="lightbox__stage"
              data-zoom={zoom}
              onClick={() => setZoom((z) => !z)}
              style={{ backgroundImage: `url("${item.src.blur}")` }}
            >
              <picture>
                <source type="image/avif" srcSet={item.src.avif} sizes="94vw" />
                <source type="image/webp" srcSet={item.src.webp} sizes="94vw" />
                <img
                  src={item.src.fallback}
                  alt={item.alt}
                  width={item.src.width}
                  height={item.src.height}
                  decoding="async"
                />
              </picture>
            </div>

            <div className="lightbox__bar">
              <p className="lightbox__caption">
                {item.alt}
                <span className="lightbox__count">
                  {" "}
                  — {index + 1} / {items.length}
                </span>
              </p>

              <div className="lightbox__controls">
                <button
                  type="button"
                  className="lightbox__btn"
                  onClick={() => move(-1)}
                  aria-label="Imagem anterior"
                >
                  ←
                </button>
                <button
                  type="button"
                  className="lightbox__btn"
                  onClick={() => setZoom((z) => !z)}
                  aria-label={zoom ? "Diminuir zoom" : "Ver no tamanho original"}
                >
                  {zoom ? "−" : "+"}
                </button>
                <button
                  type="button"
                  className="lightbox__btn"
                  onClick={() => move(1)}
                  aria-label="Próxima imagem"
                >
                  →
                </button>
                <button
                  type="button"
                  className="lightbox__btn"
                  onClick={() => dialogRef.current?.close()}
                  aria-label="Fechar galeria"
                >
                  ✕
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
