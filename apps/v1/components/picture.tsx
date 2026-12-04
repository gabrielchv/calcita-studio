import type { PictureSource } from "@/lib/media";

type PictureProps = {
  source: PictureSource;
  alt: string;
  sizes?: string;
  className?: string;
  priority?: boolean;
  ratio?: number | string;
  focus?: string;
  contain?: boolean;
  plain?: boolean;
};

/**
 * Presentational `<picture>` with AVIF → WebP → fallback.
 *
 * Deliberately no blur or colour placeholder: the box reserves its aspect ratio
 * from the manifest, so nothing shifts, and the photograph simply appears over
 * the page background. Alt text is hidden from sighted users while an image
 * loads (`.art img { color: transparent }`), so a half-loaded grid never reads
 * as a wall of file names.
 */
export function Picture({
  source,
  alt,
  sizes = "100vw",
  className = "",
  priority = false,
  ratio,
  focus,
  contain = false,
  plain = false,
}: PictureProps) {
  const aspect = ratio ?? source.ratio;

  return (
    <div
      className={["art", contain ? "art--contain" : "", plain ? "art--plain" : "", className]
        .filter(Boolean)
        .join(" ")}
      style={{
        aspectRatio: plain ? undefined : String(aspect),
        ...(focus ? ({ "--art-focus": focus } as React.CSSProperties) : {}),
      }}
    >
      <picture>
        <source type="image/avif" srcSet={source.avif} sizes={sizes} />
        <source type="image/webp" srcSet={source.webp} sizes={sizes} />
        <img
          src={source.fallback}
          alt={alt}
          width={source.width}
          height={source.height}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding={priority ? "sync" : "async"}
        />
      </picture>
    </div>
  );
}
