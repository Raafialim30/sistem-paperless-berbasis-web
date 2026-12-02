import React, { useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import ParticipantSidebar from "./ParticipantSidebar";
import ParticipantHeader from "./ParticipantHeader";
import "./ParticipantLayout.css";

function ParticipantLayout({ children }) {
  const navigate = useNavigate();

  useEffect(() => {
    // Cek apakah pelamar sudah login atau mendaftar
    const stored = sessionStorage.getItem("currentParticipant");
    if (!stored) {
      navigate("/participant/login");
    }
  }, [navigate]);

  return (
    <div className="participant-layout-container">
      <ParticipantSidebar />
      <div className="participant-layout-content">
        <ParticipantHeader />
        <main className="participant-layout-main">
          {children || <Outlet />}
        </main>
      </div>
    </div>
  );
}

export default ParticipantLayout;

