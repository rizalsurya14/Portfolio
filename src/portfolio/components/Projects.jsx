import { Code2, Database, ExternalLink, ImageOff } from "lucide-react";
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

function ProjectCard({ project, accent }) {
  const thumbnail = getThumbnail(project);

  return (
    <div className="border border-[var(--line)] rounded-[20px] overflow-hidden hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.15)] hover:-translate-y-1 transition-all duration-200">
      {/* Thumbnail */}
      <div
        className="h-[180px] flex items-center justify-center p-3"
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
          <a
            href={project.demoUrl}
            className="flex items-center gap-[6px] hover:opacity-70"
            style={{ color: accent }}
          >
            <ExternalLink size={14} /> Demo
          </a>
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
          <ProjectCard key={p.title} project={p} accent={accent} />
        ))}
      </div>
    </div>
  );
}

export default function Projects() {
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
      />

      <ProjectGroup
        icon={Database}
        iconBg="#e8f3ff"
        iconColor="#3b6ce1"
        title="Proyek Data Analyst"
        projects={DATA_PROJECTS}
        accent="#3b6ce1"
      />
    </div>
  );
}
