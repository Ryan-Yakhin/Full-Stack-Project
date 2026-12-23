import { NAV_LINKS } from "../data/siteData";

export default function Footer() {
  return (
    <>
      {/* ── FOOTER ── */}
      <footer style={{ borderTop: "1px solid rgba(41,174,255,0.12)" }} className="px-8 md:px-16 py-12 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <span style={{ fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 900, fontSize: "1.4rem", letterSpacing: "0.12em" }} className="uppercase">
              PT. Tucano Karya Gemilang
            </span>
            <p style={{ color: "#6e87a2", fontSize: "0.8rem", marginTop: "0.4rem", maxWidth: "18rem" }}>
              Menyediakan berbagai macam pengadaan barang dan jasa.
            </p>
          </div>
          <div className="flex flex-wrap gap-8 text-sm" style={{ color: "#6e87a2" }}>
            {NAV_LINKS.map((l) => (
              <a key={l} href={`#${l.toLowerCase().replace(" ", "-")}`}
                className="transition-colors hover:text-white"
                style={{ color: "#6e87a2" }}>
                {l}
              </a>
            ))}
          </div>
        </div>
        <div className="mt-8 pt-8 flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid rgba(41,174,255,0.08)", fontSize: "0.75rem", color: "#6e87a2" }}>
          <p>© 2026 PT. Tucano Karya Gemilang. Hak cipta dilindungi.</p>
        </div>
      </footer>
    </>
  );
}
