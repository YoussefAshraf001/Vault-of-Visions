"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import { ClipLoader } from "react-spinners";

interface Folder {
  name: string;
  path: string;
  thumbnail?: string | null;
}

export default function GalleryPage() {
  const [folders, setFolders] = useState<Folder[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchFolders() {
      try {
        const res = await fetch("/api/gallery");
        const data = await res.json();
        console.log(data);

        if (data.error) {
          toast.error(data.details || data.error);
          setFolders([]);
        } else if (Array.isArray(data)) {
          setFolders(data);
        } else {
          setFolders([]);
        }
      } catch (err: any) {
        toast.error(err.message || "Failed to fetch folders");
        setFolders([]);
      } finally {
        setLoading(false);
      }
    }

    fetchFolders();
  }, []);

  return (
    <section className="min-h-screen bg-[#0a0a0a] text-white px-10 py-20">
      <h1 className="text-5xl font-bold mb-10 text-center">Game Gallery</h1>

      {loading ? (
        <div className="flex justify-center items-center min-h-[200px]">
          <ClipLoader color="#3b82f6" size={50} />
        </div>
      ) : folders.length === 0 ? (
        <p className="text-center text-gray-400">
          No folders found in your Cloudinary account.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {folders.map((folder, i) => (
            <motion.div
              key={folder.path}
              className="group relative bg-white/5 rounded-xl overflow-hidden hover:bg-white/10 transition"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              {folder.thumbnail ? (
                <img
                  src={folder.thumbnail}
                  alt={folder.name}
                  className="w-full h-48 object-cover rounded-t-xl"
                />
              ) : (
                <div className="flex items-center justify-center h-48 bg-black/40 border-b border-white/10">
                  <span className="text-gray-400">No Poster</span>
                </div>
              )}

              <div className="p-4 text-center">
                <h2 className="text-lg font-semibold group-hover:text-blue-400 transition">
                  {folder.name}
                </h2>
                <Link
                  href={`/gallery/${encodeURIComponent(folder.path)}`}
                  className="text-blue-400 hover:text-blue-300 text-sm transition"
                >
                  View Screenshots →
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </section>
  );
}
