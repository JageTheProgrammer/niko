"use client";

import Image from "next/image";
import { motion } from "framer-motion";

type Video = {
  id: string;
  title: string;
  thumbnail: string;
  published: string;
  url: string;
};

export default function PostsClient({ videos }: { videos: Video[] }) {
  return (
    <main className="min-h-screen bg-black text-white overflow-hidden">

      {/* HERO */}
      <section className="relative flex min-h-[55vh] items-center justify-center overflow-hidden">

        <div className="absolute inset-0 grid-clean" />
        <div className="absolute inset-0 bg-radial-fade" />

        <div className="absolute top-[-25%] left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-orange-500/20 blur-[140px] animate-pulse" />
        <div className="absolute bottom-[-35%] right-[-10%] h-[520px] w-[520px] rounded-full bg-purple-600/20 blur-[160px]" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center px-6"
        >
          <h1 className="mb-4 text-5xl font-bold md:text-7xl">
            Latest Posts
          </h1>

          <p className="mx-auto max-w-2xl text-lg text-white/70">
            Fresh cinematic content and updates from the production library.
          </p>
        </motion.div>
      </section>

      {/* GRID */}
      <section className="mx-auto max-w-7xl px-6 py-20">

        <h2 className="text-4xl font-bold mb-10">Newest Uploads</h2>

        {videos.length === 0 ? (
          <p className="text-white/50">No videos found.</p>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

            {videos.map((video, i) => (
              <motion.a
                key={video.id}
                href={video.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="group overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md hover:border-orange-400/40 transition"
              >
                <div className="overflow-hidden relative">
                  <Image
                    src={video.thumbnail}
                    alt={video.title}
                    width={1280}
                    height={720}
                    className="w-full transition duration-500 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition" />
                </div>

                <div className="p-6">
                  <p className="text-sm text-orange-400 mb-2">
                    {new Date(video.published).toLocaleDateString()}
                  </p>

                  <h3 className="text-xl font-semibold group-hover:text-orange-300 transition">
                    {video.title}
                  </h3>
                </div>
              </motion.a>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}