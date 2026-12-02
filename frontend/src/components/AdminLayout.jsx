import React from "react";
import { Outlet } from "react-router-dom";
import AdminSidebar from "./AdminSidebar";
import AdminHeader from "./AdminHeader";
import "./AdminLayout.css";

function AdminLayout({ children }) {
  return (
    <div className="admin-layout-container">

      <AdminSidebar />

      <div className="admin-layout-content">

        <AdminHeader />

        <main className="admin-layout-main">
          {children || <Outlet />}
        </main>

      </div>

    </div>
  );
}

export default AdminLayout;