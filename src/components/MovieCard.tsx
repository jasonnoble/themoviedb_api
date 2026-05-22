import type { MovieSummary } from "@/lib/tmdb";
import Image from "next/image";
import { posterUrl } from "@/lib/tmdb-image";

export default function MovieCard({
  movie,
  priority = false,
}: {
  movie: MovieSummary;
  priority?: boolean;
}) {
  const poster = posterUrl(movie.poster_path, "w342");
  return (
    <div className="rounded-lg overflow-hidden bg-white/5 ring-1 ring-white/10 flex flex-col">
      <div className="relative aspect-2/3 w-full bg-white/5">
        {poster ? (
          <Image
            src={poster}
            alt={`${movie.title} poster`}
            priority={priority}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 220px"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-xs text-white/40">
            No poster
          </div>
        )}
      </div>
      <div className="font-semibold text-sm leading-snug line-clamp-2 mt-2 px-3 py-2 flex-grow">
        {movie.title}
      </div>
      <div className="flex justify-between text-xs text-white/60 px-3 py-2">
        <span>{movie.release_date.slice(0, 4)}</span>
        <span>★ {movie.vote_average.toFixed(1)}</span>
      </div>
    </div>
  );
}
