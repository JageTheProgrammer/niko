"use client";

import { Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

type LocalVideo = {
  id: string;
  title: string;
  src: string;
};

const mainVideos: LocalVideo[] = [
  {
    id: "1",
    title: "I tell you about freedom and sports",
    src: "https://qpqbarztsvvdjdpexggm.supabase.co/storage/v1/object/public/videos/video1.mp4",
  },
  {
    id: "2",
    title: "I made an animation for a client (funny)",
    src: "https://qpqbarztsvvdjdpexggm.supabase.co/storage/v1/object/public/videos/video2.mp4",
  },
];

const narrativeVideos: LocalVideo[] = [
  {
    id: "3",
    title: "Interview at the street",
    src: "https://qpqbarztsvvdjdpexggm.supabase.co/storage/v1/object/public/videos/video4.mp4",
  },
  {
    id: "4",
    title: "Monk sits for an interview",
    src: "https://qpqbarztsvvdjdpexggm.supabase.co/storage/v1/object/public/videos/video5.mp4",
  },
  {
    id: "5",
    title: "Energy optimization challenge",
    src: "https://qpqbarztsvvdjdpexggm.supabase.co/storage/v1/object/public/videos/video3.mp4",
  },
];

function VideoCard({ video }: { video: LocalVideo }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isVertical, setIsVertical] = useState(false);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    const detect = () => setIsVertical(el.videoHeight > el.videoWidth);

    el.addEventListener("loadedmetadata", detect);
    return () => el.removeEventListener("loadedmetadata", detect);
  }, []);

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
      className="group overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md hover:border-orange-400/40"
    >
      <div className="relative h-[260px] flex items-center justify-center bg-black overflow-hidden">

        {/* blurred cinematic background */}
        <video
          src={video.src}
          muted
          loop
          className="absolute inset-0 h-full w-full object-cover blur-xl scale-110 opacity-40"
        />

        {/* main video */}
        <video
          ref={videoRef}
          src={video.src}
          controls
          muted
          loop
          className={`relative z-10 max-h-full max-w-full ${
            isVertical ? "h-full w-auto" : "w-full h-auto"
          } object-contain`}
        />

        {/* hover play glow */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition pointer-events-none z-20">
          <div className="rounded-full bg-black/60 border border-orange-400/40 p-3">
            <Play className="text-orange-400" />
          </div>
        </div>
      </div>

      <div className="p-4">
        <h3 className="text-sm font-medium text-white group-hover:text-orange-300 transition">
          {video.title}
        </h3>
      </div>
    </motion.div>
  );
}

export default function VideosPage() {
  return (
    <main className="min-h-screen bg-black text-white overflow-hidden">

      {/* HERO */}
      <section className="relative flex h-[55vh] items-center justify-center overflow-hidden">

        {/* cinematic background system (same as home) */}
        <div className="absolute inset-0 grid-clean" />
        <div className="absolute inset-0 bg-radial-fade" />

        {/* floating blobs */}
        <div className="absolute top-[-20%] left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-orange-500/20 blur-[140px] animate-pulse" />
        <div className="absolute bottom-[-30%] right-[-10%] h-[500px] w-[500px] rounded-full bg-purple-600/20 blur-[160px]" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center px-6"
        >
          <h1 className="mb-4 text-5xl font-bold md:text-7xl">
            Videos
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-white/70">
            Cinematic production library & narrative work
          </p>
        </motion.div>
      </section>

      {/* FEATURED */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-2xl font-semibold mb-6"
        >
          Featured Videos
        </motion.h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {mainVideos.map((v, i) => (
            <motion.div
              key={v.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <VideoCard video={v} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* NARRATIVE */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-2xl font-semibold"
        >
          Narrative & Interview Production
        </motion.h2>

        <p className="text-sm text-white/50 mt-1 mb-6">
          Documentary-style storytelling and interview content
        </p>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {narrativeVideos.map((v, i) => (
            <motion.div
              key={v.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <VideoCard video={v} />
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}