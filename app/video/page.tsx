"use client";

import { Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type LocalVideo = {
  id: string;
  title: string;
  src: string;
};

const mainVideos: LocalVideo[] = [
  { id: "1", title: "Terveellinen elämäntapa ja salilla käynti keskiössä puhe", src: "https://qpqbarztsvvdjdpexggm.supabase.co/storage/v1/object/public/videos/video1.mp4" },
  { id: "2", title: "Marketing kehittelypäivä part x+1 UPD v2", src: "https://qpqbarztsvvdjdpexggm.supabase.co/storage/v1/object/public/videos/video2.mp4" },
  { id: "3", title: "Energian optimoinnin kanssa haasteita mulla klippi", src: "https://qpqbarztsvvdjdpexggm.supabase.co/storage/v1/object/public/videos/video3.mp4" },
];

const narrativeVideos: LocalVideo[] = [
  { id: "4", title: "Interview at the street", src: "https://qpqbarztsvvdjdpexggm.supabase.co/storage/v1/object/public/videos/video4.mp4" },
  { id: "5", title: "Monk sits for an interview", src: "https://qpqbarztsvvdjdpexggm.supabase.co/storage/v1/object/public/videos/video5.mp4" },
];

function VideoCard({ video }: { video: LocalVideo }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isVertical, setIsVertical] = useState(false);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    const detect = () => {
      setIsVertical(el.videoHeight > el.videoWidth);
    };

    el.addEventListener("loadedmetadata", detect);
    return () => el.removeEventListener("loadedmetadata", detect);
  }, []);

  return (
    <div className="group overflow-hidden rounded-2xl border border-white/10 bg-zinc-900">
      
      {/* FIXED MEDIA CONTAINER (IMPORTANT) */}
      <div className="relative h-[260px] bg-black flex items-center justify-center overflow-hidden">

        {/* background fill (nice UI trick like TikTok/IG) */}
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

        {/* hover icon */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 transition group-hover:opacity-100 pointer-events-none z-20">
          <div className="rounded-full bg-black/60 p-3">
            <Play className="text-orange-400" />
          </div>
        </div>
      </div>

      {/* TITLE */}
      <div className="p-4">
        <h3 className="text-sm font-medium text-white">{video.title}</h3>
      </div>
    </div>
  );
}

export default function VideosPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      {/* HERO */}
      <section className="relative flex h-[55vh] items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-500 via-purple-600 to-green-300" />
        <div className="absolute inset-0 bg-black/40" />

        <div className="relative z-10 text-center px-6">
          <h1 className="mb-4 text-5xl font-bold md:text-7xl">Videos</h1>
          <p className="mx-auto max-w-2xl text-lg text-white/90">Local media production library</p>
        </div>
      </section>

      {/* MAIN VIDEOS */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-2xl font-semibold mb-6">Featured Videos</h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {mainVideos.map((v) => (
            <VideoCard key={v.id} video={v} />
          ))}
        </div>
      </section>

      {/* NARRATIVE */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <h2 className="text-2xl font-semibold">
          Narrative & Interview production
        </h2>

        <p className="text-sm text-gray-400 mt-1 mb-6">
          Documentary-style storytelling and interview content
        </p>

        <div className="grid gap-6 md:grid-cols-2">
          {narrativeVideos.map((v) => (
            <VideoCard key={v.id} video={v} />
          ))}
        </div>
      </section>
    </main>
  );
}