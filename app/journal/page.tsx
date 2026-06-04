"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";

const articles = [
  {
    slug: "yaa-asantewaa-and-the-politics-of-dress",
    category: "History",
    title: "Yaa Asantewaa and the Politics of Dress",
    excerpt: "How a queen's choice of garment became an act of war. The untold sartorial history of the Asante Rebellion of 1900.",
    date: "March 2024",
    readTime: "7 min read",
    image: "https://mi-en.vercel.app/assets/team/team-1.jpg",
    featured: true,
  },
  {
    slug: "accra-streets-the-new-fashion-capitals",
    category: "Culture",
    title: "Accra Streets: The New Fashion Capitals",
    excerpt: "Why the world's most interesting fashion is no longer in Paris, Milan, or New York — it's moving south.",
    date: "February 2024",
    readTime: "5 min read",
    image: "https://mi-en.vercel.app/assets/team/team-6.jpg",
    featured: false,
  },
  {
    slug: "the-philosophy-of-two",
    category: "Design",
    title: "The Philosophy of Two",
    excerpt: "Why MiEN is built on duality. Exploring the Twi concept of Mmienu and how it shapes every design decision we make.",
    date: "January 2024",
    readTime: "4 min read",
    image: "https://mi-en.vercel.app/assets/hero/home.jpg",
    featured: false,
  },
  {
    slug: "kente-and-contemporary-silhouette",
    category: "Art",
    title: "Kente and the Contemporary Silhouette",
    excerpt: "From royal ceremony to runways — the geometric logic of Kente weaving and its influence on modern cut-and-sew.",
    date: "December 2023",
    readTime: "6 min read",
    image: "https://mi-en.vercel.app/assets/team/team-1.jpg",
    featured: false,
  },
  {
    slug: "afrobeats-and-the-dressed-body",
    category: "Music",
    title: "Afrobeats and the Dressed Body",
    excerpt: "Music changes how people move. Movement changes how people dress. Tracing the feedback loop between sound and style.",
    date: "November 2023",
    readTime: "5 min read",
    image: "https://mi-en.vercel.app/assets/team/team-6.jpg",
    featured: false,
  },
];

function ArticleCard({ article, index }: { article: typeof articles[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, delay: index * 0.1 }}
      className="group border-b border-white/5 pb-10"
    >
      <Link href={`/journal/${article.slug}`} className="grid md:grid-cols-3 gap-8 items-start">
        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
            style={{ backgroundImage: `url('${article.image}')` }}
          />
          <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-500" />
        </div>

        {/* Text */}
        <div className="md:col-span-2 flex flex-col justify-center">
          <div className="flex items-center gap-4 mb-4">
            <span
              style={{ fontFamily: "'Inter', sans-serif" }}
              className="text-[10px] tracking-[0.25em] uppercase text-[#B89D52]"
            >
              {article.category}
            </span>
            <span className="w-1 h-1 rounded-full bg-white/20" />
            <span
              style={{ fontFamily: "'Inter', sans-serif" }}
              className="text-[10px] tracking-widest text-[#F8F6F2]/20"
            >
              {article.date}
            </span>
            <span className="w-1 h-1 rounded-full bg-white/20" />
            <span
              style={{ fontFamily: "'Inter', sans-serif" }}
              className="text-[10px] tracking-widest text-[#F8F6F2]/20"
            >
              {article.readTime}
            </span>
          </div>
          <h2
            style={{ fontFamily: "'Playfair Display', serif" }}
            className="text-2xl md:text-3xl text-[#F8F6F2] mb-4 group-hover:text-[#B89D52] transition-colors duration-300 leading-snug"
          >
            {article.title}
          </h2>
          <p
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-[#F8F6F2]/40 text-lg leading-relaxed mb-6"
          >
            {article.excerpt}
          </p>
          <span
            style={{ fontFamily: "'Inter', sans-serif" }}
            className="text-xs tracking-[0.2em] uppercase text-[#F8F6F2]/30 group-hover:text-[#B89D52] transition-colors"
          >
            Read Essay →
          </span>
        </div>
      </Link>
    </motion.article>
  );
}

export default function JournalPage() {
  const featured = articles[0];

  return (
    <div className="bg-black min-h-screen pt-28">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="mb-20"
        >
          <p
            style={{ fontFamily: "'Inter', sans-serif" }}
            className="text-xs tracking-[0.3em] uppercase text-[#B89D52] mb-4"
          >
            Journal
          </p>
          <h1
            style={{ fontFamily: "'Playfair Display', serif" }}
            className="text-4xl md:text-6xl font-light text-[#F8F6F2] mb-4"
          >
            Stories Behind the Pieces
          </h1>
          <p
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-[#F8F6F2]/40 text-xl max-w-lg"
          >
            History. Culture. Art. Music. The research that lives inside every MiEN garment.
          </p>
        </motion.div>

        {/* Featured Article */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mb-20"
        >
          <Link href={`/journal/${featured.slug}`} className="group grid md:grid-cols-2 gap-0 border border-white/5 hover:border-[#B89D52]/30 transition-colors duration-500">
            <div className="relative aspect-[4/3] md:aspect-auto overflow-hidden">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
                style={{ backgroundImage: `url('${featured.image}')` }}
              />
              <div className="absolute inset-0 bg-black/30" />
              <div className="absolute top-6 left-6">
                <span
                  style={{ fontFamily: "'Inter', sans-serif" }}
                  className="text-[10px] tracking-[0.25em] uppercase text-[#B89D52] bg-black/80 px-3 py-1.5"
                >
                  Featured Essay
                </span>
              </div>
            </div>
            <div className="p-10 md:p-16 flex flex-col justify-center">
              <span
                style={{ fontFamily: "'Inter', sans-serif" }}
                className="text-[10px] tracking-[0.25em] uppercase text-[#B89D52] mb-4"
              >
                {featured.category}
              </span>
              <h2
                style={{ fontFamily: "'Playfair Display', serif" }}
                className="text-2xl md:text-4xl text-[#F8F6F2] mb-6 leading-snug group-hover:text-[#B89D52] transition-colors duration-300"
              >
                {featured.title}
              </h2>
              <p
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                className="text-[#F8F6F2]/50 text-xl leading-relaxed mb-8"
              >
                {featured.excerpt}
              </p>
              <div className="flex items-center gap-4">
                <span style={{ fontFamily: "'Inter', sans-serif" }} className="text-xs text-[#F8F6F2]/20">{featured.date}</span>
                <span className="w-1 h-1 rounded-full bg-white/20" />
                <span style={{ fontFamily: "'Inter', sans-serif" }} className="text-xs text-[#F8F6F2]/20">{featured.readTime}</span>
              </div>
            </div>
          </Link>
        </motion.div>

        {/* Article list */}
        <div className="space-y-10 pb-32">
          {articles.slice(1).map((article, i) => (
            <ArticleCard key={article.slug} article={article} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
