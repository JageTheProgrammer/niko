"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [hovered, setHovered] = useState<string | null>(null);

  const links = [
    { name: "Posts", href: "/posts", hoverText: "Hmmmm" },
    { name: "Video", href: "/video", hoverText: "Cool" },
    { name: "Donations", href: "https://ko-fi.com/courageousconnections", hoverText: "Really?" },
  ];

  return (
    <nav className="fixed left-1/2 top-5 z-50 w-[95%] max-w-5xl -translate-x-1/2">
      <div className="flex h-16 items-center justify-between rounded-2xl border border-white/10 bg-black/70 px-6 shadow-2xl backdrop-blur-xl">
        <Link href="/" className="flex items-center">
          <Image
            src="/logo.png"
            alt="Logo"
            width={40}
            height={40}
            className="h-10 w-auto"
            priority
          />
        </Link>

        <div className="flex items-center gap-8">
          {links.map((link) => (
            <div
              key={link.name}
              className="relative flex flex-col items-center"
              onMouseEnter={() => setHovered(link.name)}
              onMouseLeave={() => setHovered(null)}
            >
              <Link
                href={link.href}
                className="text-white transition-all duration-200 hover:text-orange-400"
              >
                {link.name}
              </Link>

              <div
                className={`absolute top-full mt-3 whitespace-nowrap rounded-xl border border-white/10 bg-zinc-900/95 px-3 py-1 text-sm text-white shadow-xl backdrop-blur-md transition-all duration-200 ${
                  hovered === link.name
                    ? "translate-y-0 opacity-100"
                    : "pointer-events-none -translate-y-2 opacity-0"
                }`}
              >
                {link.hoverText}
              </div>
            </div>
          ))}
        </div>
      </div>
    </nav>
  );
}