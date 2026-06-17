"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/99 text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 py-10 md:flex-row">
        
        <div className="text-center md:text-left">
          <h3 className="text-xl font-semibold tracking-wide">
            Niko Hienonen
          </h3>
          <p className="mt-1 text-sm text-white/60">
            Narrative & Lifestyle Video Production
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
          <Link href="/" className="text-white/70 transition hover:text-orange-400">
            Home
          </Link>
          <Link href="/video" className="text-white/70 transition hover:text-orange-400">
            Videos
          </Link>
          <Link href="/posts" className="text-white/70 transition hover:text-orange-400">
            Posts
          </Link>
        </div>

        <div className="text-center text-xs text-white/50 md:text-right">
         {new Date().getFullYear()} Niko Hienonen. All rights reserved.
        </div>
      </div>
    </footer>
  );
}