import { Code2, Database, PieChart, BarChart3 } from "lucide-react";

// Logo diambil dari simpleicons.org (CDN publik). Beberapa brand seperti
// Tableau & Power BI TIDAK tersedia di CDN ini karena aturan trademark mereka,
// jadi untuk keduanya kita pakai ikon generik (lucide) sebagai gantinya.
const FRONTEND_LOGOS = [
  { name: "React", slug: "react" },
  { name: "JavaScript", slug: "javascript" },
  { name: "TypeScript", slug: "typescript" },
  { name: "Tailwind CSS", slug: "tailwindcss" },
  { name: "HTML5", slug: "html5" },
  { name: "CSS3", slug: "css3" },
  { name: "Git", slug: "git" },
];

const DATA_LOGOS = [
  { name: "Python", slug: "python" },
  { name: "Pandas", slug: "pandas" },
  { name: "NumPy", slug: "numpy" },
  { name: "MySQL", slug: "mysql" },
  { name: "Tableau", fallbackIcon: PieChart }, // tidak ada di CDN -> pakai ikon generik
  { name: "Power BI", fallbackIcon: BarChart3 }, // tidak ada di CDN -> pakai ikon generik
  { name: "Microsoft Excel", slug: "microsoftexcel" },
];

function LogoMarquee({ logos, reverse }) {
  const doubled = [...logos, ...logos];

  return (
    <div className="marquee-wrap">
      <div className={`marquee-track ${reverse ? "reverse" : ""}`}>
        {doubled.map((logo, i) => (
          <div
            className="marquee-item"
            key={`${logo.name}-${i}`}
            title={logo.name}
          >
            {logo.fallbackIcon ? (
              <logo.fallbackIcon size={32} strokeWidth={1.6} />
            ) : (
              <img
                src={`https://cdn.simpleicons.org/${logo.slug}`}
                alt={logo.name}
                loading="lazy"
              />
            )}
            <span>{logo.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SkillCard({ iconBg, Icon, iconColor, title, items, logos, reverse }) {
  return (
    <div className="border border-[var(--line)] rounded-[20px] p-[30px]">
      <div className="flex items-center gap-[14px] mb-5">
        <div
          className="w-[46px] h-[46px] rounded-2xl flex items-center justify-center"
          style={{ background: iconBg }}
        >
          <Icon size={22} color={iconColor} />
        </div>
        <h3 className="font-[Poppins,sans-serif] m-0 text-lg">{title}</h3>
      </div>

      <ul className="list-none p-0 m-0 text-[var(--muted)] text-[14.5px] mb-6">
        {items.map((item, i) => (
          <li
            key={item}
            className={`py-2 border-t border-[var(--line)] ${
              i === 0 ? "first:border-t-0" : ""
            }`}
          >
            {item}
          </li>
        ))}
      </ul>

      <LogoMarquee logos={logos} reverse={reverse} />
    </div>
  );
}

export default function Skills() {
  return (
    <div id="skills" className="max-w-[1300px] mx-auto px-[6vw] py-[8vh]">
      <style>{`
        .marquee-wrap {
          overflow: hidden;
          -webkit-mask-image: linear-gradient(to right, transparent, black 12%, black 88%, transparent);
          mask-image: linear-gradient(to right, transparent, black 12%, black 88%, transparent);
        }
        .marquee-track {
          display: flex;
          gap: 28px;
          width: max-content;
          animation: marquee-scroll 22s linear infinite;
        }
        .marquee-track.reverse {
          animation-direction: reverse;
        }
        .marquee-wrap:hover .marquee-track {
          animation-play-state: paused;
        }
        .marquee-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          flex-shrink: 0;
          width: 64px;
          color: var(--muted);
        }
        .marquee-item img {
          width: 32px;
          height: 32px;
          object-fit: contain;
        }
        .marquee-item span {
          font-size: 10.5px;
          color: var(--muted);
          text-align: center;
          white-space: nowrap;
        }
        @keyframes marquee-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .marquee-track { animation: none; }
        }
      `}</style>

      <div className="text-[var(--orange)] font-semibold text-[13px] tracking-[0.04em] mb-[10px] uppercase">
        Keahlian
      </div>
      <h2 className="font-[Poppins,sans-serif] text-[1.6rem] md:text-[2.2rem] font-bold mb-11">
        Frontend & Data, dalam satu paket
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
        <SkillCard
          iconBg="var(--orange-dim)"
          Icon={Code2}
          iconColor="var(--orange)"
          title="Frontend Development"
          items={[
            "React & component architecture",
            "JavaScript / TypeScript",
            "Tailwind & CSS modern",
            "Desain responsif & aksesibel",
          ]}
          logos={FRONTEND_LOGOS}
          reverse={false}
        />
        <SkillCard
          iconBg="#e8f3ff"
          Icon={Database}
          iconColor="#3b6ce1"
          title="Data Analyst"
          items={[
            "Python (Pandas, NumPy)",
            "SQL & query optimization",
            "Visualisasi (Tableau / Power BI)",
            "Statistik & A/B testing",
          ]}
          logos={DATA_LOGOS}
          reverse={true}
        />
      </div>
    </div>
  );
}
