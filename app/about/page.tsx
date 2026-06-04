"use client";

import { useRef, type ReactNode } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";

const values = [
  {
    num: "01",
    title: "Story First",
    body: "No collection launches without a story. The research comes before the sketch. The history before the fabric.",
  },
  {
    num: "02",
    title: "Radical Limitation",
    body: "We will never mass produce. Scarcity is not a marketing tactic — it is a commitment to meaning over volume.",
  },
  {
    num: "03",
    title: "African Authorship",
    body: "This is not African-inspired. This is African-authored. Built in Ghana, shaped by its history, sold to the world.",
  },
  {
    num: "04",
    title: "The Collectible Standard",
    body: "Every MiEN piece should age like a document. Worn, washed, lived in — and still carrying its story decades later.",
  },
];

function Section({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function AboutPage() {
  return (
    <div className="bg-black min-h-screen pt-24">
      {/* Hero */}
      <div className="relative h-[70vh] min-h-[500px] flex items-end overflow-hidden mb-32">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://mi-en.vercel.app/assets/hero/home.jpg')",
            opacity: 0.3,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
        <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12 pb-16 w-full">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            style={{ fontFamily: "'Inter', sans-serif" }}
            className="text-xs tracking-[0.3em] uppercase text-[#B89D52] mb-4"
          >
            About MiEN
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            style={{ fontFamily: "'Playfair Display', serif" }}
            className="text-5xl md:text-7xl font-light text-[#F8F6F2] leading-tight max-w-3xl"
          >
            A House Built
            <br />
            <em className="italic text-[#B89D52]">on Memory.</em>
          </motion.h1>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        {/* Origin */}
        <Section className="grid md:grid-cols-2 gap-16 mb-32">
          <div>
            <p style={{ fontFamily: "'Inter', sans-serif" }} className="text-xs tracking-[0.3em] uppercase text-[#B89D52] mb-6">
              Origin
            </p>
            <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-3xl md:text-4xl font-light text-[#F8F6F2] mb-6 leading-snug">
              The Name Holds Everything
            </h2>
            <p style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-[#F8F6F2]/60 text-xl leading-relaxed mb-6">
              MiEN comes from <em>Mmienu</em> — the Twi word for Two. Not because we make two things. But because we believe nothing exists without its opposite.
            </p>
            <p style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-[#F8F6F2]/40 text-lg leading-relaxed">
              Past and Future. Tradition and Innovation. History and Modernity. Art and Street Culture. MiEN lives in the space between.
            </p>
          </div>
          <div className="relative aspect-[3/4] overflow-hidden">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: "url('https://mi-en.vercel.app/assets/team/team-1.jpg')" }}
            />
            <div className="absolute inset-0 bg-black/20" />
          </div>
        </Section>

        {/* Mission */}
        <Section className="mb-32 text-center max-w-3xl mx-auto">
          <div className="w-12 h-px bg-[#B89D52] mx-auto mb-10" />
          <p style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-3xl md:text-4xl text-[#F8F6F2] font-light leading-relaxed italic">
            &ldquo;We don&apos;t make clothes. We make documents. Each garment is an archive of the story that inspired it — worn into the future.&rdquo;
          </p>
          <div className="w-12 h-px bg-[#B89D52] mx-auto mt-10" />
        </Section>

        {/* Values */}
        <Section className="mb-32">
          <p style={{ fontFamily: "'Inter', sans-serif" }} className="text-xs tracking-[0.3em] uppercase text-[#B89D52] mb-12">
            What We Stand For
          </p>
          <div className="grid md:grid-cols-2 gap-10">
            {values.map((v, i) => (
              <motion.div
                key={v.num}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: i * 0.1 }}
                className="border border-white/5 p-8 hover:border-[#B89D52]/20 transition-colors duration-500"
              >
                <p style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-[#B89D52]/40 text-2xl mb-4">{v.num}</p>
                <h3 style={{ fontFamily: "'Playfair Display', serif" }} className="text-xl text-[#F8F6F2] mb-4">{v.title}</h3>
                <p style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-[#F8F6F2]/40 text-base leading-relaxed">{v.body}</p>
              </motion.div>
            ))}
          </div>
        </Section>

        {/* CTA */}
        <Section className="mb-32 pb-16 border-t border-white/5 pt-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <h3 style={{ fontFamily: "'Playfair Display', serif" }} className="text-2xl md:text-3xl text-[#F8F6F2] mb-2">
              Discover the Collection
            </h3>
            <p style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-[#F8F6F2]/40 text-lg">
              Limited pieces. Real stories. Available now.
            </p>
          </div>
          <Link
            href="/collections"
            style={{ fontFamily: "'Inter', sans-serif" }}
            className="border border-[#B89D52] text-[#B89D52] hover:bg-[#B89D52] hover:text-black px-10 py-4 text-xs tracking-[0.3em] uppercase transition-all duration-300 whitespace-nowrap"
          >
            Explore Collections
          </Link>
        </Section>
      </div>
    </div>
  );
}
