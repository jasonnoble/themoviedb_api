export function posterUrl(
  path: string | null,
  size: "w92" | "w154" | "w185" | "w342" | "w500" | "w780" | "original",
): string | null {
  if (!path) return null;
  return `https://image.tmdb.org/t/p/${size}/${path}`;
}
