/**
 * The page-wide texture layer.
 *
 * The live site paints its textures with `background-attachment: fixed` on one
 * tall element, so the paper/cloud/sand surface is continuous for the whole
 * page and never gives way to the cream body. A fixed layer reproduces that
 * exactly, but composites once instead of repainting on scroll, and behaves the
 * same on iOS (which ignores `fixed` backgrounds).
 */
export type SkinTexture = "paper" | "sand" | "clouds" | "sky";

export function PageSkin({ texture }: { texture: SkinTexture }) {
  return <div className={`page-skin page-skin--${texture}`} aria-hidden="true" />;
}
