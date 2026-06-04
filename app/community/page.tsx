"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const members = [
  {
    name: "Kofi A.",
    role: "Musician",
    bio: "Afrobeats producer weaving oral tradition into electronic soundscapes. MiEN wearer since the first drop.",
    image: "https://mi-en.vercel.app/assets/team/team-1.jpg",
  },
  {
    name: "Ama S.",
    role: "Visual Artist",
    bio: "Accra-based painter whose work interrogates colonial memory and reclaims Ghanaian visual language.",
    image: "https://mi-en.vercel.app/assets/team/team-6.jpg",
  },
  {
    name: "Nana O.",
    role: "Photographer",
    bio: "Documentary photographer capturing the intersection of African heritage and contemporary street culture.",
    image: "https://mi-en.vercel.app/assets/hero/home.jpg",
  },
  {
    name: "Kwame T.",
    role: "Creative Director",
    bio: "Multidisciplinary creative shaping visual identities for Africa's next generation of cultural exports.",
    image: "https://mi-en.vercel.app/assets/team/team-1.jpg",
  },
  {
    name: "Abena M.",
    role: "Model",
    bio: "Accra and London. Her presence challenges what luxury looks like when it's rooted in African identity.",
    image: "https://mi-en.vercel.app/assets/team/team-6.jpg",
  },
  {
    name: "Yaw B.",
    role: "Architect",
    bio: "Designing buildings that carry the same duality as MiEN — one foot in history, one in the future.",
    image: "https://mi-en.vercel.app/assets/hero/home.jpg",
  },
];

function MemberCard({ member, index }: { member: typeof members[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, delay: index * 0.08 }}
      className="group"
    >
      <div className="relative aspect-[3/4] overflow-hidden mb-5">
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
          style={{ backgroundImage: `url('${member.image}')` }}
        />
        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500" />
        <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
          <p style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-[#F8F6F2]/70 text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            {member.bio}
          </p>
        </div>
      </div>
      <p style={{ fontFamily: "'Inter', sans-serif" }} className="text-[10px] tracking-[0.2em] uppercase text-[#B89D52] mb-1">
        {member.role}
      </p>
      <h3 style={{ fontFamily: "'Playfair Display', serif" }} className="text-lg text-[#F8F6F2]">
        {member.name}
      </h3>
    </motion.div>
  );
}

export default function CommunityPage() {
  return (
    <div className="bg-black min-h-screen pt-28">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="mb-6"
        >
          <p style={{ fontFamily: "'Inter', sans-serif" }} className="text-xs tracking-[0.3em] uppercase text-[#B89D52] mb-4">
            The Collective
          </p>
          <h1 style={{ fontFamily: "'Playfair Display', serif" }} className="text-4xl md:text-6xl font-light text-[#F8F6F2] mb-4">
            MiEN Community
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
          className="text-[#F8F6F2]/40 text-xl max-w-2xl mb-20 leading-relaxed"
        >
          MiEN exists because of the creatives, musicians, artists and thinkers who wear the story. This is the collective that brings it to life.
        </motion.p>

        {/* Members grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 mb-32">
          {members.map((m, i) => (
            <MemberCard key={m.name} member={m} index={i} />
          ))}
        </div>

        {/* Join section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="border border-white/5 p-12 md:p-20 text-center mb-32"
        >
          <p style={{ fontFamily: "'Inter', sans-serif" }} className="text-xs tracking-[0.3em] uppercase text-[#B89D52] mb-6">
            Join the House
          </p>
          <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-3xl md:text-4xl text-[#F8F6F2] mb-6">
            Are you part of the story?
          </h2>
          <p style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-[#F8F6F2]/40 text-xl mb-10 max-w-lg mx-auto">
            MiEN is always looking to collaborate with creatives, musicians, photographers and artists who share the vision.
          </p>
          <a
            href="mailto:hello@mienglobal.com"
            style={{ fontFamily: "'Inter', sans-serif" }}
            className="inline-block border border-[#B89D52] text-[#B89D52] hover:bg-[#B89D52] hover:text-black px-10 py-4 text-xs tracking-[0.3em] uppercase transition-all duration-300"
          >
            Get in Touch
          </a>
        </motion.div>
      </div>
    </div>
  );
}
