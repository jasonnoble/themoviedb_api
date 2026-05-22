import { getTrendingMovies } from "@/lib/tmdb";
import MovieCard from "@/components/MovieCard";

export default async function Home() {
  const trendingMovies = await getTrendingMovies();
  return (
    <>
      <h1 className="text-3xl font-bold">Movie Phone</h1>
      <p className="mt-2 text-white/70">The place you call on to see movies</p>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {trendingMovies.results.map((movie, index) => (
          <MovieCard movie={movie} key={movie.id} priority={index === 0} />
        ))}
      </div>
    </>
  );
}
