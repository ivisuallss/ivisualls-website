/**
 * Resolves a file from /public for the current deploy base (e.g. GitHub Pages).
 * Leaves absolute external URLs unchanged.
 */
export function publicAssetUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path

  const base = import.meta.env.BASE_URL
  if (path.startsWith(base)) return path

  return `${base}${path.replace(/^\//, '')}`
}