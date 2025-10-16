"use client";

import React from "react";
import { RiCameraLensFill } from "react-icons/ri";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-sm bg-black/10 border-b border-white/10">
      <div className="flex items-center justify-between px-10 py-4">
        {/* Logo + Brand */}
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="relative">
            <RiCameraLensFill
              size={34}
              className="text-white transition-transform duration-500 group-hover:rotate-180"
            />
            <div className="absolute inset-0 blur-xl bg-blue-500/20 opacity-0 group-hover:opacity-100 transition-all duration-700" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-white group-hover:text-blue-400 transition-colors duration-300">
            Vaults of Visions
          </h1>
        </div>

        {/* Menu / Placeholder for now */}
        <div className="flex items-center gap-6 text-sm text-gray-300 font-medium">
          <a href="#gallery" className="hover:text-white transition-colors">
            Gallery
          </a>
          <a href="#about" className="hover:text-white transition-colors">
            About
          </a>
          <a href="#contact" className="hover:text-white transition-colors">
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}
