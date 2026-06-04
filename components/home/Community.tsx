"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";

const members = [
  { role: "Musician", image: "https://mi-en.vercel.app/assets/team/team-1.jpg" },
  { role: "Creative Director", image: "https://mi-en.vercel.app/assets/team/team-6.jpg" },
  { role: "Photographer", image: "https://mi-en.vercel.app/assets/hero/home.jpg" },
  { role: "Visual Artist", image: "https://mi-en.vercel.app/assets/team/team-1.jpg" },
];

export default function Community() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section className="bg-black py-28 md:py-40 px-8 md:px-16 lg:px-24" ref={ref}>
      <div className="max-w-[1440px] mx-auto">

        <div className="flex items-end justify-between mb-14">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9 }}
            style={{ fontFamily: "'Playfair Display', serif" }}
            className="text-3xl md:text-4xl font-light text-[#F8F6F2]"
          >
            The Collective
          </motion.h2>
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            <Link
              href="/community"
              style={{ fontFamily: "'Inter', sans-serif" }}
              className="text-[10px] tracking-[0.25em] uppercase text-[#F8F6F2]/30 hover:text-[#B89D52] transition-colors"
            >
              Meet the House →
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {members.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden aspect-[3/4]"
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-[1.04]"
                style={{ backgroundImage: `url('${m.image}')` }}
              />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-500" />
              <div className="absolute bottom-4 left-4">
                <p style={{ fontFamily: "'Inter', sans-serif" }} className="text-[9px] tracking-[0.25em] uppercase text-[#B89D52]">
                  {m.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="flex gap-8 mt-10"
        >
          {[
            { label: "Instagram", href: "https://www.instagram.com/mienglobal" },
            { label: "TikTok", href: "https://vt.tiktok.com/ZSxTcmFyw/" },
            { label: "YouTube", href: "https://youtube.com/@mienglobal" },
          ].map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              style={{ fontFamily: "'Inter', sans-serif" }}
              className="text-[10px] tracking-[0.25em] uppercase text-[#F8F6F2]/20 hover:text-[#B89D52] transition-colors"
            >
              {s.label}
            </a>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
