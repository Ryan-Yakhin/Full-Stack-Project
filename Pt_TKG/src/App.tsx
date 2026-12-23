import Navbar from "./components/Navbar";
import Beranda from "./components/Beranda";
import Ticker from "./components/Ticker";
import TentangKami from "./components/TentangKami";
import Layanan from "./components/Layanan";
import Mitra from "./components/Mitra";
import Galeri from "./components/Galeri";
import CallToAction from "./components/CallToAction";
import Kontak from "./components/Kontak";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen overflow-x-hidden" style={{ background: "#05111f", color: "#EDF4FF", fontFamily: "'Barlow', sans-serif" }}>
      <Navbar />
      <Beranda />
      <Ticker />
      <TentangKami />
      <Layanan />
      <Mitra />
      <Galeri />
      <CallToAction />
      <Kontak />
      <Footer />
    </div>
  );
}
