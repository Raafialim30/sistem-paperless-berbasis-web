import React from "react";
import { useLocation } from "react-router-dom";
import "./AdminHeader.css";

function AdminHeader() {
  const location = useLocation();

  let user = { name: "Admin HRD", role: "Admin", initials: "AD" };
  const stored = sessionStorage.getItem("currentUser");
  if (stored) {
    try {
      user = { ...user, ...JSON.parse(stored) };
    } catch (e) {}
  }

  const getPageTitle = () => {

    if (location.pathname.includes("/participant")) {
      return "Kelola Peserta";
    }

    if (location.pathname.includes("/questions")) {
      return "Bank Soal";
    }

    if (location.pathname.includes("/tests")) {
      return "Pengelolaan Tes";
    }

    if (location.pathname.includes("/results")) {
      return "Hasil Tes";
    }

    if (location.pathname.includes("/profile")) {
      return "Profil";
    }

    return "Dasbor";
  };

  return (
    <header className="admin-header">

      {/* =====================================
          LEFT
      ====================================== */}

      <div className="admin-header-left">

        <div className="admin-breadcrumb">
          <span>Beranda</span>

          <span className="admin-breadcrumb-arrow">
            ›
          </span>

          <strong>
            {getPageTitle()}
          </strong>
        </div>

      </div>


      {/* =====================================
          RIGHT
      ====================================== */}

      <div className="admin-header-right">

        <button
          type="button"
          className="admin-notification-button"
          onClick={() =>
            alert("Tidak ada notifikasi baru.")
          }
        >
          ♧

          <span className="admin-notification-dot"></span>
        </button>


        <div className="admin-header-profile">
          <div className="admin-header-avatar">
            {user.initials || "AD"}
          </div>

          <div className="admin-header-user">
            <strong>
              {user.name}
            </strong>

            <span>
              {user.role}
            </span>
          </div>
        </div>

      </div>

    </header>
  );
}

export default AdminHeader;