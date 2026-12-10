/**
 * Resolves a public asset path (e.g. "/images/x.jpg") against Vite's base URL.
 * Locally the base is "/", so this is a no-op. On GitHub Pages the base is
 * "/Luminalearn_web/", so the path becomes "/Luminalearn_web/images/x.jpg".
 */
export function assetUrl(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;
}
