import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/[0.04] pt-16 pb-10">
      <div className="max-w-[1440px] mx-auto px-8 md:px-16 lg:px-24">

        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">

          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <span
              style={{ fontFamily: "'Playfair Display', serif", letterSpacing: "0.35em" }}
              className="text-xl text-[#F8F6F2] font-bold block mb-4"
            >
              MiEN
            </span>
            <p style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-[#F8F6F2]/30 text-sm leading-relaxed">
              Ghanaian luxury streetwear.<br />
              Limited pieces. True stories.
            </p>
          </div>

          {/* Shop */}
          <div>
            <p style={{ fontFamily: "'Inter', sans-serif" }} className="text-[9px] tracking-[0.3em] uppercase text-[#B89D52] mb-5">Shop</p>
            <ul className="space-y-3">
              {["Collections", "Lookbook", "Shop", "Archive"].map((item) => (
                <li key={item}>
                  <Link
                    href={`/${item.toLowerCase()}`}
                    style={{ fontFamily: "'Inter', sans-serif" }}
                    className="text-[11px] text-[#F8F6F2]/30 hover:text-[#F8F6F2] transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* House */}
          <div>
            <p style={{ fontFamily: "'Inter', sans-serif" }} className="text-[9px] tracking-[0.3em] uppercase text-[#B89D52] mb-5">House</p>
            <ul className="space-y-3">
              {[
                { label: "About", href: "/about" },
                { label: "Journal", href: "/journal" },
                { label: "Community", href: "/community" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    style={{ fontFamily: "'Inter', sans-serif" }}
                    className="text-[11px] text-[#F8F6F2]/30 hover:text-[#F8F6F2] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Follow */}
          <div>
            <p style={{ fontFamily: "'Inter', sans-serif" }} className="text-[9px] tracking-[0.3em] uppercase text-[#B89D52] mb-5">Follow</p>
            <ul className="space-y-3">
              <li><a href="https://www.instagram.com/mienglobal" target="_blank" rel="noreferrer" style={{ fontFamily: "'Inter', sans-serif" }} className="text-[11px] text-[#F8F6F2]/30 hover:text-[#F8F6F2] transition-colors">Instagram</a></li>
              <li><a href="https://youtube.com/@mienglobal" target="_blank" rel="noreferrer" style={{ fontFamily: "'Inter', sans-serif" }} className="text-[11px] text-[#F8F6F2]/30 hover:text-[#F8F6F2] transition-colors">YouTube</a></li>
              <li><a href="https://vt.tiktok.com/ZSxTcmFyw/" target="_blank" rel="noreferrer" style={{ fontFamily: "'Inter', sans-serif" }} className="text-[11px] text-[#F8F6F2]/30 hover:text-[#F8F6F2] transition-colors">TikTok</a></li>
              <li><a href="mailto:hello@mienglobal.com" style={{ fontFamily: "'Inter', sans-serif" }} className="text-[11px] text-[#F8F6F2]/30 hover:text-[#F8F6F2] transition-colors">Email</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 pt-8 border-t border-white/[0.04]">
          <p style={{ fontFamily: "'Inter', sans-serif" }} className="text-[9px] tracking-[0.2em] uppercase text-[#F8F6F2]/15">
            © {new Date().getFullYear()} MiEN. All rights reserved.
          </p>
          <p style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-sm text-[#B89D52]/40 italic">
            History Worn Differently.
          </p>
        </div>

      </div>
    </footer>
  );
}
