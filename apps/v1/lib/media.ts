import media from "@/content/media.json";

export type MediaId = keyof typeof media;

export type MediaEntry = {
  id: MediaId;
  tier: "art" | "photo" | "texture" | "logo";
  width: number;
  height: number;
  ratio: number;
  widths: number[];
  blur: string;
  color: string;
  original: number;
  served: number;
};

const registry = media as unknown as Record<string, MediaEntry>;

export function getMedia(id: MediaId): MediaEntry {
  const entry = registry[id];
  if (!entry) throw new Error(`Unknown media id: ${String(id)}`);
  return entry;
}

export type PictureSource = {
  avif: string;
  webp: string;
  fallback: string;
  width: number;
  height: number;
  ratio: number;
  blur: string;
  color: string;
  tier: MediaEntry["tier"];
};

/** Serializable image data — safe to pass across the server/client boundary. */
export function imageSource(id: MediaId): PictureSource {
  const entry = getMedia(id);
  const build = (format: "avif" | "webp") =>
    entry.widths.map((w) => `/media/${entry.id}/${entry.id}-${w}.${format} ${w}w`).join(", ");

  return {
    avif: build("avif"),
    webp: build("webp"),
    fallback: `/media/${entry.id}/${entry.id}-${entry.widths.at(-1)}.webp`,
    width: entry.width,
    height: entry.height,
    ratio: entry.ratio,
    blur: entry.blur,
    color: entry.color,
    tier: entry.tier,
  };
}

export function formatBytes(n: number): string {
  return n >= 1024 * 1024 ? `${(n / 1024 / 1024).toFixed(1)} MB` : `${Math.round(n / 1024)} KB`;
}

/** True when the asset is flat-colour artwork (poster, sticker sheet, type lockup). */
export function isArtwork(id: MediaId): boolean {
  return getMedia(id).tier === "art";
}
