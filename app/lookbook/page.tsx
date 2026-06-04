"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const shots = [
  { image: "https://mi-en.vercel.app/assets/team/team-1.jpg", caption: "The Display Collection — 2024", aspect: "portrait" },
  { image: "https://mi-en.vercel.app/assets/hero/home.jpg", caption: "Identity. Accra, Ghana", aspect: "landscape" },
  { image: "https://mi-en.vercel.app/assets/team/team-6.jpg", caption: "The Retro Capsule — Form Study", aspect: "portrait" },
  { image: "https://mi-en.vercel.app/assets/team/team-1.jpg", caption: "Overshirt Series — Editorial", aspect: "square" },
  { image: "https://mi-en.vercel.app/assets/team/team-6.jpg", caption: "Light Study I", aspect: "portrait" },
  { image: "https://mi-en.vercel.app/assets/hero/home.jpg", caption: "The Collective", aspect: "landscape" },
];

function Shot({ shot, index }: { shot: typeof shots[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const [hovered, setHovered] = useState(false);

  const aspectClass = shot.aspect === "portrait" ? "aspect-[3/4]" : shot.aspect === "landscape" ? "aspect-[4/3]" : "aspect-square";

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1.1, delay: index * 0.05 }}
      className={`relative overflow-hidden group cursor-pointer ${aspectClass}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        className={`absolute inset-0 bg-cover bg-center transition-transform duration-1000 ${hovered ? "scale-105" : "scale-100"}`}
        style={{ backgroundImage: `url('${shot.image}')` }}
      />
      <div className={`absolute inset-0 transition-colors duration-500 ${hovered ? "bg-black/20" : "bg-black/10"}`} />
      <motion.div
        initial={false}
        animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 10 }}
        transition={{ duration: 0.3 }}
        className="absolute bottom-4 left-4"
      >
        <p style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-[#F8F6F2]/80 text-sm italic">
          {shot.caption}
        </p>
      </motion.div>
    </motion.div>
  );
}

export default function LookbookPage() {
  return (
    <div className="bg-black min-h-screen pt-28">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="mb-20"
        >
          <p style={{ fontFamily: "'Inter', sans-serif" }} className="text-xs tracking-[0.3em] uppercase text-[#B89D52] mb-4">
            Lookbook
          </p>
          <h1 style={{ fontFamily: "'Playfair Display', serif" }} className="text-4xl md:text-6xl font-light text-[#F8F6F2] mb-4">
            The Image as Archive
          </h1>
          <p style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-[#F8F6F2]/40 text-xl max-w-lg">
            Fashion photography as cultural documentation. Each frame a testimony.
          </p>
        </motion.div>

        {/* Masonry-style grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4 pb-32">
          {shots.map((shot, i) => (
            <div key={i} className="break-inside-avoid">
              <Shot shot={shot} index={i} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
