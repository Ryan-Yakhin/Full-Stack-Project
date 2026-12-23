export default function CallToAction() {
  return (
    <>
      {/* ── CTA BAND ── */}
      <div className="relative overflow-hidden">
        <img src="https://images.unsplash.com/photo-1759826350352-c5b0b77729bd?w=1800&h=600&fit=crop&auto=format"
          alt="Pelabuhan" className="absolute inset-0 w-full h-full object-cover" style={{ opacity: 0.12 }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, #003d80 0%, #0066b3 50%, #0084d6 100%)" }} />
        {/* glow */}
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at 20% 50%, rgba(255,140,0,0.15) 0%, transparent 60%)" }} />
        <div className="relative py-20 px-8 md:px-16">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
            <div>
              <h2 style={{ fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 900, lineHeight: 0.92, fontSize: "clamp(2rem,4vw,3.5rem)", color: "#fff" }}
                className="uppercase">
                Siap Memulai
                <br />
                Kerja Sama?
              </h2>
            </div>
            <div className="text-center md:text-right">
              <p style={{ color: "rgba(255,255,255,0.75)", lineHeight: 1.7, maxWidth: "22rem" }} className="mb-6">
                Tim konsultan kami siap membantu Anda.
              </p>
              <a href="#kontak"
                className="inline-block px-10 py-4 font-bold uppercase tracking-widest text-sm transition-all hover:shadow-lg"
                style={{ background: "linear-gradient(135deg,#FF8C00,#FFB84D)", color: "#05111f", borderRadius: 3 }}>
                Konsultasi Gratis
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
