import { ELECTRONIC_PRODUCTS, FEATURED_PRODUCTS } from "../data/siteData";

export default function Layanan() {
  return (
    <section id="layanan" className="relative overflow-hidden py-24" style={{ background: "#091828" }}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full"
        style={{ background: "rgba(41,174,255,0.08)", filter: "blur(100px)" }}
      />

      <div className="relative mx-auto max-w-7xl px-6 md:px-16">
        <div className="mb-12 flex flex-col gap-5 md:mb-16 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <div className="h-px w-6" style={{ background: "#FF8C00" }} />
              <p
                className="text-xs font-semibold uppercase"
                style={{ color: "#FF8C00", letterSpacing: "0.28em" }}
              >
                Layanan Kami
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
              Produk <span style={{ color: "#29AEFF" }}>Pilihan</span>
            </h2>
          </div>
          <span
            className="text-xs font-semibold uppercase"
            style={{ color: "#6e87a2", letterSpacing: "0.2em" }}
          >
            Menyediakan berbagai macam pengadaan barang dan jasa.
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED_PRODUCTS.map((product, index) => (
            <article
              key={product.name}
              className="group relative isolate min-h-[360px] overflow-hidden"
              style={{
                background: "#0d2038",
                border: "1px solid rgba(41,174,255,0.14)",
                borderRadius: 4,
              }}
            >
              <img
                src={product.image}
                alt={product.alt}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg,rgba(5,17,31,0.02) 25%,rgba(5,17,31,0.45) 55%,rgba(5,17,31,0.96) 100%)",
                }}
              />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <div
                  className="mb-4 h-0.5 w-10 transition-all duration-300 group-hover:w-16"
                  style={{ background: product.accent }}
                />
                <p
                  className="mb-2 text-[0.65rem] font-semibold uppercase"
                  style={{ color: product.accent, letterSpacing: "0.2em" }}
                >
                  Produk 0{index + 1}
                </p>
                <h3
                  className="mb-1 uppercase"
                  style={{
                    color: "#EDF4FF",
                    fontFamily: "'Barlow Condensed',sans-serif",
                    fontSize: "1.65rem",
                    fontWeight: 800,
                    letterSpacing: "0.03em",
                  }}
                >
                  {product.name}
                </h3>
                <p className="text-sm" style={{ color: "#9bb0c7" }}>
                  {product.detail}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16">
          <div className="mb-6 flex items-center gap-3">
            <div className="h-px w-6" style={{ background: "#29AEFF" }} />
            <p
              className="text-xs font-semibold uppercase"
              style={{ color: "#29AEFF", letterSpacing: "0.28em" }}
            >
              Produk yang Kami sediakan
            </p>
          </div>

          <div
            className="overflow-hidden border-y"
            style={{
              borderColor: "rgba(41,174,255,0.16)",
              background: "rgba(5,17,31,0.48)",
              maskImage: "linear-gradient(to right, transparent, black 5%, black 95%, transparent)",
            }}
          >
            <div className="electronic-track flex w-max py-5">
              {[...ELECTRONIC_PRODUCTS, ...ELECTRONIC_PRODUCTS].map((product, index) => (
                <article
                  key={`${product.name}-${index}`}
                  className="group mx-2.5 w-[240px] shrink-0 overflow-hidden md:w-[300px]"
                  style={{
                    border: "1px solid rgba(41,174,255,0.16)",
                    borderRadius: 4,
                    background: "#0d2038",
                  }}
                >
                  <div className="relative h-40 overflow-hidden md:h-48">
                    <img
                      src={product.image}
                      alt={product.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background: "linear-gradient(180deg, transparent 55%, rgba(5,17,31,0.88) 100%)",
                      }}
                    />
                  </div>
                  <p
                    className="px-4 py-3 text-sm font-bold uppercase"
                    style={{
                      color: "#EDF4FF",
                      letterSpacing: "0.06em",
                    }}
                  >
                    {product.name}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
