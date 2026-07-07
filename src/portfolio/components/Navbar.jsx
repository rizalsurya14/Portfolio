import { PROFILE } from "../data/profile";

export default function Navbar() {
  return (
    <div className="flex items-center justify-between px-[6vw] py-[22px] max-w-[1300px] mx-auto">
      <div className="font-[Poppins,sans-serif] font-bold text-xl">
        {PROFILE.name.split(" ")[0]}
        <span className="text-[var(--orange)]">.dev</span>
      </div>
      <div className="hidden md:flex gap-[34px] text-[15px] font-medium">
        <a href="#home" className="font-bold hover:text-[var(--orange)]">
          Home
        </a>
        <a href="#skills" className="hover:text-[var(--orange)]">
          Keahlian
        </a>
        <a href="#projects" className="hover:text-[var(--orange)]">
          Proyek
        </a>
        <a href="#certifications" className="hover:text-[var(--orange)]">
          Sertifikat
        </a>
      </div>
      <a
        href="#contact"
        className="bg-[var(--orange)] text-white px-[22px] py-3 rounded-[10px] font-semibold text-sm"
      >
        Hubungi Saya
      </a>
    </div>
  );
}
