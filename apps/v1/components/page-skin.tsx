/**
 * The page-wide texture layer.
 *
 * The live site paints its textures with `background-attachment: fixed` on one
 * tall element, so the paper / cloud / sand surface runs uninterrupted from the
 * header to the footer. This reproduces that with a real fixed layer, which
 * composites once instead of repainting on scroll and also works on iOS, where
 * `background-attachment: fixed` is ignored.
 *
 * It must stay at `z-index: -1` inside an `isolation: isolate` main: at `0` it
 * would paint over in-flow text (positioned images escaped, text did not), and
 * without the isolation a negative layer would slip behind the body fill in
 * Safari.
 */
export type SkinTexture = "paper" | "sand" | "clouds" | "sky";

export function PageSkin({ texture }: { texture: SkinTexture }) {
  return <div className={`page-skin page-skin--${texture}`} aria-hidden="true" />;
}
