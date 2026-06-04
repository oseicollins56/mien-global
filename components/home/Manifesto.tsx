"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function Manifesto() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="bg-black py-28 md:py-40 px-8 md:px-16 lg:px-24" ref={ref}>
      <div className="max-w-[1440px] mx-auto">

        <div className="grid md:grid-cols-[1fr_auto] gap-16 items-end">

          {/* Left: statement */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              style={{ fontFamily: "'Playfair Display', serif" }}
              className="text-4xl md:text-5xl lg:text-6xl font-light text-[#F8F6F2] leading-[1.1] mb-3"
            >
              We don&apos;t make clothes.
            </motion.h2>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              style={{ fontFamily: "'Playfair Display', serif" }}
              className="text-4xl md:text-5xl lg:text-6xl font-light text-[#B89D52] leading-[1.1] italic"
            >
              We preserve stories.
            </motion.h2>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="w-16 h-px bg-[#B89D52] mt-10 origin-left"
            />
          </div>

          {/* Right: one-liner */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.9, delay: 0.6 }}
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-[#F8F6F2]/40 text-lg md:text-xl max-w-xs text-right hidden md:block italic"
          >
            Every collection begins with a story.<br />
            Every piece becomes a conversation.
          </motion.p>
        </div>

        {/* Duality row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.7 }}
          className="mt-16 pt-10 border-t border-white/[0.06] flex flex-wrap gap-x-10 gap-y-4"
        >
          {["Past & Future", "Tradition & Innovation", "Art & Street Culture", "Accra · Ghana"].map((item) => (
            <span
              key={item}
              style={{ fontFamily: "'Inter', sans-serif" }}
              className="text-[10px] tracking-[0.25em] uppercase text-[#F8F6F2]/20"
            >
              {item}
            </span>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
