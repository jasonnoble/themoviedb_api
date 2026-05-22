import "server-only";

export type MovieSummary = {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
  vote_count: number;
};

export type PagedResponse<T> = {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
};
export async function getTrendingMovies(): Promise<
  PagedResponse<MovieSummary>
> {
  const tmdbApiToken = process.env.TMDB_READ_ACCESS_TOKEN;
  if (!tmdbApiToken) {
    throw new Error("TMDB_READ_ACCESS_TOKEN is not set");
  }
  const res = await fetch("https://api.themoviedb.org/3/trending/movie/week", {
    headers: { Authorization: `Bearer ${tmdbApiToken}` },
  });
  if (!res.ok) {
    throw new Error(
      `Failed to fetch trending movies. ${res.status}: ${res.statusText}`,
    );
  }
  const data = (await res.json()) as PagedResponse<MovieSummary>;
  return data;
}

export async function searchMovies(
  query: string,
): Promise<PagedResponse<MovieSummary>> {
  const url = new URL("https://api.themoviedb.org/3/search/movie");
  url.searchParams.set("query", query);
  const tmdbApiToken = process.env.TMDB_READ_ACCESS_TOKEN;
  if (!tmdbApiToken) {
    throw new Error("TMDB_READ_ACCESS_TOKEN is not set");
  }
  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${tmdbApiToken}` },
  });
  if (!res.ok) {
    throw new Error(
      `Failed to search movies. ${res.status}: ${res.statusText}`,
    );
  }
  const data = (await res.json()) as PagedResponse<MovieSummary>;
  return data;
}
