import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

/**
 * PORTOFOLIO — versi terang, Tailwind CSS
 * -----------------------------------------------------------
 * Struktur file:
 *   data/profile.js        -> data profil & daftar tools
 *   components/Navbar.jsx  -> navigasi atas
 *   components/Hero.jsx    -> section perkenalan + foto (termasuk upload foto)
 *   components/Skills.jsx  -> section keahlian
 *   components/Contact.jsx -> section kontak
 *   components/Footer.jsx  -> footer
 *
 * Warna brand kustom (--ink, --orange, --cream, dll) didefinisikan sebagai
 * CSS variable di elemen root di bawah, lalu dipakai lewat arbitrary value
 * Tailwind (mis. bg-[var(--orange)]) di semua komponen anak.
 */

export default function PortfolioLight() {
  return (
    <div
      className="font-[Inter,sans-serif] text-[var(--ink)] bg-white overflow-x-hidden"
      style={{
        "--ink": "#16213a",
        "--muted": "#6b7280",
        "--orange": "#f4713c",
        "--orange-dim": "#fdece3",
        "--cream": "#fdf3ec",
        "--line": "#eee0d5",
      }}
    >
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@500;600;700;800&family=Inter:wght@400;500;600&display=swap');`}</style>

      <Navbar />
      <Hero />
      <Skills />
      <Contact />
      <Footer />
    </div>
  );
}
