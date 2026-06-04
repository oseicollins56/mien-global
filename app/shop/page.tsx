"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";

const products = [
  {
    id: "technical-overshirt",
    name: "Technical Overshirt",
    collection: "The Overshirt Series",
    price: 185,
    story: "A technical garment reborn. Each overshirt carries the weight of artisanal tradition reimagined through contemporary silhouette.",
    inspiration: "Craft & Labor",
    edition: "50 pieces worldwide",
    status: "Archive",
    image: "https://mi-en.vercel.app/assets/team/team-1.jpg",
  },
  {
    id: "everyday-tee",
    name: "Everyday Tee",
    collection: "The Display Collection",
    price: 45,
    story: "A foundation piece. Worn as a canvas for identity and expression. Crafted from premium Ghanaian-sourced cotton.",
    inspiration: "Urban Identity",
    edition: "100 pieces worldwide",
    status: "Limited Release",
    image: "https://mi-en.vercel.app/assets/team/team-6.jpg",
  },
  {
    id: "cargo-pant",
    name: "Cargo Pant",
    collection: "The Display Collection",
    price: 120,
    story: "Utility reimagined. Each pocket a purpose, each seam a story of the streets that shaped us.",
    inspiration: "Street Culture",
    edition: "100 pieces worldwide",
    status: "Limited Release",
    image: "https://mi-en.vercel.app/assets/hero/home.jpg",
  },
];

const filters = ["All", "Limited Release", "Archive"];

function ProductCard({ product, index }: { product: typeof products[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, delay: index * 0.1 }}
      className="group"
    >
      {/* Image */}
      <Link href={`/shop/${product.id}`} className="block">
        <div className="relative aspect-[3/4] overflow-hidden mb-5">
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
            style={{ backgroundImage: `url('${product.image}')` }}
          />
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-500" />

          {/* Status badge */}
          <div className="absolute top-4 left-4">
            <span
              style={{ fontFamily: "'Inter', sans-serif" }}
              className="text-[10px] tracking-[0.25em] uppercase text-[#B89D52] bg-black/80 px-3 py-1.5"
            >
              {product.status}
            </span>
          </div>

          {/* Hover: story */}
          <div className="absolute inset-0 flex items-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-t from-black/80">
            <div>
              <p style={{ fontFamily: "'Inter', sans-serif" }} className="text-[10px] tracking-widest uppercase text-[#B89D52] mb-2">
                {product.inspiration}
              </p>
              <p style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-[#F8F6F2]/80 text-sm leading-relaxed">
                {product.story}
              </p>
            </div>
          </div>
        </div>
      </Link>

      {/* Info */}
      <div>
        <p style={{ fontFamily: "'Inter', sans-serif" }} className="text-[10px] tracking-[0.2em] uppercase text-[#B89D52] mb-1">
          {product.collection}
        </p>
        <div className="flex items-center justify-between mb-1">
          <h3 style={{ fontFamily: "'Playfair Display', serif" }} className="text-lg text-[#F8F6F2]">
            {product.name}
          </h3>
          <span style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-[#F8F6F2]/60 text-lg">
            ${product.price}
          </span>
        </div>
        <p style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-[#F8F6F2]/25 text-sm italic">
          {product.edition}
        </p>
      </div>
    </motion.div>
  );
}

export default function ShopPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const filtered = activeFilter === "All" ? products : products.filter((p) => p.status === activeFilter);

  return (
    <div className="bg-black min-h-screen pt-28">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{ fontFamily: "'Inter', sans-serif" }}
            className="text-xs tracking-[0.3em] uppercase text-[#B89D52] mb-4"
          >
            Shop
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            style={{ fontFamily: "'Playfair Display', serif" }}
            className="text-4xl md:text-6xl font-light text-[#F8F6F2] mb-4"
          >
            Collectible Pieces
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-[#F8F6F2]/40 text-xl"
          >
            Not just clothing. Cultural artifacts in limited supply.
          </motion.p>
        </div>

        {/* Filters */}
        <div className="flex gap-6 mb-12 border-b border-white/5 pb-6">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              style={{ fontFamily: "'Inter', sans-serif" }}
              className={`text-xs tracking-[0.2em] uppercase transition-colors ${
                activeFilter === f ? "text-[#B89D52]" : "text-[#F8F6F2]/30 hover:text-[#F8F6F2]"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Products */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-32">
          {filtered.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
