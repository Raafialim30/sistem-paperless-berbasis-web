import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { dashboardApi } from "../../services/api";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [statistics, setStatistics] = useState([
    {
      icon: "▣",
      label: "Total Peserta",
      value: "...",
      description: "Peserta terdaftar",
      trend: "+12%",
      trendType: "up",
    },
    {
      icon: "▤",
      label: "Total Tes",
      value: "...",
      description: "Tes tersedia",
      trend: "Aktif",
      trendType: "up",
    },
    {
      icon: "✓",
      label: "Tes Selesai",
      value: "...",
      description: "Peserta menyelesaikan tes",
      trend: "+18%",
      trendType: "up",
    },
    {
      icon: "◉",
      label: "Dalam Proses",
      value: "...",
      description: "Kandidat sedang mengerjakan",
      trend: "Aktif",
      trendType: "warning",
    },
  ]);

  const [recentTests, setRecentTests] = useState([]);
  const [recentActivities, setRecentActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAdminStats = async () => {
      try {
        const data = await dashboardApi.getAdminStats();
        if (data.statistics) {
          setStatistics(data.statistics);
        }
        if (data.recentTests) {
          setRecentTests(data.recentTests);
        }
        if (data.recentActivities) {
          setRecentActivities(data.recentActivities);
        }
      } catch (err) {
        console.error("Gagal memuat statistik admin:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchAdminStats();
  }, []);

  return (
    <main className="admin-dashboard">
      {/* =========================================
          PAGE HEADER
      ========================================= */}
      <section className="admin-dashboard-header">
        <div className="admin-dashboard-heading">
          <span className="admin-dashboard-eyebrow">
            DASHBOARD ADMIN
          </span>

          <h1>Dashboard</h1>

          <p>
            Pantau aktivitas assessment, peserta, dan hasil tes
            dalam satu halaman terintegrasi database real-time.
          </p>
        </div>

        <div className="admin-dashboard-date">
          <span className="date-icon">◷</span>

          <div>
            <span className="date-label">Hari ini</span>
            <strong>Administrator HRD</strong>
          </div>
        </div>
      </section>

      {/* =========================================
          STATISTICS
      ========================================= */}
      <section className="admin-statistics">
        {statistics.map((item, index) => (
          <article className="admin-stat-card" key={index}>
            <div className="admin-stat-top">
              <div className="admin-stat-icon">
                {item.icon}
              </div>

              <span
                className={`admin-stat-trend ${item.trendType || "up"}`}
              >
                {item.trendType === "up" ? "↗" : "●"} {item.trend || "Live"}
              </span>
            </div>

            <div className="admin-stat-content">
              <span className="admin-stat-label">
                {item.label}
              </span>

              <strong className="admin-stat-value">
                {item.value}
              </strong>

              <span className="admin-stat-description">
                {item.description}
              </span>
            </div>
          </article>
        ))}
      </section>

      {/* =========================================
          MAIN CONTENT
      ========================================= */}
      <section className="admin-dashboard-grid">

        {/* =======================================
            RECENT TESTS
        ======================================= */}
        <article className="admin-panel admin-tests-panel">
          <div className="admin-panel-header">
            <div>
              <span className="admin-panel-label">
                ASSESSMENT
              </span>

              <h2>Daftar Tes Aktif</h2>

              <p>
                Tes yang sedang dikelola dan tersedia untuk peserta.
              </p>
            </div>

            <Link
              to="/admin/tests"
              className="admin-panel-link"
            >
              Lihat Semua →
            </Link>
          </div>

          <div className="admin-test-list">
            {recentTests.length === 0 && !loading && (
              <p style={{ padding: "16px", color: "#6b7280" }}>Belum ada tes yang terdaftar di database.</p>
            )}
            {recentTests.map((test, index) => (
              <div className="admin-test-item" key={index}>
                <div className="admin-test-icon">
                  {test.name ? test.name.substring(0, 2).toUpperCase() : "TS"}
                </div>

                <div className="admin-test-information">
                  <h3>{test.name}</h3>

                  <div className="admin-test-meta">
                    <span>
                      <strong>{test.participants}</strong>{" "}
                      peserta
                    </span>

                    <span className="meta-divider">•</span>

                    <span>{test.duration}</span>
                  </div>
                </div>

                <span
                  className={`admin-status-badge ${test.statusType || "active"}`}
                >
                  <span className="status-dot"></span>
                  {test.status}
                </span>
              </div>
            ))}
          </div>

          <div className="admin-panel-footer">
            <span>
              Menampilkan {recentTests.length} tes terbaru
            </span>

            <Link
              to="/admin/tests"
              style={{ textDecoration: "none" }}
            >
              <button type="button">
                Kelola Tes
              </button>
            </Link>
          </div>
        </article>

        {/* =======================================
            QUICK ACTIONS
        ======================================= */}
        <article className="admin-panel admin-actions-panel">
          <div className="admin-panel-header compact">
            <div>
              <span className="admin-panel-label">
                AKSES CEPAT
              </span>

              <h2>Aksi Cepat</h2>

              <p>
                Kelola kebutuhan assessment dengan cepat.
              </p>
            </div>
          </div>

          <div className="admin-actions-grid">
            <Link
              to="/admin/questions/add"
              className="admin-action-card"
            >
              <div className="action-icon">✚</div>
              <div>
                <strong>Tambah Soal Baru</strong>
                <span>Input pertanyaan ke bank soal</span>
              </div>
            </Link>

            <Link
              to="/admin/participant"
              className="admin-action-card"
            >
              <div className="action-icon">👥</div>
              <div>
                <strong>Kelola Peserta</strong>
                <span>Lihat dan daftarkan kandidat seleksi</span>
              </div>
            </Link>

            <Link
              to="/admin/results"
              className="admin-action-card"
            >
              <div className="action-icon">📊</div>
              <div>
                <strong>Rekap Hasil</strong>
                <span>Evaluasi nilai dan kelulusan tes</span>
              </div>
            </Link>
          </div>
        </article>

        {/* =======================================
            RECENT ACTIVITIES
        ======================================= */}
        <article className="admin-panel admin-activities-panel">
          <div className="admin-panel-header compact">
            <div>
              <span className="admin-panel-label">
                LOG AKTIVITAS
              </span>

              <h2>Aktivitas Terbaru</h2>

              <p>
                Riwayat perubahan data dan sistem terkini.
              </p>
            </div>
          </div>

          <div className="admin-activity-list">
            {recentActivities.length === 0 && !loading && (
              <p style={{ padding: "16px", color: "#6b7280" }}>Belum ada log aktivitas.</p>
            )}
            {recentActivities.map((activity, index) => (
              <div className="admin-activity-item" key={index}>
                <div
                  className={`activity-indicator ${
                    activity.type || "info"
                  }`}
                ></div>

                <div className="activity-content">
                  <strong>{activity.title}</strong>
                  <p>{activity.description}</p>
                  <span className="activity-time">{activity.time}</span>
                </div>
              </div>
            ))}
          </div>
        </article>

      </section>
    </main>
  );
}

export default AdminDashboard;
