import React, { useEffect, useState } from "react";
import { dashboardApi } from "../../services/api";
import "./SuperAdminDashboard.css";

const SuperAdminDashboard = () => {
  // ===============================
  // REAL DATA FROM FLASK BACKEND
  // ===============================
  const [statistics, setStatistics] = useState([
    {
      title: "Jumlah Admin",
      value: "...",
      badge: "Total",
      icon: "admin",
    },
    {
      title: "Jumlah Kandidat",
      value: "...",
      badge: "+12%",
      icon: "users",
    },
    {
      title: "Bank Soal",
      value: "...",
      badge: "Tersedia",
      icon: "question",
    },
    {
      title: "Tes Aktif",
      value: "...",
      badge: "Sedang Berjalan",
      icon: "test",
    },
  ]);

  const [secondary, setSecondary] = useState({
    totalCompleted: 0,
    passed: 0,
    failed: 0,
  });

  const [activities, setActivities] = useState([]);
  const [trendData, setTrendData] = useState([]);
  const [hasTrendData, setHasTrendData] = useState(false);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const data = await dashboardApi.getSuperAdminStats();
        if (data.statistics) {
          setStatistics(data.statistics);
        }
        if (data.secondary) {
          setSecondary(data.secondary);
        }
        if (data.activities) {
          setActivities(data.activities);
        }
        if (data.monthlyTrend) {
          setTrendData(data.monthlyTrend);
        }
        if (data.hasTrendData !== undefined) {
          setHasTrendData(data.hasTrendData);
        }
      } catch (err) {
        console.error("Gagal mengambil data dashboard super admin:", err);
      }
    };

    fetchDashboardData();
  }, []);

  // ===============================
  // RENDER
  // ===============================

  return (
    <div className="superadmin-dashboard-wrapper">
      {/* =========================
          CONTENT
      ========================== */}
      <section className="dashboard-content">

          {/* =========================
              PAGE HEADER
          ========================== */}

          <div className="dashboard-header">

            <div>
              <h1>
                Dashboard Rekrutmen
              </h1>

              <p>
                Ringkasan aktivitas, kandidat, dan hasil assessment
                pada platform rekrutmen hari ini.
              </p>
            </div>

            <div className="header-actions">

              {/* DOWNLOAD REPORT */}

              <button
                className="button button-secondary"
                type="button"
              >
                <Icon type="download" />

                Unduh Laporan
              </button>

              {/* CREATE TEST */}

              <button
                className="button button-primary"
                type="button"
              >
                <span>+</span>

                Buat Tes Baru
              </button>

            </div>

          </div>

          {/* =========================
              STATISTICS
          ========================== */}

          <div className="statistics-grid">

            {statistics.map((stat, index) => (
              <div
                className={`stat-card stat-card-${index}`}
                key={index}
              >

                <div className="stat-top">

                  <div className="stat-icon">
                    <Icon type={stat.icon} />
                  </div>

                  <span
                    className={`stat-badge ${
                      index === 1
                        ? "positive"
                        : index === 3
                        ? "running"
                        : ""
                    }`}
                  >
                    {stat.badge}
                  </span>

                </div>

                <div className="stat-title">
                  {stat.title}
                </div>

                <div className="stat-value">
                  {stat.value}
                </div>

              </div>
            ))}

          </div>

          {/* =========================
              SECONDARY STATISTICS
          ========================== */}

          <div className="secondary-statistics">

            {/* TOTAL TES SELESAI */}

            <div className="secondary-stat-card">

              <div className="secondary-icon completed">
                <Icon type="check" />
              </div>

              <div>
                <span>
                  Total Assessment Selesai
                </span>

                <strong>
                  {secondary.totalCompleted}
                </strong>
              </div>

            </div>

            {/* JUMLAH LULUS */}

            <div className="secondary-stat-card">

              <div className="secondary-icon passed">
                <Icon type="checkCircle" />
              </div>

              <div>
                <span>
                  Kandidat Lulus
                </span>

                <strong>
                  {secondary.passed}
                </strong>
              </div>

            </div>

            {/* JUMLAH TIDAK LULUS */}

            <div className="secondary-stat-card">

              <div className="secondary-icon failed">
                <Icon type="closeCircle" />
              </div>

              <div>
                <span>
                  Kandidat Tidak Lulus
                </span>

                <strong>
                  {secondary.failed}
                </strong>
              </div>

            </div>

          </div>

          {/* =========================
              LOWER CONTENT
          ========================== */}

          <div className="dashboard-lower">

            {/* =========================
                CHART
            ========================== */}

            <div className="chart-card">

              <div className="card-header">

                <div>

                  <h3>
                    Tren Kelulusan Kandidat
                  </h3>

                  <p>
                    Statistik hasil assessment kandidat
                    dalam 6 bulan terakhir
                  </p>

                </div>

                <button
                  className="period-button"
                  type="button"
                >
                  6 Bulan Terakhir

                  <span>
                    ⌄
                  </span>
                </button>

              </div>

              {/* CHART CONTAINER */}
              {hasTrendData && trendData.length > 0 ? (
                <div className="chart-container">
                  <div className="chart-y-axis">
                    <span>100</span>
                    <span>80</span>
                    <span>60</span>
                    <span>40</span>
                    <span>20</span>
                    <span>0</span>
                  </div>

                  <div className="chart-area">
                    <div className="chart-grid-lines">
                      <span></span>
                      <span></span>
                      <span></span>
                      <span></span>
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>

                    <svg
                      className="line-chart"
                      viewBox="0 0 600 260"
                      preserveAspectRatio="none"
                    >
                      <polyline
                        fill="none"
                        stroke="#2864eb"
                        strokeWidth="3"
                        strokeLinecap="round"
                        points={trendData.map((d, i) => {
                          const x = (i / Math.max(1, trendData.length - 1)) * 560 + 20;
                          const maxVal = Math.max(10, ...trendData.map(t => t.total));
                          const y = 240 - (d.total / maxVal) * 200;
                          return `${x},${y}`;
                        }).join(" ")}
                      />
                      {trendData.map((d, i) => {
                        const x = (i / Math.max(1, trendData.length - 1)) * 560 + 20;
                        const maxVal = Math.max(10, ...trendData.map(t => t.total));
                        const y = 240 - (d.total / maxVal) * 200;
                        return (
                          <circle
                            key={i}
                            cx={x}
                            cy={y}
                            r="5"
                            fill="#2864eb"
                            stroke="#ffffff"
                            strokeWidth="2"
                          />
                        );
                      })}
                    </svg>

                    <div className="chart-months">
                      {trendData.map((d, i) => (
                        <span key={i}>{d.month}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    minHeight: "260px",
                    background: "#f8fafc",
                    borderRadius: "12px",
                    border: "1px dashed #cbd5e1",
                    margin: "12px 0",
                    textAlign: "center",
                    padding: "32px 16px",
                  }}
                >
                  <div style={{ fontSize: "36px", marginBottom: "10px", opacity: 0.6 }}>
                    📊
                  </div>
                  <strong style={{ fontSize: "15px", color: "#334155", marginBottom: "6px" }}>
                    Belum Ada Data Hasil Tes
                  </strong>
                  <p style={{ margin: 0, fontSize: "13px", color: "#64748b", maxWidth: "340px", lineHeight: "1.5" }}>
                    Diagram statistik kelulusan kandidat masih kosong karena belum ada peserta yang menyelesaikan tes seleksi di database.
                  </p>
                </div>
              )}

            </div>

            {/* =========================
                ACTIVITY
            ========================== */}

            <div className="activity-card">

              <div className="card-header">

                <div>

                  <h3>
                    Aktivitas Terbaru
                  </h3>

                </div>

                <button
                  className="view-all-button"
                  type="button"
                >
                  Lihat Semua
                </button>

              </div>

              {/* ACTIVITY LIST */}

              <div className="activity-list">

                {activities.map(
                  (activity, index) => (

                    <div
                      className="activity-item"
                      key={index}
                    >

                      {/* ACTIVITY ICON */}

                      <div
                        className={`activity-icon ${activity.type}`}
                      >

                        <Icon
                          type={
                            activity.type ===
                            "success"
                              ? "checkCircle"
                              : activity.type ===
                                "warning"
                              ? "warning"
                              : "info"
                          }
                        />

                      </div>

                      {/* ACTIVITY CONTENT */}

                      <div className="activity-content">

                        <p>
                          {activity.title}
                        </p>

                        <span>
                          {activity.time}
                        </span>

                      </div>

                    </div>

                  )
                )}

              </div>

            </div>

          </div>

        </section>

    </div>
  );
};

// =====================================================
// ICON COMPONENT
// =====================================================

const Icon = ({ type }) => {

  const commonProps = {
    width: 18,
    height: 18,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  switch (type) {

    // ===============================
    // ADMIN
    // ===============================

    case "admin":
      return (
        <svg {...commonProps}>
          <circle
            cx="12"
            cy="8"
            r="3"
          />

          <path
            d="M5 20C5 16.7 8.1 14 12 14C15.9 14 19 16.7 19 20"
          />

          <path
            d="M19 8V5"
          />

          <path
            d="M17.5 6.5H20.5"
          />
        </svg>
      );

    // ===============================
    // USERS
    // ===============================

    case "users":
      return (
        <svg {...commonProps}>

          <circle
            cx="9"
            cy="8"
            r="3"
          />

          <path
            d="M3 20C3 16.7 5.7 14 9 14C12.3 14 15 16.7 15 20"
          />

          <path
            d="M16 5.5C18.2 5.5 20 7.3 20 9.5"
          />

          <path
            d="M16 14C18.8 14.3 21 16.4 21 19"
          />

        </svg>
      );

    // ===============================
    // TEST
    // ===============================

    case "test":
      return (
        <svg {...commonProps}>

          <rect
            x="5"
            y="3"
            width="14"
            height="18"
            rx="2"
          />

          <path d="M9 7H15" />
          <path d="M9 11H15" />
          <path d="M9 15H13" />
          <path d="M9 18H11" />

        </svg>
      );

    // ===============================
    // QUESTION
    // ===============================

    case "question":
      return (
        <svg {...commonProps}>

          <circle
            cx="12"
            cy="12"
            r="9"
          />

          <path
            d="M9.5 9A2.5 2.5 0 1 1 14 11C13 11.7 12 12.3 12 14"
          />

          <path
            d="M12 17H12.01"
          />

        </svg>
      );

    // ===============================
    // SEARCH
    // ===============================

    case "search":
      return (
        <svg {...commonProps}>

          <circle
            cx="11"
            cy="11"
            r="7"
          />

          <path
            d="M20 20L16 16"
          />

        </svg>
      );

    // ===============================
    // BELL
    // ===============================

    case "bell":
      return (
        <svg {...commonProps}>

          <path
            d="M18 8A6 6 0 0 0 6 8C6 15 3 15 3 17H21C21 15 18 15 18 8Z"
          />

          <path
            d="M10 21H14"
          />

        </svg>
      );

    // ===============================
    // DOWNLOAD
    // ===============================

    case "download":
      return (
        <svg {...commonProps}>

          <path
            d="M12 3V15"
          />

          <path
            d="M7 10L12 15L17 10"
          />

          <path
            d="M5 21H19"
          />

        </svg>
      );

    // ===============================
    // CHECK
    // ===============================

    case "check":
      return (
        <svg {...commonProps}>

          <path
            d="M5 12L10 17L19 7"
          />

        </svg>
      );

    // ===============================
    // CHECK CIRCLE
    // ===============================

    case "checkCircle":
      return (
        <svg {...commonProps}>

          <circle
            cx="12"
            cy="12"
            r="9"
          />

          <path
            d="M8 12L11 15L16 9"
          />

        </svg>
      );

    // ===============================
    // CLOSE CIRCLE
    // ===============================

    case "closeCircle":
      return (
        <svg {...commonProps}>

          <circle
            cx="12"
            cy="12"
            r="9"
          />

          <path
            d="M9 9L15 15"
          />

          <path
            d="M15 9L9 15"
          />

        </svg>
      );

    // ===============================
    // INFO
    // ===============================

    case "info":
      return (
        <svg {...commonProps}>

          <circle
            cx="12"
            cy="12"
            r="9"
          />

          <path
            d="M12 11V16"
          />

          <path
            d="M12 8H12.01"
          />

        </svg>
      );

    // ===============================
    // WARNING
    // ===============================

    case "warning":
      return (
        <svg {...commonProps}>

          <path
            d="M12 3L21 20H3L12 3Z"
          />

          <path
            d="M12 9V13"
          />

          <path
            d="M12 16H12.01"
          />

        </svg>
      );

    // ===============================
    // DEFAULT
    // ===============================

    default:
      return null;
  }
};

export default SuperAdminDashboard;