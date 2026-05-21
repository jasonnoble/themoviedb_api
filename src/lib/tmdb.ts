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

export type TrendingResponse = {
  page: number;
  results: MovieSummary[];
  total_pages: number;
  total_results: number;
};
export async function getTrendingMovies(): Promise<TrendingResponse> {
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
  const data = (await res.json()) as TrendingResponse;
  return data;
}
