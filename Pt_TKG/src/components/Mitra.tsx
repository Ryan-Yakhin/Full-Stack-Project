const PARTNERS = [
  {
    name: "AeroTech",
    category: "Drone & Sistem Udara",
    initial: "AT",
    accent: "#29AEFF",
  },
  {
    name: "SentraVision",
    category: "Night Vision & Optik",
    initial: "SV",
    accent: "#FF8C00",
  },
  {
    name: "Nusantara Defense",
    category: "Perlengkapan Pertahanan",
    initial: "ND",
    accent: "#29AEFF",
  },
  {
    name: "SecureNet",
    category: "CCTV & Sistem Keamanan",
    initial: "SN",
    accent: "#FF8C00",
  },
  {
    name: "Medika Core",
    category: "Alat Kesehatan",
    initial: "MC",
    accent: "#29AEFF",
  },
  {
    name: "Global Devices",
    category: "Komputer & Elektronik",
    initial: "GD",
    accent: "#FF8C00",
  },
];

export default function Mitra() {
  return (
    <section
      id="mitra"
      className="relative overflow-hidden px-6 py-24 md:px-16"
      style={{
        background:
          "linear-gradient(135deg, #091828 0%, #0d2038 55%, #091828 100%)",
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 bottom-0 h-72 w-72 rounded-full"
        style={{
          background: "rgba(255,140,0,0.07)",
          filter: "blur(90px)",
        }}
      />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col gap-5 md:mb-16 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <div className="h-px w-6" style={{ background: "#FF8C00" }} />
              <p
                className="text-xs font-semibold uppercase"
                style={{ color: "#FF8C00", letterSpacing: "0.28em" }}
              >
                Mitra kami
              </p>
            </div>
            <h2
              className="uppercase"
              style={{
                fontFamily: "'Barlow Condensed',sans-serif",
                fontWeight: 900,
                lineHeight: 0.92,
                fontSize: "clamp(2.8rem,6vw,5rem)",
              }}
            >
              Bersama <span style={{ color: "#29AEFF" }}>Tumbuh</span>
            </h2>
          </div>
          <p
            className="uppercase max-w-md text-sm leading-7 md:text-right"
            style={{ color: "#91a5ba" }}
          >
            Terhubung dengan berbagai mitra industri untuk menghadirkan
            pengadaan yang berkualitas, terpercaya, dan tepat sasaran.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {PARTNERS.map((partner, index) => (
            <article
              key={partner.name}
              className="group min-h-[210px]"
              style={{
                border: "1px solid rgba(41,174,255,0.14)",
                borderRadius: 4,
                background: "rgba(5,17,31,0.72)",
                transition:
                  "transform 0.25s ease, border-color 0.25s ease, background 0.25s ease",
              }}
            >
              <div className="flex h-full flex-col items-center justify-between px-4 py-6 text-center">
                <span
                  className="text-[0.62rem] font-bold uppercase"
                  style={{ color: "#6e87a2", letterSpacing: "0.18em" }}
                >
                  Mitra 0{index + 1}
                </span>

                <div
                  className="flex h-20 w-20 items-center justify-center transition-transform duration-300 group-hover:-translate-y-1"
                  style={{
                    borderRadius: "50%",
                    border: `1px solid ${partner.accent}66`,
                    background: `radial-gradient(circle, ${partner.accent}20 0%, rgba(5,17,31,0.2) 70%)`,
                    boxShadow: `0 0 28px ${partner.accent}12`,
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'Barlow Condensed',sans-serif",
                      fontSize: "1.45rem",
                      fontWeight: 900,
                      color: partner.accent,
                      letterSpacing: "0.06em",
                    }}
                  >
                    {partner.initial}
                  </span>
                </div>

                <div>
                  <h3
                    className="mb-1 text-sm font-bold uppercase"
                    style={{ color: "#EDF4FF", letterSpacing: "0.04em" }}
                  >
                    {partner.name}
                  </h3>
                  <p
                    className="text-[0.65rem] leading-4"
                    style={{ color: "#6e87a2" }}
                  >
                    {partner.category}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div
          className="mt-5 grid gap-px md:grid-cols-3"
          style={{
            background: "rgba(41,174,255,0.12)",
            border: "1px solid rgba(41,174,255,0.12)",
            borderRadius: 4,
            overflow: "hidden",
          }}
        >
          {[
            ["25+", "Mitra Produk"],
            ["12", "Kategori Solusi"],
            ["100%", "Komitmen Kualitas"],
          ].map(([value, label]) => (
            <div
              key={label}
              className="px-6 py-5 text-center"
              style={{ background: "#091828" }}
            >
              <strong
                className="mr-2"
                style={{
                  fontFamily: "'Barlow Condensed',sans-serif",
                  fontSize: "1.8rem",
                  color: "#FF8C00",
                }}
              >
                {value}
              </strong>
              <span
                className="text-xs font-semibold uppercase"
                style={{ color: "#6e87a2", letterSpacing: "0.12em" }}
              >
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
