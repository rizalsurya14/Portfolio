import { useState, useEffect } from "react";
import {
  Code2,
  Database,
  Award,
  ExternalLink,
  BadgeCheck,
  X,
  Maximize2,
} from "lucide-react";
import { FRONTEND_CERTS, DATA_CERTS } from "../data/certificationsdata";
import PdfThumbnail from "./PdfThumbnail";

function CertCard({ cert, accent, onOpen }) {
  const clickable = Boolean(cert.pdf);

  return (
    <div
      onClick={() => clickable && onOpen(cert)}
      className={`border border-[var(--line)] rounded-[20px] overflow-hidden transition-all duration-200 ${
        clickable
          ? "cursor-pointer hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.15)] hover:-translate-y-1"
          : ""
      }`}
    >
      {/* Thumbnail sertifikat */}
      <div
        className="relative h-[260px] flex items-center justify-center overflow-hidden p-3"
        style={{ background: `${accent}14` }}
      >
        {cert.pdf ? (
          <>
            <PdfThumbnail pdfUrl={cert.pdf} scale={1.2} />
            <div className="absolute inset-0 flex items-center justify-center bg-black/0 hover:bg-black/10 transition-colors">
              <span className="opacity-0 hover:opacity-100 transition-opacity flex items-center gap-2 bg-white/90 text-[13px] font-medium px-3 py-2 rounded-full shadow">
                <Maximize2 size={14} /> Lihat Detail
              </span>
            </div>
          </>
        ) : (
          <Award size={32} color={accent} opacity={0.6} />
        )}
      </div>

      {/* Konten */}
      <div className="p-[20px]">
        <div className="flex items-start gap-2 mb-1">
          <BadgeCheck size={16} color={accent} className="mt-[3px] shrink-0" />
          <h3 className="font-[Poppins,sans-serif] text-[15px] font-semibold leading-snug">
            {cert.title}
          </h3>
        </div>
        <p className="text-[var(--muted)] text-[13px] mb-1 ml-[24px]">
          {cert.issuer}
        </p>
        <p className="text-[var(--muted)] text-[12px] mb-4 ml-[24px]">
          {cert.date}
        </p>

        {cert.credentialUrl && cert.credentialUrl !== "#" && (
          <a
            href={cert.credentialUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="ml-[24px] flex items-center gap-[6px] text-[13px] font-medium hover:opacity-70"
            style={{ color: accent }}
          >
            <ExternalLink size={14} /> Verifikasi Online
          </a>
        )}
      </div>
    </div>
  );
}

function CertModal({ cert, onClose }) {
  useEffect(() => {
    function handleKey(e) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  if (!cert) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4 md:p-10"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl overflow-hidden w-full max-w-[700px] max-h-[90vh] flex flex-col"
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--line)] shrink-0">
          <div>
            <h3 className="font-[Poppins,sans-serif] font-semibold text-[15px]">
              {cert.title}
            </h3>
            <p className="text-[var(--muted)] text-[12.5px]">
              {cert.issuer} &middot; {cert.date}
            </p>
          </div>
          <div className="flex items-center gap-3">
            {/* Ini membuka file PDF asli - browser pengunjung yang menentukan
                apakah dibuka di tab baru atau didownload, sesuai setelan mereka.
                Itu wajar & di luar kendali kita, karena ini tab baru, bukan preview di halaman. */}
            <a
              href={cert.pdf}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[13px] font-medium flex items-center gap-1 hover:opacity-70"
            >
              <ExternalLink size={14} /> Buka PDF asli
            </a>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-black/5"
              aria-label="Tutup"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto flex justify-center p-6 bg-[var(--cream)]">
          <PdfThumbnail pdfUrl={cert.pdf} scale={2.2} />
        </div>
      </div>
    </div>
  );
}

function CertGroup({
  icon: Icon,
  iconBg,
  iconColor,
  title,
  certs,
  accent,
  onOpen,
}) {
  return (
    <div className="mb-16 last:mb-0">
      <div className="flex items-center gap-3 mb-6">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: iconBg }}
        >
          <Icon size={20} color={iconColor} />
        </div>
        <h3 className="font-[Poppins,sans-serif] text-[18px] font-semibold m-0">
          {title}
        </h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {certs.map((c) => (
          <CertCard key={c.title} cert={c} accent={accent} onOpen={onOpen} />
        ))}
      </div>
    </div>
  );
}

export default function Certification() {
  const [activeCert, setActiveCert] = useState(null);

  return (
    <div
      id="certifications"
      className="max-w-[1300px] mx-auto px-[6vw] py-[8vh]"
    >
      <div className="text-[var(--orange)] font-semibold text-[13px] tracking-[0.04em] mb-[10px] uppercase">
        Sertifikasi
      </div>
      <h2 className="font-[Poppins,sans-serif] text-[1.6rem] md:text-[2.2rem] font-bold mb-11">
        Sertifikasi yang sudah saya selesaikan
      </h2>

      <CertGroup
        icon={Code2}
        iconBg="var(--orange-dim)"
        iconColor="var(--orange)"
        title="Sertifikasi Frontend"
        certs={FRONTEND_CERTS}
        accent="#f4713c"
        onOpen={setActiveCert}
      />

      <CertGroup
        icon={Database}
        iconBg="#e8f3ff"
        iconColor="#3b6ce1"
        title="Sertifikasi Data Analyst"
        certs={DATA_CERTS}
        accent="#3b6ce1"
        onOpen={setActiveCert}
      />

      <CertModal cert={activeCert} onClose={() => setActiveCert(null)} />
    </div>
  );
}
