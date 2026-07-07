// src/components/PhotoCard.jsx
import { Award, BarChart3, Star } from "lucide-react";
import profileImage from "../assets/profile.png";

export default function PhotoCard() {
  return (
    <div className="photo-zone">
      <div className="photo-frame">
        <img src={profileImage} alt="Foto profil" />
      </div>

      <div className="float-card float-1">
        <div className="float-icon" style={{ background: "var(--orange-dim)" }}>
          <Award size={20} color="var(--orange)" />
        </div>
        <div>
          <div className="float-title">5+ Proyek</div>
          <div className="float-sub">Selesai tepat waktu</div>
        </div>
      </div>

      <div className="float-card float-2">
        <div className="float-icon" style={{ background: "#e8f3ff" }}>
          <BarChart3 size={20} color="#3b6ce1" />
        </div>
        <div>
          <div className="float-title">Data Analyst</div>
          <div className="float-sub">Insight dari data mentah</div>
        </div>
      </div>

      <div className="badge-circle">
        <div className="badge-circle-inner">
          <Star size={16} />
          Frontend
        </div>
      </div>
    </div>
  );
}
