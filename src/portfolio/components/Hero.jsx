import { Award, BarChart3, Star } from "lucide-react";
import { PROFILE, TOOLS } from "../data/profile";
import profileImage from "../../assets/profile.png";

function DotRing({ style }) {
  return (
    <div
      className="hidden md:block absolute rounded-full border-[3px]"
      style={style}
    />
  );
}

function BrandChip({ label, Icon }) {
  return (
    <div
      title={label}
      className="w-[46px] h-[46px] rounded-full bg-white border border-[var(--line)] flex items-center justify-center shadow-[0_6px_16px_rgba(0,0,0,0.05)]"
    >
      <Icon size={20} color="var(--orange)" />
    </div>
  );
}

function FloatCard({ position, iconBg, Icon, iconColor, title, subtitle }) {
  return (
    <div
      className={`hidden md:flex absolute ${position} max-w-[220px] bg-white rounded-2xl px-[18px] py-[14px] items-center gap-3 shadow-[0_20px_40px_-10px_rgba(0,0,0,0.15)]`}
    >
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
        style={{ background: iconBg }}
      >
        <Icon size={20} color={iconColor} />
      </div>
      <div>
        <div className="font-bold text-[13.5px]">{title}</div>
        <div className="text-[11.5px] text-[var(--muted)]">{subtitle}</div>
      </div>
    </div>
  );
}

function PhotoZone() {
  return (
    <div className="relative flex justify-center">
      <div className="relative w-[min(420px,90%)] aspect-[3/4] rounded-[200px_200px_24px_24px] overflow-hidden bg-gradient-to-br from-[var(--orange-dim)] to-[#ffe3d1] flex items-center justify-center shadow-[0_30px_60px_-20px_rgba(244,113,60,0.35)]">
        <img
          src={profileImage}
          alt={PROFILE.name}
          className="w-full h-full object-cover"
        />
      </div>

      <FloatCard
        position="top-[6%] -right-[4%]"
        iconBg="var(--orange-dim)"
        Icon={Award}
        iconColor="var(--orange)"
        title="5+ Proyek"
        subtitle="Selesai tepat waktu"
      />
      <FloatCard
        position="bottom-[14%] -left-[8%]"
        iconBg="#e8f3ff"
        Icon={BarChart3}
        iconColor="#3b6ce1"
        title="Data Analyst"
        subtitle="Insight dari data mentah"
      />

      <div className="hidden md:flex absolute -bottom-[6%] right-[4%] w-[92px] h-[92px] rounded-full bg-white items-center justify-center shadow-[0_16px_34px_rgba(0,0,0,0.18)] border-2 border-dashed border-[var(--orange)]">
        <div className="w-[66px] h-[66px] rounded-full bg-[var(--ink)] text-white flex flex-col items-center justify-center text-[10px] font-bold text-center leading-tight">
          <Star size={16} />
          Frontend
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <div className="relative bg-gradient-to-br from-[var(--cream)] via-[#fdf7f2] to-white">
      <DotRing
        style={{
          width: 16,
          height: 16,
          borderColor: "#e14c3c",
          top: "18%",
          left: "44%",
        }}
      />
      <DotRing
        style={{
          width: 14,
          height: 14,
          borderColor: "#3b6ce1",
          top: "22%",
          right: "18%",
        }}
      />
      <DotRing
        style={{
          width: 12,
          height: 12,
          borderColor: "#3bbf6e",
          top: "48%",
          left: "38%",
        }}
      />

      <div
        id="home"
        className="relative max-w-[1300px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center px-[6vw] pt-[4vh] md:pt-[6vh] pb-[9vh]"
      >
        <div>
          <span className="text-[44px] mb-[10px] inline-block">👋</span>
          <h1 className="font-[Poppins,sans-serif] text-[2.2rem] md:text-[3.4rem] font-extrabold leading-[1.08] mb-[18px]">
            Hai! Saya
            <br />
            <span className="text-[var(--orange)]">{PROFILE.name}</span>
          </h1>
          <p className="text-[var(--muted)] text-base leading-[1.7] max-w-[46ch] mb-[30px]">
            {PROFILE.role}. Merancang antarmuka yang rapi sekaligus membaca data
            untuk mengambil keputusan yang lebih tepat.
          </p>
          <a
            href="#contact"
            className="inline-block bg-[var(--orange)] text-white font-semibold text-[15px] px-[30px] py-[15px] rounded-[10px] shadow-[0_14px_30px_-10px_rgba(244,113,60,0.55)] transition-transform duration-150 hover:-translate-y-0.5"
          >
            Hire Me
          </a>

          <div className="mt-[56px]">
            <div className="text-[var(--muted)] text-[13px] mb-4">
              Tools yang saya kuasai
            </div>
            <div className="flex gap-[14px] flex-wrap">
              {TOOLS.map((t) => (
                <BrandChip key={t.label} label={t.label} Icon={t.icon} />
              ))}
            </div>
          </div>
        </div>

        <PhotoZone />
      </div>
    </div>
  );
}
