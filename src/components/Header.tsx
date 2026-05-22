import Link from "next/link";
import { Suspense } from "react";
import SearchBar from "@/components/SearchBar";

export default function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-black/60 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center gap-6 px-4 py-3">
        <Link href="/" className="shrink-0 text-xl font-bold tracking-tight">
          Movie Phone
        </Link>
        <div className="flex-1">
          <Suspense fallback={<div className="h-9 rounded-md bg-white/5" />}>
            <SearchBar />
          </Suspense>
        </div>
        <Link
          href="/favorites"
          className="shrink-0 text-sm text-white/80 hover:text-white"
        >
          Favorites
        </Link>
      </div>
    </header>
  );
}
