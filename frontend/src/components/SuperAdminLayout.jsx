import React from "react";
import { Outlet } from "react-router-dom";
import SuperAdminSidebar from "./SuperAdminSidebar";
import SuperAdminHeader from "./SuperAdminHeader";
import "./SuperAdminLayout.css";

function SuperAdminLayout() {
  return (
    <div className="superadmin-layout-container">

      {/* Sidebar kiri */}
      <SuperAdminSidebar />

      {/* Area kanan: header + konten */}
      <div className="superadmin-layout-content">

        {/* Header atas */}
        <SuperAdminHeader />

        {/* Isi halaman (diisi oleh nested route via <Outlet />) */}
        <main className="superadmin-layout-main">
          <Outlet />
        </main>

      </div>

    </div>
  );
}

export default SuperAdminLayout;
