import React from "react";
import { NavLink } from "react-router-dom";
import "./SuperAdminSidebar.css";

function SuperAdminSidebar() {
  const menuItems = [
    {
      label: "Dasbor",
      icon: "dashboard",
      path: "/superadmin/dashboard",
    },
    {
      label: "Kelola Admin",
      icon: "admin",
      path: "/superadmin/admin",
    },
    {
      label: "Kelola Peserta",
      icon: "participant",
      path: "/superadmin/participant",
    },
    {
      label: "Bank Soal",
      icon: "questions",
      path: "/superadmin/questions",
    },
    {
      label: "Pengelolaan Tes",
      icon: "test",
      path: "/superadmin/tests",
    },
    {
      label: "Kategori Nilai",
      icon: "category",
      path: "/superadmin/categories",
    },
    {
      label: "Hasil Tes",
      icon: "result",
      path: "/superadmin/results",
    },
    {
      label: "Audit Log",
      icon: "audit",
      path: "/superadmin/audit-log",
    },
    {
      label: "Pengaturan Sistem",
      icon: "settings",
      path: "/superadmin/settings",
    },
  ];

  return (
    <aside className="superadmin-sidebar">

      {/* =================================
          BRAND
      ================================= */}

      <div className="superadmin-brand">

        <div className="superadmin-brand-logo">
          <span>PT</span>
        </div>

        <div className="superadmin-brand-text">
          <h1>Paperless Test</h1>
          <p>Super Admin Portal</p>
        </div>

      </div>


      {/* =================================
          NAVIGATION
      ================================= */}

      <nav className="superadmin-navigation">

        <div className="superadmin-menu-label">
          MENU UTAMA
        </div>

        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `superadmin-menu-item ${
                isActive ? "active" : ""
              }`
            }
          >

            <span className="superadmin-menu-icon">
              <SidebarIcon type={item.icon} />
            </span>

            <span className="superadmin-menu-text">
              {item.label}
            </span>

          </NavLink>
        ))}

      </nav>


      {/* =================================
          BOTTOM
      ================================= */}

      <div className="superadmin-sidebar-bottom">

        <div className="superadmin-menu-label">
          AKUN
        </div>

        <NavLink
          to="/superadmin/profile"
          className={({ isActive }) =>
            `superadmin-menu-item ${
              isActive ? "active" : ""
            }`
          }
        >
          <span className="superadmin-menu-icon">
            <SidebarIcon type="profile" />
          </span>

          <span className="superadmin-menu-text">
            Profil
          </span>
        </NavLink>

      </div>


      {/* =================================
          ADMIN INFO
      ================================= */}

      <div className="superadmin-sidebar-user">

        <div className="superadmin-user-avatar">
          SA
        </div>

        <div className="superadmin-user-info">

          <strong>Super Admin</strong>

          <span>Administrator</span>

        </div>

        <span className="superadmin-user-status"></span>

      </div>

    </aside>
  );
}


/* =====================================
   ICON COMPONENT
===================================== */

function SidebarIcon({ type }) {

  const commonProps = {
    width: 17,
    height: 17,
    viewBox: "0 0 24 24",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
  };


  switch (type) {

    case "dashboard":
      return (
        <svg {...commonProps}>
          <rect
            x="3"
            y="3"
            width="7"
            height="7"
            rx="1.5"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <rect
            x="14"
            y="3"
            width="7"
            height="7"
            rx="1.5"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <rect
            x="3"
            y="14"
            width="7"
            height="7"
            rx="1.5"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <rect
            x="14"
            y="14"
            width="7"
            height="7"
            rx="1.5"
            stroke="currentColor"
            strokeWidth="1.7"
          />
        </svg>
      );


    case "admin":
      return (
        <svg {...commonProps}>
          <circle
            cx="12"
            cy="8"
            r="3"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <path
            d="M5 20C5.7 16.7 8.2 15 12 15C15.8 15 18.3 16.7 19 20"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );


    case "participant":
      return (
        <svg {...commonProps}>
          <circle
            cx="9"
            cy="8"
            r="3"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <path
            d="M3.5 20C4.1 16.8 6 15 9 15C12 15 13.9 16.8 14.5 20"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M16 5.5C17.9 5.8 19.2 7.1 19.2 9C19.2 10.5 18.4 11.6 17.2 12.2"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );


    case "questions":
      return (
        <svg {...commonProps}>
          <rect
            x="4"
            y="3"
            width="16"
            height="18"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <path
            d="M8 8H16"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M8 12H16"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M8 16H13"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );


    case "test":
      return (
        <svg {...commonProps}>
          <rect
            x="4"
            y="4"
            width="16"
            height="16"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <path
            d="M8 9H16"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M8 13H16"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M8 17H12"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );


    case "category":
      return (
        <svg {...commonProps}>
          <path
            d="M5 5H10L12 7H19V19H5V5Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M8 12H16"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M8 15H14"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );


    case "result":
      return (
        <svg {...commonProps}>
          <path
            d="M5 20V10"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M12 20V5"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M19 20V8"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );


    case "audit":
      return (
        <svg {...commonProps}>
          <circle
            cx="12"
            cy="12"
            r="8"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <path
            d="M12 7V12L15 14"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );


    case "settings":
      return (
        <svg {...commonProps}>
          <circle
            cx="12"
            cy="12"
            r="3"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <path
            d="M19.4 15C19.8 14.4 20 13.7 20 13L22 12L20 11C20 10.3 19.8 9.6 19.4 9L20.5 7.2L18.8 5.5L17 6.6C16.4 6.2 15.7 6 15 6L14 4H10L9 6C8.3 6 7.6 6.2 7 6.6L5.2 5.5L3.5 7.2L4.6 9C4.2 9.6 4 10.3 4 11L2 12L4 13C4 13.7 4.2 14.4 4.6 15L3.5 16.8L5.2 18.5L7 17.4C7.6 17.8 8.3 18 9 18L10 20H14L15 18C15.7 18 16.4 17.8 17 17.4L18.8 18.5L20.5 16.8L19.4 15Z"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </svg>
      );


    case "profile":
      return (
        <svg {...commonProps}>
          <circle
            cx="12"
            cy="8"
            r="3"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <path
            d="M5 20C5.8 16.7 8.1 15 12 15C15.9 15 18.2 16.7 19 20"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );


    default:
      return null;
  }
}

export default SuperAdminSidebar;