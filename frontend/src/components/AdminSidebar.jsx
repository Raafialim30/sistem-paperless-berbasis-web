import React from "react";
import { NavLink } from "react-router-dom";
import "./AdminSidebar.css";

function AdminSidebar() {
  const menuItems = [
    {
      label: "Dasbor",
      icon: "dashboard",
      path: "/admin/dashboard",
    },
    {
      label: "Kelola Peserta",
      icon: "participant",
      path: "/admin/participant",
    },
    {
      label: "Bank Soal",
      icon: "questions",
      path: "/admin/questions",
    },
    {
      label: "Pengelolaan Tes",
      icon: "test",
      path: "/admin/tests",
    },
    {
      label: "Hasil Tes",
      icon: "result",
      path: "/admin/results",
    },
  ];

  return (
    <aside className="admin-sidebar">

      {/* =====================================
          BRAND
      ====================================== */}

      <div className="admin-brand">

        <div className="admin-brand-logo">
          PT
        </div>

        <div className="admin-brand-text">
          <h1>Paperless Test</h1>
          <p>Admin Portal</p>
        </div>

      </div>


      {/* =====================================
          NAVIGATION
      ====================================== */}

      <nav className="admin-navigation">

        <div className="admin-menu-label">
          MENU UTAMA
        </div>

        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `admin-menu-item ${
                isActive ? "active" : ""
              }`
            }
          >

            <span className="admin-menu-icon">
              <SidebarIcon type={item.icon} />
            </span>

            <span className="admin-menu-text">
              {item.label}
            </span>

          </NavLink>
        ))}

      </nav>


      {/* =====================================
          ACCOUNT
      ====================================== */}

      <div className="admin-sidebar-bottom">

        <div className="admin-menu-label">
          AKUN
        </div>

        <NavLink
          to="/admin/profile"
          className={({ isActive }) =>
            `admin-menu-item ${
              isActive ? "active" : ""
            }`
          }
        >

          <span className="admin-menu-icon">
            <SidebarIcon type="profile" />
          </span>

          <span className="admin-menu-text">
            Profil
          </span>

        </NavLink>

      </div>


      {/* =====================================
          ADMIN INFO
      ====================================== */}

      <div className="admin-sidebar-user">

        <div className="admin-user-avatar">
          A
        </div>

        <div className="admin-user-info">

          <strong>Admin</strong>

          <span>
            Administrator
          </span>

        </div>

        <span className="admin-user-status"></span>

      </div>

    </aside>
  );
}


/* =========================================
   SIDEBAR ICON
========================================= */

function SidebarIcon({ type }) {

  const icons = {
    dashboard: "▦",
    participant: "♙",
    questions: "▤",
    test: "▣",
    result: "▥",
    profile: "◉",
  };

  return (
    <span>
      {icons[type] || "•"}
    </span>
  );
}


export default AdminSidebar;