"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useRef } from "react";

export default function SearchBar() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const initial = pathname === "/search" ? (params.get("q") ?? "") : "";
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    debounceRef.current = null;
    debounceRef.current = setTimeout(() => {
      const searchQuery = event.target.value.trim();
      if (searchQuery === "" && pathname === "/search") {
        router.replace("/search");
      } else if (searchQuery !== "") {
        router.replace("/search?q=" + encodeURIComponent(searchQuery));
      }
    }, 250);
  }

  return (
    <form role="search" onSubmit={(e) => e.preventDefault()}>
      <input
        key={`${pathname}:`}
        type="search"
        defaultValue={initial}
        onChange={handleChange}
        placeholder="Search movies..."
        aria-label="Search movies"
        className="w-full rounded-md bg-white/10 px-3 py-2 text-sm text-white placeholder:text-white/50 outline-none ring-1 ring-white/10 focus:ring-amber-400/60"
      />
    </form>
  );
}
