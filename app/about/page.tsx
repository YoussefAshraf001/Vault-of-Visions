"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { toast } from "react-toastify";
import { Orbitron } from "next/font/google";

const orbitron = Orbitron({ subsets: ["latin"], weight: ["400", "700"] });

interface Game {
  id: number;
  name: string;
}

export default function Home() {
  const [games, setGames] = useState<Game[]>([]);

  useEffect(() => {
    async function fetchGames() {
      try {
        const res = await fetch(
          `https://api.rawg.io/api/games?key=${
            process.env.NEXT_PUBLIC_RAWG_API_KEY
          }&page_size=50&page=${Math.floor(Math.random() * 10) + 1}`
        );
        const data = await res.json();
        setGames(data.results);
        toast.success("Games are loaded");
      } catch {
        toast.error("Failed to load game names.");
      }
    }

    fetchGames();
    const interval = setInterval(fetchGames, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className={`relative flex flex-col items-center justify-center min-h-screen overflow-hidden bg-black text-white ${orbitron.className}`}
    >
      {/* Background text flow */}
      <div className="absolute inset-0 overflow-hidden">
        {games.map((game, i) => {
          const fromLeft = Math.random() > 0.5;
          const startX = fromLeft ? "-10vw" : "110vw";
          const endX = fromLeft ? "110vw" : "-10vw";
          const randomY = Math.random() * 100; // % of viewport height
          const duration = 10 + Math.random() * 6;
          const delay = Math.random() * 4;

          return (
            <motion.span
              key={game.id + "-" + i}
              className="absolute text-xs sm:text-sm text-blue-400/60 font-semibold whitespace-nowrap drop-shadow-[0_0_6px_#3b82f6]"
              style={{ top: `${randomY}vh` }}
              initial={{ opacity: 0, x: startX }}
              animate={{
                opacity: [0, 1, 1, 0],
                x: [startX, endX],
              }}
              transition={{
                duration,
                ease: "easeInOut",
                delay,
                repeat: Infinity,
              }}
            >
              {game.name}
            </motion.span>
          );
        })}
      </div>

      {/* Mask for readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/30 to-black/80 pointer-events-none" />

      {/* Center content */}
      <motion.div
        className="z-10 text-center px-6"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
      >
        <h1 className="text-5xl sm:text-6xl font-bold mb-4 text-blue-400 drop-shadow-[0_0_10px_#3b82f6]">
          Game Capture Archive
        </h1>
        <p className="text-gray-300 mb-8 max-w-xl mx-auto leading-relaxed">
          Explore my collection of in-game screenshots — curated from hundreds
          of worlds, captured one frame at a time.
        </p>
        <Link
          href="/gallery"
          className="px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold transition"
        >
          Enter Gallery
        </Link>
      </motion.div>
    </div>
  );
}
