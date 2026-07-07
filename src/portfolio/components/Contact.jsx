import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const LINK_CLASS =
  "flex items-center gap-2 border border-[#333c52] px-5 py-3 rounded-[10px] text-sm hover:border-[var(--orange)] hover:text-[var(--orange)]";

export default function Contact() {
  return (
    <div
      id="contact"
      className="bg-[var(--ink)] text-white rounded-[28px] px-[6vw] py-[6vh] text-center max-w-[1300px] mx-auto mb-[8vh]"
    >
      <h2 className="font-[Poppins,sans-serif] text-[1.6rem] md:text-[2.4rem] mb-3">
        Mau kerja sama?
      </h2>

      <p className="text-[#b7c0d4] mb-7">
        Terbuka untuk proyek frontend, analisis data, atau keduanya sekaligus.
      </p>

      <div className="flex gap-[14px] justify-center flex-wrap">
        <a className={LINK_CLASS} href="mailto:arka.wijaya@email.com">
          <Mail size={16} />
          rizalsurya100@gmail.com
        </a>

        <a
          className={LINK_CLASS}
          href="https://github.com/rizalsurya14"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaGithub size={16} />
          GitHub
        </a>

        <a
          className={LINK_CLASS}
          href="https://www.linkedin.com/in/rizal-surya-12b67a288/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaLinkedin size={16} />
          LinkedIn
        </a>
      </div>
    </div>
  );
}
