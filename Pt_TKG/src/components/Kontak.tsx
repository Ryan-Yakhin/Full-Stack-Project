import { FEATURED_PRODUCTS } from "../data/siteData";

export default function Kontak() {
  return (
    <>
      {/* ── CONTACT ── */}
      <section id="kontak" className="px-8 md:px-16 py-24 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-6 h-px" style={{ background: "#FF8C00" }} />
              <p style={{ color: "#FF8C00", letterSpacing: "0.28em", fontSize: "0.78rem", fontWeight: 600 }} className="uppercase">
                Kontak
              </p>
            </div>
            <h2 style={{ fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 900, lineHeight: 0.92, fontSize: "clamp(2.5rem,5vw,4rem)" }}
              className="uppercase mb-10">
              Hubungi
              <br />
              <span style={{ color: "#29AEFF" }}>Kami</span>
            </h2>
            <div className="space-y-5">
              {[
                { label: "Telepon", value: "+62xxxxxxx" },
                { label: "Email", value: "tucanokaryagemilang@gmail.com" },
                { label: "Jam Operasional", value: "Senin – Sabtu, 08.00 – 17.00 WIB" },
              ].map((c, i) => (
                <div key={i} className="flex flex-col gap-1 pb-4" style={{ borderBottom: "1px solid rgba(41,174,255,0.12)" }}>
                  <span style={{ color: "#29AEFF", fontSize: "0.68rem", letterSpacing: "0.2em", fontWeight: 600 }} className="uppercase">{c.label}</span>
                  <span style={{ color: "#EDF4FF", fontWeight: 500 }}>{c.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="p-8" style={{ background: "#091828", border: "1px solid rgba(41,174,255,0.15)", borderRadius: 4 }}>
            <h3 style={{ fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 800, fontSize: "1.3rem", letterSpacing: "0.06em", marginBottom: "1.5rem" }}
              className="uppercase">
              Kirim Pesan
            </h3>
            <form className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "Nama", placeholder: "Ryan", type: "text" },
                  { label: "Perusahaan", placeholder: "PT Tucano Karya Gemilang", type: "text" },
                ].map((f) => (
                  <div key={f.label}>
                    <label style={{ color: "#6e87a2", fontSize: "0.68rem", letterSpacing: "0.18em", fontWeight: 600, display: "block", marginBottom: "0.4rem" }}
                      className="uppercase">{f.label}</label>
                    <input type={f.type} placeholder={f.placeholder}
                      className="w-full text-sm outline-none transition-all"
                      style={{ background: "#05111f", border: "1px solid rgba(41,174,255,0.15)", color: "#EDF4FF", padding: "0.75rem 1rem", borderRadius: 3 }}
                      onFocus={e => (e.currentTarget.style.borderColor = "#29AEFF")}
                      onBlur={e => (e.currentTarget.style.borderColor = "rgba(41,174,255,0.15)")} />
                  </div>
                ))}
              </div>
              <div>
                <label style={{ color: "#6e87a2", fontSize: "0.68rem", letterSpacing: "0.18em", fontWeight: 600, display: "block", marginBottom: "0.4rem" }}
                  className="uppercase">Email</label>
                <input type="email" placeholder="ryan@perusahaan.com"
                  className="w-full text-sm outline-none transition-all"
                  style={{ background: "#05111f", border: "1px solid rgba(41,174,255,0.15)", color: "#EDF4FF", padding: "0.75rem 1rem", borderRadius: 3 }}
                  onFocus={e => (e.currentTarget.style.borderColor = "#29AEFF")}
                  onBlur={e => (e.currentTarget.style.borderColor = "rgba(41,174,255,0.15)")} />
              </div>
              <div>
                <label style={{ color: "#6e87a2", fontSize: "0.68rem", letterSpacing: "0.18em", fontWeight: 600, display: "block", marginBottom: "0.4rem" }}
                  className="uppercase">Layanan yang Dibutuhkan</label>
                <select className="w-full text-sm outline-none appearance-none transition-all"
                  style={{ background: "#05111f", border: "1px solid rgba(41,174,255,0.15)", color: "#EDF4FF", padding: "0.75rem 1rem", borderRadius: 3 }}
                  onFocus={e => (e.currentTarget.style.borderColor = "#29AEFF")}
                  onBlur={e => (e.currentTarget.style.borderColor = "rgba(41,174,255,0.15)")}>
                  <option value="">Pilih layanan...</option>
                  {FEATURED_PRODUCTS.map((product) => (
                    <option key={product.name} value={product.name}>
                      {product.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label style={{ color: "#6e87a2", fontSize: "0.68rem", letterSpacing: "0.18em", fontWeight: 600, display: "block", marginBottom: "0.4rem" }}
                  className="uppercase">Pesan</label>
                <textarea rows={4} placeholder="Ceritakan kebutuhan logistik Anda..."
                  className="w-full text-sm outline-none resize-none transition-all"
                  style={{ background: "#05111f", border: "1px solid rgba(41,174,255,0.15)", color: "#EDF4FF", padding: "0.75rem 1rem", borderRadius: 3 }}
                  onFocus={e => (e.currentTarget.style.borderColor = "#29AEFF")}
                  onBlur={e => (e.currentTarget.style.borderColor = "rgba(41,174,255,0.15)")} />
              </div>
              <button type="submit"
                className="btn-amber w-full py-4 text-sm font-bold uppercase tracking-widest"
                style={{ borderRadius: 3 }}>
                Kirim Pesan
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
