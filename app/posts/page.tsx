import Image from "next/image";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

type Video = {
  id: string;
  title: string;
  thumbnail: string;
  published: string;
  url: string;
};

async function getVideos(): Promise<Video[]> {
  const { data, error } = await supabaseAdmin
    .from("videos")
    .select("*")
    .order("published", { ascending: false })
    .limit(5);

  if (error) {
    console.error("Supabase error:", error);
    return [];
  }

  return data ?? [];
}

export default async function PostsPage() {
  const videos = await getVideos();

  return (
    <main className="min-h-screen bg-black text-white">
      <section className="relative flex min-h-[55vh] items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-500 via-purple-600 to-green-300" />
        <div className="absolute inset-0 bg-black/40" />

        <div className="relative z-10 px-6 text-center">
          <h1 className="mb-4 text-5xl font-bold md:text-7xl">
            Latest Posts
          </h1>

          <p className="mx-auto max-w-2xl text-lg text-white/90">
            Fresh content from Courageous Connections.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-10">
          <h2 className="text-4xl font-bold">Newest Uploads</h2>
          <p className="mt-3 text-gray-400">
            Updated automatically every day.
          </p>
        </div>

        {videos.length === 0 ? (
          <p className="text-gray-400">No videos found.</p>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {videos.map((video) => (
              <a
                key={video.id}
                href={video.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group overflow-hidden rounded-3xl border border-white/10 bg-zinc-900 transition hover:scale-[1.02]"
              >
                <div className="overflow-hidden">
                  <Image
                    src={video.thumbnail}
                    alt={video.title}
                    width={1280}
                    height={720}
                    loading="eager"
                    className="h-auto w-full transition duration-500 group-hover:scale-110"
                  />
                </div>

                <div className="p-6">
                  <p className="mb-2 text-sm text-orange-400">
                    {new Date(video.published).toLocaleDateString()}
                  </p>

                  <h3 className="line-clamp-2 text-xl font-semibold">
                    {video.title}
                  </h3>
                </div>
              </a>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}