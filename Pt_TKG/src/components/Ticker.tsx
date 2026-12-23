import { TICKER_ITEMS } from "../data/siteData";

export default function Ticker() {
  return (
    <>
      {/* ── TICKER ── */}
      <div className="overflow-hidden py-3" style={{ background: "linear-gradient(90deg,#0066b3,#0084d6,#29AEFF,#0084d6,#0066b3)" }}>
        <div className="ticker-track flex whitespace-nowrap">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
            <span key={i} style={{ fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 800, color: "#fff", fontSize: "0.8rem", letterSpacing: "0.25em" }}
              className="uppercase px-8">
              {item}<span className="mx-8 opacity-40">◆</span>
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
