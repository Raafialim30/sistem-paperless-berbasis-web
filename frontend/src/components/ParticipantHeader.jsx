import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./ParticipantHeader.css";

function ParticipantHeader() {
  const location = useLocation();
  const navigate = useNavigate();

  let participant = { name: "Kandidat Pelamar", position: "Pelamar", status: "Sedang Proses", initials: "KP" };
  const stored = sessionStorage.getItem("currentParticipant");
  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      participant = { ...participant, ...parsed };
    } catch (e) {}
  }

  const getPageTitle = () => {
    if (location.pathname.includes("/tests")) {
      return "Pusat Ujian / Tes";
    }
    if (location.pathname.includes("/results")) {
      return "Hasil & Evaluasi";
    }
    if (location.pathname.includes("/profile")) {
      return "Profil & Berkas";
    }
    return "Dasbor Pelamar";
  };

  const getStatusBadge = () => {
    const s = participant.status || "Belum Mulai";
    if (s === "Selesai") {
      return <span className="header-status-badge completed">● Selesai Tes</span>;
    }
    if (s === "Sedang Proses") {
      return <span className="header-status-badge in-progress">● Dalam Seleksi</span>;
    }
    return <span className="header-status-badge pending">● Siap Ujian</span>;
  };

  return (
    <header className="participant-header">
      {/* BREADCRUMB */}
      <div className="participant-header-left">
        <div className="participant-breadcrumb">
          <span>Portal Pelamar</span>
          <span className="participant-breadcrumb-arrow">›</span>
          <strong>{getPageTitle()}</strong>
        </div>
      </div>

      {/* RIGHT CONTROLS */}
      <div className="participant-header-right">
        {getStatusBadge()}

        <button
          type="button"
          className="participant-notification-button"
          onClick={() => alert("Pengumuman: Pastikan koneksi internet stabil selama mengerjakan ujian online.")}
          title="Notifikasi"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
          </svg>
          <span className="participant-notification-dot"></span>
        </button>

        <div
          className="participant-header-profile"
          onClick={() => navigate("/participant/profile")}
          style={{ cursor: "pointer" }}
          title="Buka Profil"
        >
          <div className="participant-header-avatar">
            {participant.initials || (participant.name ? participant.name.slice(0, 2).toUpperCase() : "KP")}
          </div>
          <div className="participant-header-user">
            <strong>{participant.name}</strong>
            <span>{participant.position}</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default ParticipantHeader;

