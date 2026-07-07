// Ganti isi array ini dengan proyek asli kamu.
// image: opsional — kalau tidak ada, kartu akan pakai ikon gradient sebagai gantinya.
import executiveSales from "../../assets/DataAnalyst/Executive_Sales.png";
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
  },
  {
    title: "Dashboard Penjualan Real-time",
    desc: "Visualisasi tren penjualan mingguan untuk tim manajemen di Tableau.",
    stack: ["Tableau", "SQL"],
    demoUrl: "#",
    githubUrl: "#",
    image: null,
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
