import { useState, useEffect } from "react";
import {
  Code2,
  Database,
  ExternalLink,
  ImageOff,
  X,
  Maximize2,
} from "lucide-react";
import { FRONTEND_PROJECTS, DATA_PROJECTS } from "../data/projectsdata";

// Kalau proyek tidak punya `image` manual tapi punya `liveUrl`,
// generate screenshot otomatis dari situs live-nya lewat thum.io (gratis, tanpa API key).
function getThumbnail(project) {
  if (project.image) return project.image;
  if (project.liveUrl) {
    return `https://image.thum.io/get/width/800/crop/600/${project.liveUrl}`;
  }
  return null;
}

function StackChip({ label }) {
  return (
    <span className="text-[11px] font-medium text-[var(--muted)] border border-[var(--line)] rounded-full px-[10px] py-[4px]">
      {label}
    </span>
  );
}

function ProjectCard({ project, accent, onOpenPreview }) {
  const thumbnail = getThumbnail(project);
  // Preview gambar besar hanya untuk project yang punya `image` manual
  // (screenshot dashboard asli), bukan hasil generate otomatis dari liveUrl.
  const hasPreview = Boolean(project.image);

  return (
    <div className="border border-[var(--line)] rounded-[20px] overflow-hidden hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.15)] hover:-translate-y-1 transition-all duration-200">
      {/* Thumbnail */}
      <div
        onClick={() => hasPreview && onOpenPreview(project)}
        className={`relative h-[180px] flex items-center justify-center p-3 overflow-hidden ${
          hasPreview ? "cursor-pointer" : ""
        }`}
        style={{ background: `${accent}14` }} // versi transparan dari warna aksen
      >
        {thumbnail ? (
          <img
            src={thumbnail}
            alt={project.title}
            loading="lazy"
            className="w-full h-full object-contain"
          />
        ) : (
          <ImageOff size={28} color={accent} opacity={0.5} />
        )}

        {hasPreview && (
          <div className="absolute inset-0 flex items-end justify-center pb-3 bg-gradient-to-t from-black/25 via-transparent to-transparent">
            <span className="flex items-center gap-2 bg-white text-[12.5px] font-medium px-3 py-[6px] rounded-full shadow">
              <Maximize2 size={13} /> Lihat Dashboard
            </span>
          </div>
        )}
      </div>

      {/* Konten */}
      <div className="p-[22px]">
        <h3 className="font-[Poppins,sans-serif] text-[16.5px] font-semibold mb-2">
          {project.title}
        </h3>
        <p className="text-[var(--muted)] text-[13.5px] leading-relaxed mb-4">
          {project.desc}
        </p>

        <div className="flex flex-wrap gap-[8px] mb-5">
          {project.stack.map((s) => (
            <StackChip key={s} label={s} />
          ))}
        </div>

        <div className="flex gap-[14px] text-[13px] font-medium">
          {project.demoUrl && project.demoUrl !== "#" && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-[6px] hover:opacity-70"
              style={{ color: accent }}
            >
              <ExternalLink size={14} /> Demo
            </a>
          )}
          {project.githubUrl && project.githubUrl !== "#" && (
            <a
              href={project.githubUrl}
              className="flex items-center gap-[6px] text-[var(--ink)] hover:opacity-70"
            >
              <img
                src="https://cdn.simpleicons.org/github"
                alt="GitHub"
                className="w-[14px] h-[14px]"
              />
              Kode
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

function PreviewModal({ project, onClose }) {
  useEffect(() => {
    function handleKey(e) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  if (!project) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4 md:p-10"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl overflow-hidden w-full max-w-[1100px] max-h-[90vh] flex flex-col"
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--line)] shrink-0">
          <h3 className="font-[Poppins,sans-serif] font-semibold text-[15px]">
            {project.title}
          </h3>
          <div className="flex items-center gap-3">
            {project.demoUrl && project.demoUrl !== "#" && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[13px] font-medium flex items-center gap-1 hover:opacity-70"
              >
                <ExternalLink size={14} /> Buka dashboard live
              </a>
            )}
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-black/5"
              aria-label="Tutup"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto flex items-center justify-center p-4 bg-[var(--cream)]">
          <img
            src={project.image}
            alt={project.title}
            className="max-w-full max-h-full object-contain"
          />
        </div>
      </div>
    </div>
  );
}

function ProjectGroup({
  icon: Icon,
  iconBg,
  iconColor,
  title,
  projects,
  accent,
  onOpenPreview,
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
        {projects.map((p) => (
          <ProjectCard
            key={p.title}
            project={p}
            accent={accent}
            onOpenPreview={onOpenPreview}
          />
        ))}
      </div>
    </div>
  );
}

export default function Projects() {
  const [activePreview, setActivePreview] = useState(null);

  return (
    <div id="projects" className="max-w-[1300px] mx-auto px-[6vw] py-[8vh]">
      <div className="text-[var(--orange)] font-semibold text-[13px] tracking-[0.04em] mb-[10px] uppercase">
        Proyek
      </div>
      <h2 className="font-[Poppins,sans-serif] text-[1.6rem] md:text-[2.2rem] font-bold mb-11">
        Kerjaan yang paling saya banggakan
      </h2>

      <ProjectGroup
        icon={Code2}
        iconBg="var(--orange-dim)"
        iconColor="var(--orange)"
        title="Proyek Frontend"
        projects={FRONTEND_PROJECTS}
        accent="#f4713c"
        onOpenPreview={setActivePreview}
      />

      <ProjectGroup
        icon={Database}
        iconBg="#e8f3ff"
        iconColor="#3b6ce1"
        title="Proyek Data Analyst"
        projects={DATA_PROJECTS}
        accent="#3b6ce1"
        onOpenPreview={setActivePreview}
      />

      <PreviewModal
        project={activePreview}
        onClose={() => setActivePreview(null)}
      />
    </div>
  );
}
