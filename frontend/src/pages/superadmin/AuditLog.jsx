import React, { useMemo, useState, useEffect, useCallback } from "react";
import { auditLogApi } from "../../services/api";
import "./AuditLog.css";

function AuditLog() {
  // ==========================================
  // REAL DATA DARI DATABASE MYSQL
  // ==========================================

  const [logs, setLogs] = useState([]);

  const loadLogs = useCallback(async () => {
    try {
      const data = await auditLogApi.getLogs();
      setLogs(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Gagal memuat audit log:", err);
    }
  }, []);

  useEffect(() => {
    loadLogs();
  }, [loadLogs]);

  // ==========================================
  // STATE
  // ==========================================

  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("Semua");
  const [visibleCount, setVisibleCount] = useState(4);

  // ==========================================
  // FILTER DATA
  // ==========================================

  const filteredLogs = useMemo(() => {
    const keyword = search.toLowerCase().trim();

    return logs.filter((log) => {
      const matchSearch =
        log.user.toLowerCase().includes(keyword) ||
        log.action.toLowerCase().includes(keyword) ||
        log.ip.toLowerCase().includes(keyword) ||
        log.module.toLowerCase().includes(keyword);

      const matchFilter =
        activeFilter === "Semua" ||
        log.type === activeFilter;

      return matchSearch && matchFilter;
    });
  }, [logs, search, activeFilter]);

  const displayedLogs = filteredLogs.slice(
    0,
    visibleCount
  );

  // ==========================================
  // EXPORT CSV
  // ==========================================

  const handleExportCSV = () => {
    if (filteredLogs.length === 0) {
      alert("Tidak ada data audit log untuk diekspor.");
      return;
    }

    const header = [
      "Waktu",
      "Pengguna",
      "Aktivitas",
      "IP Address",
      "Modul",
      "Jenis",
      "Status",
    ];

    const rows = filteredLogs.map((log) => [
      `${log.day} ${log.time}`,
      log.user,
      log.action,
      log.ip,
      log.module,
      log.type,
      log.status,
    ]);

    const csvContent = [header, ...rows]
      .map((row) =>
        row
          .map(
            (value) =>
              `"${String(value).replace(/"/g, '""')}"`
          )
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "audit-log.csv";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  // ==========================================
  // LOAD MORE
  // ==========================================

  const handleLoadMore = () => {
    setVisibleCount((current) =>
      Math.min(current + 4, filteredLogs.length)
    );
  };

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <div className="audit-log-page-wrapper">
      <section className="audit-content">

        {/* ==================================
            PAGE HEADER
        ================================== */}

        <div className="audit-page-title">

          <div className="audit-title-text">
            <span className="audit-eyebrow">
              SISTEM & KEAMANAN
            </span>

            <h1>Audit Log</h1>

            <p>
              Catatan kronologis semua aktivitas
              sistem dan tindakan pengguna.
            </p>
          </div>

          <div className="audit-title-actions">

            <button
              type="button"
              className="audit-filter-button"
            >
              ☰
              <span>Filter</span>
            </button>

            <button
              type="button"
              className="audit-export-button"
              onClick={handleExportCSV}
            >
              ↓
              <span>Ekspor CSV</span>
            </button>

          </div>
        </div>

        {/* ==================================
            SEARCH + FILTER
        ================================== */}

        <div className="audit-filter-card">

          <div className="audit-search">

            <span>⌕</span>

            <input
              type="text"
              placeholder="Cari berdasarkan nama, aktivitas, atau IP..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setVisibleCount(4);
              }}
            />

            {search && (
              <button
                type="button"
                className="audit-clear-search"
                onClick={() => {
                  setSearch("");
                  setVisibleCount(4);
                }}
              >
                ×
              </button>
            )}

          </div>

          <div className="audit-filter-buttons">

            <button
              type="button"
              className={
                activeFilter === "Semua"
                  ? "active"
                  : ""
              }
              onClick={() => {
                setActiveFilter("Semua");
                setVisibleCount(4);
              }}
            >
              Semua
            </button>

            <button
              type="button"
              className={
                activeFilter === "Login/Logout"
                  ? "active"
                  : ""
              }
              onClick={() => {
                setActiveFilter("Login/Logout");
                setVisibleCount(4);
              }}
            >
              Login/Logout
            </button>

            <button
              type="button"
              className={
                activeFilter === "Perubahan Data"
                  ? "active"
                  : ""
              }
              onClick={() => {
                setActiveFilter("Perubahan Data");
                setVisibleCount(4);
              }}
            >
              Perubahan Data
            </button>

            <button
              type="button"
              className={
                activeFilter === "Pengaturan"
                  ? "active"
                  : ""
              }
              onClick={() => {
                setActiveFilter("Pengaturan");
                setVisibleCount(4);
              }}
            >
              Pengaturan
            </button>

          </div>
        </div>

        {/* ==================================
            AUDIT LIST
        ================================== */}

        <div className="audit-log-card">

          {displayedLogs.length > 0 ? (

            displayedLogs.map((log, index) => (

              <div
                className={`audit-log-item ${
                  log.status === "Gagal"
                    ? "failed"
                    : ""
                }`}
                key={log.id}
              >

                {/* TIME */}

                <div className="audit-time">
                  <strong>{log.day}</strong>
                  <span>{log.time}</span>
                </div>

                {/* TIMELINE */}

                <div className="audit-timeline">

                  <div
                    className={`audit-dot ${
                      log.status === "Gagal"
                        ? "failed"
                        : ""
                    }`}
                  />

                  {index <
                    displayedLogs.length - 1 && (
                    <div className="audit-line" />
                  )}

                </div>

                {/* ACTIVITY */}

                <div className="audit-activity">

                  <div className="audit-activity-top">

                    <div className="audit-activity-content">

                      <h3>{log.user}</h3>

                      <p>{log.action}</p>

                    </div>

                    <span
                      className={`audit-status ${
                        log.status === "Sukses"
                          ? "success"
                          : "failed"
                      }`}
                    >
                      <span className="audit-status-dot" />
                      {log.status.toUpperCase()}
                    </span>

                  </div>

                  <div className="audit-meta">

                    <span>
                      ▣ {log.ip}
                    </span>

                    <span>
                      ◷ Modul: {log.module}
                    </span>

                  </div>

                </div>

              </div>

            ))

          ) : (

            <div className="audit-empty">

              <div className="audit-empty-icon">
                ⌕
              </div>

              <strong>
                Tidak ada aktivitas
              </strong>

              <span>
                Tidak ada aktivitas yang sesuai
                dengan pencarian.
              </span>

            </div>

          )}

          {/* LOAD MORE */}

          {displayedLogs.length <
            filteredLogs.length && (

            <button
              type="button"
              className="audit-load-more"
              onClick={handleLoadMore}
            >
              Muat Lebih Banyak
              <span>⌄</span>
            </button>

          )}

        </div>

      </section>
    </div>
  );
}

export default AuditLog;