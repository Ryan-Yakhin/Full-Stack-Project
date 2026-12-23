import { useState } from "react";
import { NAV_LINKS } from "../data/siteData";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <>
      {/* NAV */}
      <nav style={{ background: "rgba(5,17,31,0.88)", borderBottom: "1px solid rgba(41,174,255,0.12)" }}
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4 backdrop-blur-md">
        <div className="flex items-center gap-3">
          {/* Logo mark */}
          <div className="w-9 h-9 flex items-center justify-center" style={{ background: "linear-gradient(135deg,#FF8C00,#FFB84D)", borderRadius: 2 }}>
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
              <path d="M1 17h2v-5l4-5 4 5v5h2v-6l-6-7-6 7v6z" />
              <path d="M13 17h10v-5l-5-3-5 3v5z" opacity="0.7" />
            </svg>
          </div>
          <span style={{ fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 900, fontSize: "1.25rem", letterSpacing: "0.12em" }} className="uppercase">
            PT Tucano Karya Gemilang<span style={{ color: "#FF8C00" }}>.</span>
          </span>
        </div>

        <ul className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide uppercase">
          {NAV_LINKS.map((link) => (
            <li key={link}>
              <a href={`#${link.toLowerCase().replace(" ", "-")}`}
                className="nav-link transition-colors"
                style={{ color: "#6e87a2" }}>
                {link}
              </a>
            </li>
          ))}
        </ul>

        <a href="#kontak"
          className="hidden md:inline-block px-5 py-2.5 text-sm font-bold uppercase tracking-widest btn-amber"
          style={{ borderRadius: 3 }}>
          Hubungi Kami
        </a>

        <button className="md:hidden flex flex-col gap-1.5 p-1" onClick={() => setMenuOpen(!menuOpen)}>
          <span className="w-6 h-0.5 transition-all" style={{ background: "#EDF4FF", transform: menuOpen ? "rotate(45deg) translateY(8px)" : undefined }} />
          <span className="w-6 h-0.5 transition-all" style={{ background: "#EDF4FF", opacity: menuOpen ? 0 : 1 }} />
          <span className="w-6 h-0.5 transition-all" style={{ background: "#EDF4FF", transform: menuOpen ? "rotate(-45deg) translateY(-8px)" : undefined }} />
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 md:hidden" style={{ background: "#05111f" }}>
          {NAV_LINKS.map((link) => (
            <a key={link} href={`#${link.toLowerCase().replace(" ", "-")}`}
              style={{ fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 900, fontSize: "2.5rem", letterSpacing: "0.1em", color: "#EDF4FF" }}
              className="uppercase hover:text-amber-400 transition-colors"
              onClick={() => setMenuOpen(false)}>
              {link}
            </a>
          ))}
        </div>
      )}
    </>
  );
}
