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
import AWS from "../../assets/Certificates/dasar_AWS.pdf";
import logikacertPdf from "../../assets/Certificates/Logika_Pemrograman.pdf";
import dataAnalyst from "../../assets/Certificate_data_analyst/Sertifikat data analyst.pdf";
import BNSP from "../../assets/Certificate_data_analyst/Sertifikat BNSP Data Analyst.pdf";
import syntexnesia from "../../assets/Certificate_data_analyst/Sertifikasi data.pdf";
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
  {
    title: "Pengenalan ke Logika Pemrograman (Programming Logic 101)",
    issuer: "Dicoding Indonesia",
    date: "2026",
    credentialUrl: "#",
    pdf: logikacertPdf,
  },
  {
    title: "Belajar Dasar-dasar AWS",
    issuer: "Amazon Web Services",
    date: "2026",
    credentialUrl: "#",
    pdf: AWS,
  },
];

export const DATA_CERTS = [
  {
    title: "DATA ANALYSIS: FULLSTACK INTENSIVE BOOTCAMP",
    issuer: "MySkill Academy",
    date: "2025",
    credentialUrl: "#",
    pdf: dataAnalyst,
  },
  {
    title: "Sertifikat BNSP Data Analyst",
    issuer: "Badan Nasional Sertifikasi Profesi",
    date: "2026",
    credentialUrl: "#",
    pdf: BNSP,
  },
  {
    title: "SHORT COURSE OF DATA ANALYS",
    issuer: "Udacity",
    date: "2026",
    credentialUrl: "#",
    pdf: syntexnesia,
  },
];
