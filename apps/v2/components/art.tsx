import { Picture } from "@/components/picture";
import { imageSource } from "@/lib/media";
import type { MediaId } from "@/lib/media";

type ArtProps = {
  id: MediaId;
  alt: string;
  /** Responsive `sizes` attribute — decides how much is actually downloaded. */
  sizes?: string;
  className?: string;
  /** Set on the image that is the LCP element. */
  priority?: boolean;
  /** Override the intrinsic aspect ratio (art-directed crops). */
  ratio?: number | string;
  /** CSS object-position, e.g. "50% 30%". */
  focus?: string;
  /** Keep the full frame visible (logos, posters shown uncropped). */
  contain?: boolean;
  /** Skip the aspect-ratio box (transparent logos). */
  plain?: boolean;
};

export function Art({ id, ...props }: ArtProps) {
  return <Picture source={imageSource(id)} {...props} />;
}
