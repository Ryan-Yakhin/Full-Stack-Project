import { useEffect, useState } from "react";
import { STATS } from "../data/siteData";

import pesawatTanpaPilot from "../assets/berandaPic/pesawatTanpaAwak.jpg";
import army1 from "../assets/berandaPic/army1.jpg";
import drone1 from "../assets/berandaPic/drone1.jpg";
import car2 from "../assets/berandaPic/car22.jpg";


const HERO_IMAGES = [
  { src: army1, alt: "Pasukan militer", position: "center" },
  { src: pesawatTanpaPilot, alt: "Pesawat tanpa awak", position: "center" },
  { src: car2, alt: "Kendaraan militer", position: "center" },
  { src: drone1, alt: "Drone militer", position: "center" },
];

export default function Beranda() {
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveImage((current) => (current + 1) % HERO_IMAGES.length);
    }, 3000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <>
      {/* ── HERO ── */}
      <section id="beranda" className="relative min-h-screen flex flex-col pt-8">
        {/* Background image */}
        <div className="absolute inset-x-0 top-16 bottom-0 overflow-hidden">
          {HERO_IMAGES.map((image, index) => (
            <img
              key={image.src}
              src={image.src}
              alt={image.alt}
              className="absolute inset-0 w-full h-full object-cover transition-opacity duration-1000"
              style={{
                objectPosition: image.position,
                filter: "saturate(0.72) contrast(1.08)",
                opacity: activeImage === index ? 1 : 0,
              }}
            />
          ))}
          <div className="absolute right-8 md:right-16 bottom-8 flex gap-2 z-10">
            {HERO_IMAGES.map((image, index) => (
              <button
                key={image.src}
                type="button"
                aria-label={`Tampilkan gambar ${index + 1}`}
                onClick={() => setActiveImage(index)}
                className="h-1 transition-all duration-300"
                style={{
                  width: activeImage === index ? 32 : 12,
                  background: activeImage === index ? "#FF8C00" : "rgba(237,244,255,0.45)",
                  border: 0,
                  cursor: "pointer",
                  padding: 0,
                }}
              />
            ))}
          </div>
          {/* Gradient overlays */}
          <div className="absolute inset-0" style={{ background: "linear-gradient(120deg, #05111f 0%, rgba(5,17,31,0.3) 10%)" }} />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to top, #05111f 8%, transparent 100%)" }} />
          {/* Ambient blue glow */}
          <div className="absolute top-1/3 right-1/4 w-96 h-96 rounded-full pointer-events-none"
            style={{ background: "radial-gradient(circle, rgba(41,174,255,0.12) 0%, transparent 70%)", filter: "blur(40px)" }} />
          <div className="absolute top-1/2 left-1/3 w-72 h-72 rounded-full pointer-events-none"
            style={{ background: "radial-gradient(circle, rgba(255,140,0,0.08) 0%, transparent 70%)", filter: "blur(60px)" }} />
        </div>

        <div className="relative flex-1 flex items-center px-8 md:px-16 max-w-7xl mx-auto w-full">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-px" style={{ background: "#FF8C00" }} />
              <p style={{ color: "#FF8C00", letterSpacing: "0.28em", fontSize: "0.78rem", fontWeight: 600 }} className="uppercase">
                Pemasok Terpercaya Instansi Negara — Est. 2004
              </p>
            </div>

            <h1 style={{ fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 900, lineHeight: 0.92, letterSpacing: "-0.01em"}}
              className="uppercase  mb-8 lg:text-8xl md:text-7xl text-4xl">
              <span className="grad-text">PT. Tucano Karya Gemilang</span> 
              <br />
            </h1>

            <p style={{ color: "#6e87a2", fontSize: "1.1rem", lineHeight: 1.65, maxWidth: "30rem" }} className="mb-10">
              Mitra pengadaan barang dan jasa di instansi negara sejak 2004.
            </p>

            <div className="flex flex-wrap gap-4">
              <a href="#layanan" className="btn-amber px-8 py-4 text-sm uppercase tracking-widest font-bold" style={{ borderRadius: 3 }}>
                Lihat Layanan
              </a>
              <a href="#tentang-kami" className="btn-outline px-8 py-4 text-sm uppercase tracking-widest font-semibold" style={{ borderRadius: 3 }}>
                Tentang Kami
              </a>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="relative grid grid-cols-2 md:grid-cols-4" style={{ borderTop: "1px solid rgba(41,174,255,0.12)" }}>
          {STATS.map((s, i) => (
            <div key={i} className="px-8 py-6 flex flex-col gap-1 group"
              style={{ borderRight: i < 3 ? "1px solid rgba(41,174,255,0.12)" : "none" }}>
              <span style={{ fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 900, fontSize: "2.5rem", lineHeight: 1, background: "linear-gradient(135deg,#FF8C00,#FFB84D)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                {s.value}
              </span>
              <span style={{ color: "#6e87a2", fontSize: "0.7rem", letterSpacing: "0.2em", fontWeight: 600 }} className="uppercase">
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
