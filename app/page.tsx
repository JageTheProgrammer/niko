import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-500 via-purple-600 to-green-300" />
       
        <div className="absolute inset-0 bg-black/40" />

        <div className="relative z-10 max-w-4xl px-6 text-center">
          <h1 className="mb-6 text-5xl font-bold md:text-7xl">
            Welcome to My Website
          </h1>

          <p className="mx-auto mb-8 max-w-2xl text-lg text-white/90 md:text-xl">
            Explore my portfolio of narrative and lifestyle video production work,
          </p>

          <Link href="/posts" className="rounded-xl bg-white px-8 py-3 font-semibold text-black transition hover:scale-105 hover:bg-orange-400 hover:text-white">
            My latest Posts
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <h2 className="mb-6 text-4xl font-bold">The Portfolio</h2>

            <p className="mb-4 text-gray-300">
              My production work is defined by two primary pillars, each requiring a different creative focus:
            </p>

            <p className="mb-4 text-gray-300">
             <strong>Narrative & Interview Production:</strong> Here, the focus is on the craft of capturing the moment. I prioritize authentic composition, intentional lighting, and clean audio to create an immersive environment where the subject’s voice takes center stage. My goal is to capture genuine, human-centric stories that feel cinematic and grounded.
            </p>

            <p className="mb-4 text-gray-300">
             <strong>Lifestyle & Educational Storytelling:</strong> In these conversational and self-filmed projects, I lean into the edit. By utilizing precise pacing, rhythmic cutting, and deliberate visual choices, I transform educational insights and well-being content into dynamic, high-retention experiences that resonate on a personal level.
            </p>

            <p className="mb-4 text-gray-300">
              Ready to see how I translate these goals into reality? Head over to my <a href="/video" className="text-orange-400 hover:text-orange-300">Videos</a> page to explore my latest projects.
            </p>
          </div>

          <div className="flex justify-center">
            <div className="overflow-hidden rounded-3xl border border-white/10 bg-zinc-900 shadow-2xl">
              <Image
                src="/face.jpg"
                alt="Profile Picture"
                width={450}
                height={550}
                className="h-auto w-full object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}