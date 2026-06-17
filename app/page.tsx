"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white overflow-hidden">
      
      {/* HERO */}
      <section className="relative flex min-h-[85vh] items-center justify-center overflow-hidden bg-black">
        
        {/* animated grid */}
        <div className="absolute inset-0 grid-clean" />
        <div className="absolute inset-0 bg-radial-fade" />

        {/* floating blobs */}
        <div className="absolute top-[-20%] left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-orange-500/20 blur-[140px] animate-pulse" />
        <div className="absolute bottom-[-30%] right-[-10%] h-[500px] w-[500px] rounded-full bg-purple-600/20 blur-[160px]" />

        {/* content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-4xl px-6 text-center"
        >
          <h1 className="mb-6 text-5xl font-bold md:text-7xl">
            Cinematic Storytelling
          </h1>

          <p className="mx-auto mb-8 max-w-2xl text-lg text-white/70 md:text-xl">
            Narrative & lifestyle video production crafted with precision, emotion, and rhythm.
          </p>

          <div className="flex justify-center gap-4">
            <Link
              href="/posts"
              className="rounded-xl bg-white px-8 py-3 font-semibold text-black transition hover:scale-105 hover:bg-orange-500 hover:text-white"
            >
              My latest Posts
            </Link>

            <Link
              href="/video"
              className="rounded-xl border border-white/20 px-8 py-3 text-white transition hover:border-orange-400 hover:text-orange-400"
            >
              Watch Videos
            </Link>
          </div>
        </motion.div>
      </section>

      {/* PORTFOLIO SECTION */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="grid items-center gap-12 md:grid-cols-2">
          
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-6 text-4xl font-bold">The Portfolio</h2>

            <p className="text-gray-300 mb-4">
              My production work is defined by two primary pillars, each requiring a different creative focus:
            </p>

            <p className="text-gray-300 mb-4">
              <strong>Narrative & Interview Production:</strong> Here, the focus is on the craft of capturing the moment. I prioritize authentic composition, intentional lighting, and clean audio to create an immersive environment where the subject’s voice takes center stage. My goal is to capture genuine, human-centric stories that feel cinematic and grounded.
            </p>

            <p className="text-gray-300 mb-4">
              <strong>Lifestyle & Educational Content:</strong>  In these conversational and self-filmed projects, I lean into the edit. By utilizing precise pacing, rhythmic cutting, and deliberate visual choices, I transform educational insights and well-being content into dynamic, high-retention experiences that resonate on a personal level.
            </p>

            <Link href="/video" className="text-orange-400 hover:text-orange-300">
              Explore full video library →
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex justify-center"
          >
            <div className="overflow-hidden rounded-3xl border border-white/10 bg-zinc-900 shadow-2xl hover:scale-[1.02] transition">
              <Image
                src="/face.jpg"
                alt="Profile Picture"
                width={450}
                height={550}
                className="h-auto w-full object-cover"
                priority
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* NEW SECTION: HIGHLIGHTS */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-10 text-3xl font-bold"
        >
          What I Create
        </motion.h2>

        <div className="grid gap-6 md:grid-cols-3">
          
          {[
            {
              title: "Cinematic Interviews",
              desc: "Emotion-driven storytelling with professional lighting and sound."
            },
            {
              title: "Lifestyle Content",
              desc: "High-retention educational and personal development videos."
            },
            {
              title: "Creative Editing",
              desc: "Rhythm-based cuts, pacing control, and visual storytelling."
            }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md hover:bg-white/10 transition"
            >
              <h3 className="mb-2 text-xl font-semibold">{item.title}</h3>
              <p className="text-sm text-white/60">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}