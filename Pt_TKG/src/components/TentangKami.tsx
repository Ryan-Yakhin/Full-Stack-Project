import { MISSION, VISION } from "../data/siteData";

export default function TentangKami() {
  return (
    <>
      {/* ── ABOUT ── */}
      <section id="tentang-kami" className="px-8 md:px-16 py-24 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-6 h-px" style={{ background: "#29AEFF" }} />
              <p style={{ color: "#29AEFF", letterSpacing: "0.28em", fontSize: "0.78rem", fontWeight: 600 }} className="uppercase">
                Tentang Kami
              </p>
            </div>
            <h2 style={{ fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 900, lineHeight: 0.92, fontSize: "clamp(2.5rem,5vw,4.5rem)" }}
              className="uppercase mb-8">
              Berpengalaman
              <br />
              Terpercaya
              <br />
              <span style={{ color: "#29AEFF" }}>Handal</span>
            </h2>
            <div className="space-y-4" style={{ color: "#6e87a2", lineHeight: 1.75 }}>
              <p>
                PT. Tucano Karya Gemilang berdiri pada 2004 dan berkedudukan di DKI Jakarta.
  Kami bergerak di bidang perdagangan barang dan jasa untuk instansi negara,
  mulai dari barang percetakan, komputer, suku cadang elektronik, dan piranti
  lunak hingga UAS, special force suit, night vision, kendaraan khusus, dan
  perlengkapan medis. Dengan layanan purna jual yang berkualitas dan sistem
  teknologi informasi yang handal, kami berupaya menjadi perusahaan yang
  terpercaya dan terdepan.
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden" style={{ borderRadius: 4 }}>
              <img src="https://images.unsplash.com/photo-1587293852726-70cdb56c2866?q=80&w=1172&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
                alt="Armada truk NusaKargo" className="w-full object-cover" style={{ height: "26rem" }} />
              {/* Color overlay */}
              <div className="absolute inset-0" style={{ background: "linear-gradient(180deg,transparent 50%,rgba(5,17,31,0.7) 100%)" }} />
            </div>
            {/* ISO badge */}
            <div className="absolute -bottom-5 -left-5 p-5 hidden md:block"
              style={{ background: "linear-gradient(135deg,#FF8C00,#FFB84D)", borderRadius: 3 }}>
              <p style={{ fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 900, fontSize: "2rem", color: "#05111f", lineHeight: 1 }}>ISO 9001</p>
              <p style={{ color: "rgba(5,17,31,0.65)", fontSize: "0.65rem", letterSpacing: "0.2em", fontWeight: 700 }} className="uppercase mt-0.5">Bersertifikat</p>
            </div>
            {/* Fleet badge */}
            <div className="absolute top-4 right-4 p-4 backdrop-blur-sm"
              style={{ background: "rgba(9,24,40,0.85)", border: "1px solid rgba(41,174,255,0.25)", borderRadius: 3 }}>
              <p style={{ fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 800, fontSize: "1.6rem", color: "#EDF4FF" }}>800+</p>
              <p style={{ color: "#6e87a2", fontSize: "0.65rem", letterSpacing: "0.15em", fontWeight: 600 }} className="uppercase">Unit Armada</p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-20">
          <article className="p-8 md:p-10" style={{ background: "#091828", border: "1px solid rgba(41,174,255,0.15)", borderRadius: 4 }}>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-6 h-px" style={{ background: "#FF8C00" }} />
              <h3 style={{ color: "#FF8C00", letterSpacing: "0.28em", fontSize: "0.78rem", fontWeight: 700 }} className="uppercase">
                Visi
              </h3>
            </div>
            <p style={{ color: "#EDF4FF", fontSize: "1.1rem", lineHeight: 1.75 }}>
              {VISION}
            </p>
          </article>

          <article className="p-8 md:p-10" style={{ background: "#091828", border: "1px solid rgba(41,174,255,0.15)", borderRadius: 4 }}>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-6 h-px" style={{ background: "#29AEFF" }} />
              <h3 style={{ color: "#29AEFF", letterSpacing: "0.28em", fontSize: "0.78rem", fontWeight: 700 }} className="uppercase">
                Misi
              </h3>
            </div>
            <ul className="space-y-4">
              {MISSION.map((item, index) => (
                <li key={item} className="flex items-start gap-4" style={{ color: "#6e87a2", lineHeight: 1.7 }}>
                  <span style={{ color: "#29AEFF", fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 800 }}>
                    0{index + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>
    </>
  );
}
