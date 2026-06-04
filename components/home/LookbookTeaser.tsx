"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";

export default function LookbookTeaser() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section className="bg-[#050505] py-28 md:py-40 px-8 md:px-16 lg:px-24" ref={ref}>
      <div className="max-w-[1440px] mx-auto">

        <div className="grid md:grid-cols-2 gap-4 items-stretch">

          {/* Large image — left */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden aspect-[3/4]"
          >
            <div
              className="absolute inset-0 bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: "url('https://mi-en.vercel.app/assets/team/team-1.jpg')" }}
            />
            <div className="absolute inset-0 bg-black/10" />
          </motion.div>

          {/* Right: stacked */}
          <div className="flex flex-col gap-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden aspect-square"
            >
              <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: "url('https://mi-en.vercel.app/assets/team/team-6.jpg')" }}
              />
              <div className="absolute inset-0 bg-black/10" />
            </motion.div>

            {/* Text card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="flex-1 border border-white/[0.06] p-8 md:p-10 flex flex-col justify-between min-h-[180px]"
            >
              <div>
                <p style={{ fontFamily: "'Inter', sans-serif" }} className="text-[9px] tracking-[0.3em] uppercase text-[#B89D52] mb-3">
                  Lookbook
                </p>
                <h3 style={{ fontFamily: "'Playfair Display', serif" }} className="text-2xl font-light text-[#F8F6F2]">
                  The image as archive.
                </h3>
              </div>
              <Link
                href="/lookbook"
                style={{ fontFamily: "'Inter', sans-serif" }}
                className="text-[10px] tracking-[0.3em] uppercase text-[#F8F6F2]/30 hover:text-[#B89D52] transition-colors self-start"
              >
                View Lookbook →
              </Link>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
