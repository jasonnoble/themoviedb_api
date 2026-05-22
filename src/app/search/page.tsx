import { searchMovies } from "@/lib/tmdb";
import MovieCard from "@/components/MovieCard";

export const metadata = {
  title: "Search - Movie Phone",
};
export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  if (!q) {
    return (
      <>
        <h1 className="text-3xl font-bold">Type in a search query</h1>
      </>
    );
  }
  const data = await searchMovies(q);
  return (
    <>
      <h1 className="text-3xl font-bold">Results found for &quot;{q}&quot;</h1>
      <p className="mt-2 text-white/70">
        {data.total_results.toLocaleString()} matches
      </p>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {data.results.map((movie) => (
          <MovieCard movie={movie} key={movie.id} />
        ))}
      </div>
    </>
  );
}
