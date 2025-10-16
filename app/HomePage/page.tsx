"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { IoGameController } from "react-icons/io5";

export default function Home() {
  return (
    <section className="relative h-screen flex items-center justify-between overflow-hidden bg-[#0a0a0a] text-white px-10">
      {/* === Background === */}
      <div className="absolute inset-0">
        <Image
          src="/hero-bg.jpg"
          alt=""
          fill
          className="object-cover "
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent" />
      </div>

      {/* === Left content === */}
      <div className="relative z-10 max-w-xl lg:left-12">
        <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight leading-tight uppercase">
          Capture <br /> Your Every <br /> Moment
        </h1>
        <p className="mt-6 text-gray-400 text-lg">
          Capturing all those unique seconds in an instant.
        </p>

        <div className="mt-10 flex gap-4">
          <Link
            href="/gallery"
            className="px-6 py-3 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition"
          >
            Begin Journey
          </Link>
          <button className="flex items-center gap-2 px-6 py-3 border border-white/50 rounded-full text-white hover:bg-white/10 transition">
            <IoGameController />
            Playing Now?
          </button>
        </div>
      </div>

      {/* === Right Polaroid stack === */}
      <div className="relative hidden lg:flex flex-col items-center justify-center z-10">
        {/* Base style for all frames */}
        {[
          {
            src: "/p1.jpg",
            className:
              "absolute right-[500px] top-[360px] w-[500px] h-[500px] rotate-[10deg] z-30",
            delay: 0,
          },
          {
            src: "/hq720.jpg",
            className:
              "absolute right-[80px] top-[-210px] w-[500px] h-[400px] z-20",
            delay: 0.2,
          },
          {
            src: "/nPRqMcmVB5py4Fnk4pi6Gn-1200-80.jpg",
            className:
              "absolute right-[20px] top-[-210px] w-[500px] h-[400px] rotate-[0deg] z-10",
            delay: 0.4,
          },
        ].map(({ src, className, delay }, i) => (
          <motion.div
            key={i}
            className={`polaroid-frame ${className}`}
            initial={{ opacity: 0, y: 100, rotate: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay }}
          >
            <Image src={src!} alt={``} fill className="object-cover" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
