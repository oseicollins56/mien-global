"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const events = [
  { year: "1897", title: "The Asante Rebellion", type: "History" },
  { year: "1957", title: "Ghanaian Independence", type: "Culture" },
  { year: "1970s", title: "Highlife & Street Fusion", type: "Music" },
  { year: "2024", title: "MiEN Founded", type: "Now" },
];

export default function Timeline() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section className="bg-black border-t border-white/[0.04] py-24 md:py-32 px-8 md:px-16 lg:px-24" ref={ref}>
      <div className="max-w-[1440px] mx-auto">

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
          style={{ fontFamily: "'Inter', sans-serif" }}
          className="text-[9px] tracking-[0.35em] uppercase text-[#B89D52] mb-12"
        >
          Past ↔ Future
        </motion.p>

        {/* Horizontal timeline */}
        <div className="relative">
          {/* Line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-2 left-0 right-0 h-px bg-white/[0.06] origin-left"
          />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {events.map((e, i) => (
              <motion.div
                key={e.year}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.3 + i * 0.1 }}
                className="pt-8 relative"
              >
                {/* Dot */}
                <div
                  className={`absolute top-[calc(0rem-3px)] left-0 w-1.5 h-1.5 rounded-full border ${e.type === "Now" ? "border-[#B89D52] bg-[#B89D52]" : "border-white/20 bg-transparent"}`}
                />

                <p style={{ fontFamily: "'Inter', sans-serif" }} className="text-[9px] tracking-[0.25em] uppercase text-[#B89D52]/60 mb-2">
                  {e.type}
                </p>
                <p style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-2xl text-[#F8F6F2]/20 mb-1">
                  {e.year}
                </p>
                <p style={{ fontFamily: "'Playfair Display', serif" }} className="text-sm text-[#F8F6F2]/60 leading-snug">
                  {e.title}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
