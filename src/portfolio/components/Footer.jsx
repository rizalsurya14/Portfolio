import { PROFILE } from "../data/profile";

export default function Footer() {
  return (
    <div className="text-center px-[6vw] pb-10 text-[var(--muted)] text-[13px]">
      © {new Date().getFullYear()} {PROFILE.name}. Dibangun dengan React.
    </div>
  );
}
