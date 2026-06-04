"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = videoRef.current;
    if (v) { v.play().catch(() => {}); }
  }, []);

  return (
    <section className="relative h-screen min-h-[700px] overflow-hidden">

      {/* ── BACKGROUND ─────────────────────────────── */}
      <div className="absolute inset-0">
        {/* Hero image — full opacity, dark overlay does the dimming */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('https://mi-en.vercel.app/assets/hero/home.jpg')" }}
        />

        {/* Video on top — more visible now */}
        <video
          ref={videoRef}
          src="https://mi-en.vercel.app/assets/team/team-video-1.mov"
          autoPlay muted loop playsInline
          className="absolute inset-0 w-full h-full object-cover"
          onError={(e) => { (e.currentTarget as HTMLVideoElement).style.display = "none"; }}
        />

        {/* Cinematic gradient — heavy at top/bottom, lighter mid */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/30 to-black/85" />
        {/* Left vignette */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent" />
      </div>

      {/* ── CONTENT ────────────────────────────────── */}
      <div className="relative z-10 h-full flex flex-col justify-end pb-20 md:pb-28 px-8 md:px-16 lg:px-24 max-w-[1440px] mx-auto">

        {/* Top-right: edition tag */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 1 }}
          className="absolute top-28 right-8 md:right-16 hidden md:block text-right"
        >
          <p
            style={{ fontFamily: "'Inter', sans-serif", writingMode: "vertical-rl", letterSpacing: "0.25em" }}
            className="text-[9px] uppercase text-[#F8F6F2]/25"
          >
            Accra · Ghana · Est. 2024
          </p>
        </motion.div>

        {/* Main text block — bottom-left */}
        <div className="max-w-2xl">

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4 }}
            style={{ fontFamily: "'Inter', sans-serif" }}
            className="text-[#B89D52] text-[10px] tracking-[0.4em] uppercase mb-6"
          >
            Limited Pieces · True Stories
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            style={{ fontFamily: "'Playfair Display', serif" }}
            className="text-6xl md:text-7xl lg:text-[90px] font-light text-[#F8F6F2] leading-[1.0] tracking-tight mb-4"
          >
            History<br />
            Worn<br />
            <em className="italic text-[#B89D52]">Differently.</em>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.1 }}
            className="flex items-center gap-6 mt-10"
          >
            <Link
              href="/collections"
              style={{ fontFamily: "'Inter', sans-serif" }}
              className="bg-[#B89D52] text-black px-8 py-3.5 text-[10px] tracking-[0.35em] uppercase hover:bg-[#F8F6F2] transition-colors duration-300"
            >
              Explore Collection
            </Link>
            <Link
              href="/about"
              style={{ fontFamily: "'Inter', sans-serif" }}
              className="text-[#F8F6F2]/40 hover:text-[#F8F6F2] text-[10px] tracking-[0.3em] uppercase transition-colors duration-300"
            >
              Our Story
            </Link>
          </motion.div>
        </div>

        {/* Bottom-right: scroll line */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-10 right-8 md:right-16 flex flex-col items-center gap-3"
        >
          <motion.div
            animate={{ scaleY: [0.6, 1, 0.6] }}
            transition={{ repeat: Infinity, duration: 2.4, ease: "easeInOut" }}
            className="w-px h-12 bg-[#F8F6F2]/20 origin-top"
          />
          <span
            style={{ fontFamily: "'Inter', sans-serif", writingMode: "vertical-rl", letterSpacing: "0.2em" }}
            className="text-[8px] uppercase text-[#F8F6F2]/20"
          >
            Scroll
          </span>
        </motion.div>
      </div>
    </section>
  );
}
