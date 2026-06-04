"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";

const collections = [
  {
    slug: "display",
    name: "THE DISPLAY COLLECTION",
    inspiration: "Urban Identity & Self-Expression",
    story: "Inspired by the coded language of street art and the artists who turned public walls into galleries of resistance. The Display Collection asks: what does it mean to be seen in a city that wasn't built for you?",
    year: "2024",
    pieces: 100,
    status: "Limited Release",
    image: "https://mi-en.vercel.app/assets/team/team-1.jpg",
  },
  {
    slug: "retro",
    name: "THE RETRO CAPSULE",
    inspiration: "Architectural Minimalism & African Modernism",
    story: "Drawn from the bold Modernist structures built across Africa in the 1960s—when a continent dared to imagine its own future. Every seam deliberate. Every void intentional.",
    year: "2024",
    pieces: 75,
    status: "Limited Release",
    image: "https://mi-en.vercel.app/assets/team/team-6.jpg",
  },
  {
    slug: "overshirt",
    name: "THE OVERSHIRT SERIES",
    inspiration: "Craft, Labor & Technical Mastery",
    story: "A meditation on the hands that build things. The Overshirt Series honors the skilled labor and artisanal tradition at the root of all great fashion.",
    year: "2024",
    pieces: 50,
    status: "Archive",
    image: "https://mi-en.vercel.app/assets/hero/home.jpg",
  },
];

function CollectionCard({ col, index }: { col: typeof collections[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1, delay: index * 0.1 }}
      className="group grid md:grid-cols-2 gap-0 border border-white/5 hover:border-[#B89D52]/30 transition-colors duration-500"
    >
      {/* Image */}
      <div className={`relative aspect-[4/5] overflow-hidden ${index % 2 !== 0 ? "md:order-2" : ""}`}>
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-103"
          style={{ backgroundImage: `url('${col.image}')` }}
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute top-6 left-6">
          <span
            style={{ fontFamily: "'Inter', sans-serif" }}
            className="text-[10px] tracking-[0.25em] uppercase text-[#B89D52] bg-black/80 px-3 py-1.5"
          >
            {col.status}
          </span>
        </div>
      </div>

      {/* Info */}
      <div className={`flex flex-col justify-center p-10 md:p-16 ${index % 2 !== 0 ? "md:order-1" : ""}`}>
        <p
          style={{ fontFamily: "'Inter', sans-serif" }}
          className="text-xs tracking-[0.25em] uppercase text-[#B89D52] mb-4"
        >
          {col.inspiration}
        </p>
        <h2
          style={{ fontFamily: "'Playfair Display', serif" }}
          className="text-2xl md:text-3xl text-[#F8F6F2] mb-6 leading-snug"
        >
          {col.name}
        </h2>
        <p
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
          className="text-[#F8F6F2]/50 text-lg leading-relaxed mb-8"
        >
          {col.story}
        </p>
        <div className="flex items-center gap-6 mb-10">
          <div>
            <p style={{ fontFamily: "'Inter', sans-serif" }} className="text-[10px] tracking-widest uppercase text-[#F8F6F2]/20 mb-1">Release</p>
            <p style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-[#F8F6F2]/60 italic">{col.year}</p>
          </div>
          <div className="w-px h-8 bg-white/10" />
          <div>
            <p style={{ fontFamily: "'Inter', sans-serif" }} className="text-[10px] tracking-widest uppercase text-[#F8F6F2]/20 mb-1">Edition</p>
            <p style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-[#F8F6F2]/60 italic">{col.pieces} pieces</p>
          </div>
        </div>
        <Link
          href={`/shop`}
          className="self-start border border-[#B89D52] text-[#B89D52] hover:bg-[#B89D52] hover:text-black px-8 py-3 text-xs tracking-[0.3em] uppercase transition-all duration-300"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          View Pieces
        </Link>
      </div>
    </motion.div>
  );
}

export default function CollectionsPage() {
  return (
    <div className="bg-black min-h-screen pt-28">
      {/* Header */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 mb-20">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          style={{ fontFamily: "'Inter', sans-serif" }}
          className="text-xs tracking-[0.3em] uppercase text-[#B89D52] mb-4"
        >
          Collections
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          style={{ fontFamily: "'Playfair Display', serif" }}
          className="text-4xl md:text-6xl font-light text-[#F8F6F2] mb-6"
        >
          Each release, a document.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
          className="text-[#F8F6F2]/40 text-xl max-w-xl"
        >
          Every MiEN collection is rooted in a real story. A cultural moment. A forgotten chapter.
        </motion.p>
      </div>

      {/* Collections */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 space-y-6 pb-32">
        {collections.map((col, i) => (
          <CollectionCard key={col.slug} col={col} index={i} />
        ))}
      </div>
    </div>
  );
}
