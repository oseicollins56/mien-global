"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";

const collections = [
  {
    name: "The Display Collection",
    tag: "100 pieces",
    status: "Inaugural",
    image: "https://mi-en.vercel.app/assets/team/team-1.jpg",
  },
  {
    name: "The Retro Capsule",
    tag: "75 pieces",
    status: "Limited Release",
    image: "https://mi-en.vercel.app/assets/team/team-6.jpg",
  },
  {
    name: "The Overshirt Series",
    tag: "50 pieces",
    status: "Archive",
    image: "https://mi-en.vercel.app/assets/hero/home.jpg",
  },
];

export default function FeaturedCollection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section className="bg-[#050505] py-28 md:py-40 px-8 md:px-16 lg:px-24" ref={ref}>
      <div className="max-w-[1440px] mx-auto">

        {/* Header */}
        <div className="flex items-end justify-between mb-14">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9 }}
            style={{ fontFamily: "'Playfair Display', serif" }}
            className="text-3xl md:text-4xl font-light text-[#F8F6F2]"
          >
            Collections
          </motion.h2>
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            <Link
              href="/collections"
              style={{ fontFamily: "'Inter', sans-serif" }}
              className="text-[10px] tracking-[0.25em] uppercase text-[#F8F6F2]/30 hover:text-[#B89D52] transition-colors"
            >
              View All →
            </Link>
          </motion.div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {collections.map((col, i) => (
            <motion.div
              key={col.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="group cursor-pointer"
            >
              <Link href="/collections">
                {/* Image */}
                <div className="relative overflow-hidden aspect-[3/4]">
                  <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    style={{ backgroundImage: `url('${col.image}')` }}
                  />
                  {/* gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                  {/* Status badge */}
                  <div className="absolute top-4 left-4">
                    <span
                      style={{ fontFamily: "'Inter', sans-serif" }}
                      className="text-[9px] tracking-[0.3em] uppercase text-[#B89D52]"
                    >
                      {col.status}
                    </span>
                  </div>

                  {/* Bottom info inside image */}
                  <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                    <h3
                      style={{ fontFamily: "'Playfair Display', serif" }}
                      className="text-[#F8F6F2] text-lg font-light leading-snug"
                    >
                      {col.name}
                    </h3>
                    <span
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                      className="text-[#F8F6F2]/40 text-sm italic whitespace-nowrap ml-4"
                    >
                      {col.tag}
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
