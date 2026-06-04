"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/collections", label: "Collections" },
  { href: "/lookbook", label: "Lookbook" },
  { href: "/shop", label: "Shop" },
  { href: "/journal", label: "Journal" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "bg-black/80 backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-8 md:px-16 lg:px-24 flex items-center justify-between h-16 md:h-20">

          <Link href="/">
            <span
              style={{ fontFamily: "'Playfair Display', serif", letterSpacing: "0.35em" }}
              className="text-lg md:text-xl font-bold text-[#F8F6F2]"
            >
              MiEN
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-10">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                style={{ fontFamily: "'Inter', sans-serif" }}
                className="text-[10px] tracking-[0.22em] uppercase text-[#F8F6F2]/50 hover:text-[#F8F6F2] transition-colors duration-300"
              >
                {l.label}
              </Link>
            ))}
          </div>

          {/* Right */}
          <div className="flex items-center gap-5">
            <Link
              href="/shop"
              style={{ fontFamily: "'Inter', sans-serif" }}
              className="hidden md:block text-[10px] tracking-[0.3em] uppercase border border-[#B89D52]/40 text-[#B89D52] hover:bg-[#B89D52] hover:text-black px-5 py-2 transition-all duration-300"
            >
              Shop Now
            </Link>
            <button
              onClick={() => setMenuOpen(true)}
              className="md:hidden text-[#F8F6F2]/60 hover:text-[#F8F6F2] transition-colors"
            >
              <Menu size={18} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] bg-black flex flex-col px-8 pt-6"
          >
            <div className="flex items-center justify-between h-16">
              <span style={{ fontFamily: "'Playfair Display', serif", letterSpacing: "0.35em" }} className="text-lg font-bold text-[#F8F6F2]">MiEN</span>
              <button onClick={() => setMenuOpen(false)} className="text-[#F8F6F2]/50">
                <X size={18} strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex-1 flex flex-col justify-center gap-7">
              {links.map((l, i) => (
                <motion.div
                  key={l.href}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                >
                  <Link
                    href={l.href}
                    onClick={() => setMenuOpen(false)}
                    style={{ fontFamily: "'Playfair Display', serif" }}
                    className="text-3xl font-light text-[#F8F6F2]/80 hover:text-[#B89D52] transition-colors"
                  >
                    {l.label}
                  </Link>
                </motion.div>
              ))}
            </div>

            <p style={{ fontFamily: "'Inter', sans-serif" }} className="pb-10 text-[9px] tracking-[0.3em] uppercase text-[#F8F6F2]/15">
              History Worn Differently
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
