// Ganti isi array ini dengan proyek asli kamu.
// image: opsional — kalau tidak ada, kartu akan pakai ikon gradient sebagai gantinya.
import executiveSales from "../../assets/DataAnalyst/Executive_Sales.png";
import coffeShop from "../../assets/DataAnalyst/Coffe_Shop.png";
export const FRONTEND_PROJECTS = [
  {
    title: "Dashboard Admin E-commerce",
    desc: "Rebuild UI panel admin dengan React & Tailwind, waktu load turun 40% dibanding versi lama.",
    stack: ["React", "Tailwind", "REST API"],
    demoUrl: "https://vangrove.vercel.app/",
    githubUrl: "#",
    image: null,
    liveUrl: "https://vangrove.vercel.app/", // <-- ganti dengan link Vercel kamu
  },
  {
    title: "Landing Page Kampanye Sosial",
    desc: "Situs kampanye dengan animasi ringan, skor Lighthouse 98 di semua kategori.",
    stack: ["React", "Framer Motion"],
    demoUrl: "#",
    githubUrl: "#",
    image: null,
  },
  {
    title: "Aplikasi To-do Kolaboratif",
    desc: "Aplikasi manajemen tugas real-time dengan fitur drag-and-drop dan multi-user.",
    stack: ["React", "Firebase"],
    demoUrl: "#",
    githubUrl: "#",
    image: null,
  },
];

export const DATA_PROJECTS = [
  {
    title: "Excecutive Sales Dashboard",
    desc: "Model segmentasi pelanggan dari data transaksi 2 tahun terakhir memakai Python & SQL.",
    stack: ["Power BI", "Power Query"],
    image: executiveSales,
    // Ganti dengan link hasil "Publish to web" dari Power BI Service kamu (app.powerbi.com)
    demoUrl: "https://app.powerbi.com/view?r=GANTI_DENGAN_LINK_PUBLISH_KAMU",
    embedUrl: "https://app.powerbi.com/view?r=GANTI_DENGAN_LINK_PUBLISH_KAMU",
  },
  {
    title: "Coffe Shop Dashboard Analytics",
    desc: "Mengolah data transaksi coffee shop dari spreadsheet menjadi dashboard interaktif di Looker Studio, mempermudah tim melihat tren penjualan tanpa perlu buka data mentah",
    stack: ["Looker Studio", "Spreadsheet", "Kaggle"],
    demoUrl:
      "https://datastudio.google.com/reporting/b2924945-c39c-49d3-b1ff-762114599638",
    githubUrl: "#",
    image: coffeShop,
    // Perhatikan: "reporting" diganti "embed" -> ini format khusus Looker Studio untuk iframe
    embedUrl:
      "https://datastudio.google.com/embed/reporting/b2924945-c39c-49d3-b1ff-762114599638",
  },
  {
    title: "Prediksi Harga Rumah",
    desc: "Model regresi untuk memprediksi harga properti berdasarkan fitur lokasi dan luas bangunan.",
    stack: ["Python", "Scikit-learn", "NumPy"],
    demoUrl: "#",
    githubUrl: "#",
    image: null,
  },
];
