// Ganti isi array ini dengan sertifikasi asli kamu.
//
// pdf: WAJIB diisi kalau kamu punya file sertifikat dalam bentuk PDF.
//      Import file PDF-nya di paling atas file ini (lihat contoh di bawah),
//      lalu isi field ini dengan nama variabel importnya.
//      Kalau null, kartu akan menampilkan ikon lencana saja (tanpa pratinjau/detail).
//
// credentialUrl: link verifikasi eksternal (opsional). Isi "#" kalau tidak ada.

import reactCertPdf from "../../assets/Certificates/fundamental-react.pdf";
import dasarWebCertPdf from "../../assets/Certificates/dasar_pemrograman-web.pdf";
import bangunwebCertPdf from "../../assets/Certificates/membangunweb_react.pdf";
// import certLainnya from "../../assets/Certificates/nama-file-lain.pdf";

export const FRONTEND_CERTS = [
  {
    title: "Fundamental React",
    issuer: "Dicoding Indonesia",
    date: "2026",
    credentialUrl: "#",
    pdf: reactCertPdf,
  },
  {
    title: "Dasar Pemrograman Web",
    issuer: "Dicoding Indonesia",
    date: "2026",
    credentialUrl: "#",
    pdf: dasarWebCertPdf,
  },
  {
    title: "Belajar Membuat Aplikasi Web dengan React",
    issuer: "Dicoding Indonesia",
    date: "2026",
    credentialUrl: "#",
    pdf: bangunwebCertPdf,
  },
];

export const DATA_CERTS = [
  {
    title: "Belajar Analisis Data dengan Python",
    issuer: "Dicoding Indonesia",
    date: "2025",
    credentialUrl: "#",
    pdf: null,
  },
  {
    title: "Google Data Analytics",
    issuer: "Coursera (Google)",
    date: "2024",
    credentialUrl: "#",
    pdf: null,
  },
  {
    title: "SQL for Data Analysis",
    issuer: "Udacity",
    date: "2024",
    credentialUrl: "#",
    pdf: null,
  },
];
