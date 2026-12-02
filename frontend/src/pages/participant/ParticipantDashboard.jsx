import React, { useEffect, useState, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import { participantApi, testApi } from "../../services/api";
import "./ParticipantDashboard.css";

function ParticipantDashboard() {
  const navigate = useNavigate();

  const [participant, setParticipant] = useState(null);
  const [tests, setTests] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadDashboardData = useCallback(async (partId) => {
    try {
      // Ambil data summary pelamar dari backend
      const sumData = await participantApi.getParticipantSummary(partId);
      if (sumData) {
        setSummary(sumData);
        setParticipant(sumData.participant);
        setTests(sumData.tests || []);
      }
    } catch (err) {
      console.error("Gagal memuat summary pelamar:", err);
      // Fallback: ambil daftar tes umum
      try {
        const testsData = await testApi.getTests();
        setTests(testsData || []);
      } catch (e) {}
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const stored = sessionStorage.getItem("currentParticipant");
    if (!stored) {
      navigate("/participant/login");
      return;
    }

    try {
      const parsed = JSON.parse(stored);
      setParticipant(parsed);
      loadDashboardData(parsed.id);
    } catch (e) {
      navigate("/participant/login");
    }
  }, [navigate, loadDashboardData]);

  const handleStartTest = (testId) => {
    sessionStorage.setItem("selectedTestId", testId);
    navigate("/participant/instruction");
  };

  const getStatusColor = (status) => {
    if (status === "Selesai") return "status-success";
    if (status === "Sedang Proses") return "status-warning";
    return "status-neutral";
  };

  if (loading) {
    return (
      <div className="participant-dash-page" style={{ padding: "32px", textAlign: "center" }}>
        <p>Memuat ringkasan dasbor kandidat...</p>
      </div>
    );
  }

  return (
    <div className="participant-dash-page">
      {/* =========================================
          PAGE HEADER
      ========================================= */}
      <section className="participant-dash-header">
        <div className="participant-dash-heading">
          <span className="participant-dash-eyebrow">BERANDA KANDIDAT</span>
          <h1>Dasbor Seleksi Pelamar</h1>
          <p>
            Selamat datang, <strong>{participant?.name || "Kandidat"}</strong>! Pantau tahapan rekrutmen,
            kerjakan modul evaluasi kognitif paperless, dan lihat hasil penilaian Anda secara terpusat.
          </p>
        </div>

        <div className="participant-dash-date-badge">
          <span className="badge-icon">◷</span>
          <div>
            <span className="badge-sub">Status Seleksi</span>
            <strong className={`status-pill ${getStatusColor(participant?.status)}`}>
              {participant?.status || "Sedang Proses"}
            </strong>
          </div>
        </div>
      </section>

      {/* =========================================
          STATISTICS CARDS (METRICS)
      ========================================= */}
      <section className="participant-dash-metrics">
        {/* CARD 1: POSISI */}
        <div className="metric-card">
          <div className="metric-header">
            <span className="metric-title">POSISI DILAMAR</span>
            <span className="metric-icon blue">💼</span>
          </div>
          <div className="metric-value">{participant?.position || "Staff"}</div>
          <div className="metric-footer">
            Pendidikan: <strong>{participant?.education || "S1"}</strong>
          </div>
        </div>

        {/* CARD 2: TOTAL MODUL */}
        <div className="metric-card">
          <div className="metric-header">
            <span className="metric-title">MODUL TES TERSEDIA</span>
            <span className="metric-icon indigo">📝</span>
          </div>
          <div className="metric-value">{tests.length || 3} Modul</div>
          <div className="metric-footer">
            Penalaran, Psikotes, & Buta Warna
          </div>
        </div>

        {/* CARD 3: STATUS TES / SKOR */}
        <div className="metric-card">
          <div className="metric-header">
            <span className="metric-title">SKOR ASSESSMENT</span>
            <span className="metric-icon green">★</span>
          </div>
          <div className="metric-value">
            {summary?.stats?.score !== null && summary?.stats?.score !== undefined
              ? `${summary.stats.score} Poin`
              : participant?.score !== null && participant?.score !== undefined
              ? `${participant.score} Poin`
              : "Belum Ada"}
          </div>
          <div className="metric-footer">
            Status: <strong>{participant?.test_status || summary?.stats?.testStatus || "Menunggu Pengerjaan"}</strong>
          </div>
        </div>

        {/* CARD 4: NIK TERDAFTAR */}
        <div className="metric-card">
          <div className="metric-header">
            <span className="metric-title">IDENTITAS TERVERIFIKASI</span>
            <span className="metric-icon amber">🪪</span>
          </div>
          <div className="metric-value" style={{ fontSize: "1.1rem", letterSpacing: "1px" }}>
            {participant?.nik || "-"}
          </div>
          <div className="metric-footer">
            Email: <strong>{participant?.email || "-"}</strong>
          </div>
        </div>
      </section>

      {/* =========================================
          ANNOUNCEMENT / HERO BANNER
      ========================================= */}
      <section className="participant-banner-card">
        <div className="banner-content">
          <span className="banner-tag">PETUNJUK SISTEM PAPERLESS</span>
          <h2>Prosedur Pelaksanaan Tes Seleksi Mandiri</h2>
          <p>
            Sistem Paperless Recruitment dirancang untuk menyajikan tes kognitif dan kepribadian yang transparan,
            cepat, dan efisien. Pastikan Anda berada di lingkungan yang kondusif sebelum menekan tombol mulai pada masing-masing modul tes di bawah ini.
          </p>
          <div className="banner-steps">
            <div className="step-item">
              <span className="step-num">1</span>
              <span>Pilih Modul Ujian</span>
            </div>
            <div className="step-arrow">→</div>
            <div className="step-item">
              <span className="step-num">2</span>
              <span>Jawab dengan Integritas</span>
            </div>
            <div className="step-arrow">→</div>
            <div className="step-item">
              <span className="step-num">3</span>
              <span>Evaluasi & Hasil Real-Time</span>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          MODUL TES AKTIF (TEST CARDS)
      ========================================= */}
      <section className="participant-section-box">
        <div className="section-header-row">
          <div>
            <h3>Daftar Modul Ujian Paperless</h3>
            <p>Silakan klik modul tes yang ditugaskan kepada Anda untuk memulai pengerjaan.</p>
          </div>
          <Link to="/participant/tests" className="view-all-link">
            Lihat Pusat Ujian ›
          </Link>
        </div>

        <div className="test-cards-grid">
          {tests.length > 0 ? (
            tests.map((t) => {
              const isAssigned = participant?.test_id === t.id || participant?.testId === t.id;
              const isDone = participant?.status === "Selesai" && isAssigned;

              return (
                <div key={t.id} className={`test-item-card ${isAssigned ? "assigned-highlight" : ""}`}>
                  <div className="test-card-top">
                    <span className="test-badge-category">{t.categoryName || t.category_name}</span>
                    <span className="test-badge-time">⏱ {t.duration} Menit</span>
                  </div>

                  <h4 className="test-item-title">{t.name}</h4>
                  <p className="test-item-desc">
                    {t.description || `Assessment ${t.name} untuk seleksi pelamar secara terpadu.`}
                  </p>

                  <div className="test-specs-list">
                    <div className="spec-row">
                      <span>Jumlah Soal</span>
                      <strong>{t.questionCount} Butir</strong>
                    </div>
                    <div className="spec-row">
                      <span>Passing Score</span>
                      <strong>{t.passingScore ? `${t.passingScore}%` : "Standar Kualitatif"}</strong>
                    </div>
                    <div className="spec-row">
                      <span>Status Anda</span>
                      <strong className={isDone ? "color-success" : "color-pending"}>
                        {isDone ? "✓ Selesai Dikerjakan" : isAssigned ? "● Ditugaskan" : "Tersedia"}
                      </strong>
                    </div>
                  </div>

                  <div className="test-card-action">
                    {isDone ? (
                      <button
                        type="button"
                        className="btn-card-action done"
                        onClick={() => navigate("/participant/results")}
                      >
                        Lihat Lembar Hasil Ujian
                      </button>
                    ) : (
                      <button
                        type="button"
                        className="btn-card-action start"
                        onClick={() => handleStartTest(t.id)}
                      >
                        Mulai Kerjakan Tes →
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          ) : (
            <div className="empty-tests-state">
              <p>Memuat modul tes dari database...</p>
            </div>
          )}
        </div>
      </section>

      {/* =========================================
          FOOTER INFO / HELPDESK
      ========================================= */}
      <section className="participant-footer-support">
        <div className="support-info">
          <strong>Butuh bantuan teknis selama tes berlangsung?</strong>
          <p>Hubungi panitia seleksi HRD atau pengawas ujian melalui email: <em>hrd@paperless.id</em></p>
        </div>
      </section>
    </div>
  );
}

export default ParticipantDashboard;

