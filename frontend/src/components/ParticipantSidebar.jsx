import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "./ParticipantSidebar.css";

function ParticipantSidebar() {
  const navigate = useNavigate();

  let participant = { name: "Kandidat Pelamar", position: "Departemen Cutting", initials: "KP" };
  const stored = sessionStorage.getItem("currentParticipant");
  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      participant = { ...participant, ...parsed };
    } catch (e) {}
  }

  const menuItems = [
    {
      label: "Dasbor Pelamar",
      icon: "dashboard",
      path: "/participant/dashboard",
    },
    {
      label: "Pusat Ujian / Tes",
      icon: "test",
      path: "/participant/tests",
    },
    {
      label: "Hasil & Evaluasi",
      icon: "result",
      path: "/participant/results",
    },
    {
      label: "Profil & Berkas",
      icon: "profile",
      path: "/participant/profile",
    },
  ];

  const handleLogout = () => {
    if (window.confirm("Apakah Anda yakin ingin keluar dari sesi portal pelamar?")) {
      sessionStorage.removeItem("currentParticipant");
      sessionStorage.removeItem("selectedTestId");
      sessionStorage.removeItem("testResult");
      navigate("/participant/login");
    }
  };

  return (
    <aside className="participant-sidebar">
      {/* BRAND */}
      <div className="participant-brand">
        <div className="participant-brand-logo">PT</div>
        <div className="participant-brand-text">
          <h1>Paperless Test</h1>
          <p>Portal Pelamar / Seleksi</p>
        </div>
      </div>

      {/* NAVIGATION */}
      <nav className="participant-navigation">
        <div className="participant-menu-label">MENU SELEKSI</div>

        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `participant-menu-item ${isActive ? "active" : ""}`
            }
          >
            <span className="participant-menu-icon">
              <SidebarIcon type={item.icon} />
            </span>
            <span className="participant-menu-text">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* FOOTER USER / LOGOUT */}
      <div className="participant-sidebar-bottom">
        <div className="participant-menu-label">AKUN KANDIDAT</div>
        <div className="participant-sidebar-user">
          <div className="participant-user-avatar">
            {participant.initials || (participant.name ? participant.name.slice(0, 2).toUpperCase() : "KP")}
          </div>
          <div className="participant-user-info">
            <strong>{participant.name || "Kandidat"}</strong>
            <span>{participant.position || "Pelamar"}</span>
          </div>
          <button
            type="button"
            className="participant-logout-btn"
            title="Keluar Sesi"
            onClick={handleLogout}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
          </button>
        </div>
      </div>
    </aside>
  );
}

function SidebarIcon({ type }) {
  const props = {
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  switch (type) {
    case "dashboard":
      return (
        <svg {...props}>
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
        </svg>
      );
    case "test":
      return (
        <svg {...props}>
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
          <polyline points="10 9 9 9 8 9" />
        </svg>
      );
    case "result":
      return (
        <svg {...props}>
          <line x1="18" y1="20" x2="18" y2="10" />
          <line x1="12" y1="20" x2="12" y2="4" />
          <line x1="6" y1="20" x2="6" y2="14" />
        </svg>
      );
    case "profile":
      return (
        <svg {...props}>
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      );
    default:
      return null;
  }
}

export default ParticipantSidebar;

