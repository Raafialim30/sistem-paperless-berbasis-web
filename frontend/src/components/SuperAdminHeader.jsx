import React from "react";
import { useNavigate } from "react-router-dom";
import "./SuperAdminHeader.css";

function SuperAdminHeader() {
  const navigate = useNavigate();

  let user = { name: "Super Admin", role: "Administrator", initials: "SA" };
  const stored = sessionStorage.getItem("currentUser");
  if (stored) {
    try {
      user = { ...user, ...JSON.parse(stored) };
    } catch (e) {}
  }

  const handleProfile = () => {
    navigate("/superadmin/profile");
  };

  const handleLogout = () => {
    const confirmLogout = window.confirm(
      "Apakah Anda yakin ingin keluar dari sistem?"
    );

    if (confirmLogout) {
      sessionStorage.removeItem("superAdminLoggedIn");
      navigate("/superadmin/login");
    }
  };

  return (
    <header className="superadmin-header">

      {/* =================================
          LEFT
      ================================= */}
      <div className="superadmin-header-left">
        <div className="superadmin-header-title">
          Super Admin Portal
        </div>
      </div>

      {/* =================================
          RIGHT
      ================================= */}
      <div className="superadmin-header-right">

        {/* Search */}
        <div className="superadmin-header-search">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
            <circle
              cx="11" cy="11" r="6.5"
              stroke="currentColor" strokeWidth="1.7"
            />
            <path
              d="M16 16L21 21"
              stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"
            />
          </svg>
          <input type="text" placeholder="Cari..." />
        </div>

        {/* Notification */}
        <button
          className="superadmin-header-notification"
          type="button"
          aria-label="Notifikasi"
        >
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
            <path
              d="M18 9C18 5.7 15.8 3.5 12 3.5C8.2 3.5 6 5.7 6 9V13L4 16H20L18 13V9Z"
              stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"
            />
            <path
              d="M10 19C10.5 19.8 11.2 20.2 12 20.2C12.8 20.2 13.5 19.8 14 19"
              stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"
            />
          </svg>
          <span className="notification-dot"></span>
        </button>

        {/* Divider */}
        <div className="superadmin-header-divider"></div>

        {/* Profile */}
        <button
          className="superadmin-header-profile"
          type="button"
          onClick={handleProfile}
        >
          <div className="superadmin-header-avatar">{user.initials || "SA"}</div>
          <div className="superadmin-header-user">
            <strong>{user.name}</strong>
            <span>{user.role}</span>
          </div>
          <span className="superadmin-header-chevron">▾</span>
        </button>

        {/* Logout */}
        <button
          className="superadmin-header-logout"
          type="button"
          onClick={handleLogout}
          title="Keluar"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path
              d="M10 5H6C4.9 5 4 5.9 4 7V17C4 18.1 4.9 19 6 19H10"
              stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"
            />
            <path
              d="M14 8L18 12L14 16"
              stroke="currentColor" strokeWidth="1.7"
              strokeLinecap="round" strokeLinejoin="round"
            />
            <path
              d="M18 12H9"
              stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"
            />
          </svg>
        </button>

      </div>

    </header>
  );
}

export default SuperAdminHeader;