"use client";

import { useState, use } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

const products: Record<string, {
  name: string; collection: string; price: number; story: string;
  inspiration: string; edition: string; status: string; image: string; sizes: string[];
}> = {
  "technical-overshirt": {
    name: "Technical Overshirt",
    collection: "The Overshirt Series",
    price: 185,
    story: "A technical garment reborn. Each overshirt carries the weight of artisanal tradition reimagined through contemporary silhouette. This piece draws from the legacy of skilled craftspeople across West Africa who built garments to last generations.",
    inspiration: "Craft & Labor",
    edition: "50 pieces worldwide",
    status: "Archive",
    image: "https://mi-en.vercel.app/assets/team/team-1.jpg",
    sizes: ["XS", "S", "M", "L", "XL"],
  },
  "everyday-tee": {
    name: "Everyday Tee",
    collection: "The Display Collection",
    price: 45,
    story: "A foundation piece. Worn as a canvas for identity and expression. Crafted from premium Ghanaian-sourced cotton, the Everyday Tee is the starting point for every MiEN outfit and every personal narrative.",
    inspiration: "Urban Identity",
    edition: "100 pieces worldwide",
    status: "Limited Release",
    image: "https://mi-en.vercel.app/assets/team/team-6.jpg",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
  },
  "cargo-pant": {
    name: "Cargo Pant",
    collection: "The Display Collection",
    price: 120,
    story: "Utility reimagined. Each pocket a purpose, each seam a story of the streets that shaped us. The Cargo Pant exists at the intersection of function and philosophy.",
    inspiration: "Street Culture",
    edition: "100 pieces worldwide",
    status: "Limited Release",
    image: "https://mi-en.vercel.app/assets/hero/home.jpg",
    sizes: ["28", "30", "32", "34", "36"],
  },
};

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const product = products[id] || products["everyday-tee"];
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    if (!selectedSize) return;
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="bg-black min-h-screen pt-24">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-16">
        {/* Breadcrumb */}
        <div className="flex gap-3 text-xs tracking-widest uppercase mb-12 text-[#F8F6F2]/20" style={{ fontFamily: "'Inter', sans-serif" }}>
          <Link href="/shop" className="hover:text-[#B89D52] transition-colors">Shop</Link>
          <span>/</span>
          <span className="text-[#F8F6F2]/40">{product.name}</span>
        </div>

        <div className="grid md:grid-cols-2 gap-16 lg:gap-24">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9 }}
            className="relative aspect-[3/4] overflow-hidden"
          >
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url('${product.image}')` }}
            />
            <div className="absolute inset-0 bg-black/10" />
            <div className="absolute top-6 left-6">
              <span
                style={{ fontFamily: "'Inter', sans-serif" }}
                className="text-[10px] tracking-[0.25em] uppercase text-[#B89D52] bg-black/80 px-3 py-1.5"
              >
                {product.status}
              </span>
            </div>
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9 }}
            className="flex flex-col justify-center"
          >
            <p style={{ fontFamily: "'Inter', sans-serif" }} className="text-xs tracking-[0.25em] uppercase text-[#B89D52] mb-2">
              {product.collection}
            </p>
            <h1 style={{ fontFamily: "'Playfair Display', serif" }} className="text-3xl md:text-4xl text-[#F8F6F2] mb-2">
              {product.name}
            </h1>
            <p style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-2xl text-[#F8F6F2]/60 mb-8">
              ${product.price}
            </p>

            {/* Story */}
            <div className="mb-8 pb-8 border-b border-white/5">
              <p style={{ fontFamily: "'Inter', sans-serif" }} className="text-[10px] tracking-widest uppercase text-[#F8F6F2]/20 mb-3">
                The Story
              </p>
              <p style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-[#F8F6F2]/60 text-lg leading-relaxed">
                {product.story}
              </p>
            </div>

            {/* Details */}
            <div className="grid grid-cols-2 gap-6 mb-8 pb-8 border-b border-white/5">
              <div>
                <p style={{ fontFamily: "'Inter', sans-serif" }} className="text-[10px] tracking-widest uppercase text-[#F8F6F2]/20 mb-1">Inspiration</p>
                <p style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-[#F8F6F2]/50 italic">{product.inspiration}</p>
              </div>
              <div>
                <p style={{ fontFamily: "'Inter', sans-serif" }} className="text-[10px] tracking-widest uppercase text-[#F8F6F2]/20 mb-1">Edition</p>
                <p style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-[#F8F6F2]/50 italic">{product.edition}</p>
              </div>
            </div>

            {/* Size selection */}
            <div className="mb-8">
              <p style={{ fontFamily: "'Inter', sans-serif" }} className="text-[10px] tracking-widest uppercase text-[#F8F6F2]/20 mb-4">
                Select Size
              </p>
              <div className="flex flex-wrap gap-3">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    style={{ fontFamily: "'Inter', sans-serif" }}
                    className={`px-4 py-2 text-xs tracking-widest uppercase border transition-all duration-300 ${
                      selectedSize === size
                        ? "border-[#B89D52] text-[#B89D52]"
                        : "border-white/10 text-[#F8F6F2]/40 hover:border-white/30 hover:text-[#F8F6F2]"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Add to cart */}
            <button
              onClick={handleAdd}
              disabled={!selectedSize}
              style={{ fontFamily: "'Inter', sans-serif" }}
              className={`w-full py-4 text-xs tracking-[0.3em] uppercase transition-all duration-300 ${
                added
                  ? "bg-[#B89D52]/20 border border-[#B89D52]/50 text-[#B89D52]"
                  : selectedSize
                  ? "bg-[#B89D52] text-black hover:bg-[#B89D52]/80"
                  : "border border-white/10 text-[#F8F6F2]/20 cursor-not-allowed"
              }`}
            >
              {added ? "Added to Cart" : selectedSize ? "Add to Cart" : "Select a Size"}
            </button>

            <p style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-center text-[#F8F6F2]/20 text-sm mt-4 italic">
              Once gone, this piece will not return.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
