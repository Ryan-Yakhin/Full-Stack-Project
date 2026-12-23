import { GALLERY } from "../data/siteData";

export default function Galeri() {
  return (
    <>
      {/* ── GALLERY ── */}
      <section id="galeri" className="px-8 md:px-16 py-24 max-w-7xl mx-auto">
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-6 h-px" style={{ background: "#29AEFF" }} />
            <p style={{ color: "#29AEFF", letterSpacing: "0.28em", fontSize: "0.78rem", fontWeight: 600 }} className="uppercase">
              Galeri
            </p>
          </div>
          <h2 style={{ fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 900, lineHeight: 0.92, fontSize: "clamp(2.5rem,5vw,4.5rem)" }}
            className="uppercase">
            Proyek Kami
            <br />
            <span style={{ color: "#29AEFF" }}>Di Lapangan</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3" style={{ gridAutoRows: "220px" }}>
          {GALLERY.map((item, i) => (
            <div key={i} className={`gallery-item relative overflow-hidden ${item.span}`}
              style={{ background: "#0d2038", borderRadius: 3 }}>
              <img src={item.src} alt={item.alt} className="w-full h-full object-cover" />
              {/* Blue tint overlay on hover */}
              <div className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end p-4"
                style={{ background: "linear-gradient(to top, rgba(0,100,200,0.75) 0%, transparent 60%)" }}>
                <span style={{ color: "#fff", fontSize: "0.8rem", fontWeight: 700, letterSpacing: "0.1em" }} className="uppercase">
                  {item.caption}
                </span>
              </div>
              {/* Subtle tint always on */}
              <div className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(to top, rgba(5,17,31,0.6) 0%, transparent 50%)" }} />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
