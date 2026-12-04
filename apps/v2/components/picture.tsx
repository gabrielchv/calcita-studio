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
 * Pure and client-safe: callers pass a serialisable `PictureSource`, so no
 * image manifest has to ship in the client bundle.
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
        // Transparent marks and contained art must not sit on a sampled matte.
        backgroundColor:
          plain || contain || source.tier === "logo" ? undefined : source.color,
        backgroundImage:
          plain || contain || source.tier === "logo" ? undefined : `url("${source.blur}")`,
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
