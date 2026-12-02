import React, { useState } from "react";
import TesDasar from "./TesDasar";
import TesPenalaran from "./TesPenalaran";
import AdminDashboard from "./AdminDashboard";
import "./index.css";

export default function App() {
  // Mode navigasi utama: "ujian" | "admin"
  const [viewMode, setViewMode] = useState("ujian");

  // Tahap ujian pelamar: 1 (Tes Dasar) -> 2 (Tes Penalaran) -> 3 (Selesai/Ringkasan)
  const [examStep, setExamStep] = useState(1);

  // Data pelamar yang dibawa antar tahap
  const [pesertaInfo, setPesertaInfo] = useState({
    pesertaId: null,
    nama: "",
    tanggal: "",
    pabrik: "Stella Cutting",
    skorTes1: 0,
    rincianTes1: null,
  });

  // Hasil akhir Tes Penalaran (Lembar 2)
  const [hasilTes2, setHasilTes2] = useState(null);

  // Callback selesai Lembar 1
  const handleTes1Complete = (data) => {
    setPesertaInfo((prev) => ({
      ...prev,
      pesertaId: data.pesertaId,
      nama: data.nama,
      tanggal: data.tanggal,
      pabrik: data.pabrik,
      skorTes1: data.skorTes1,
      rincianTes1: data.rincianTes1,
    }));
    setExamStep(2);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Callback selesai Lembar 2
  const handleTes2Complete = (resultData) => {
    setHasilTes2(resultData);
    setExamStep(3);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Ulangi / Mulai Ujian Baru
  const handleRestart = () => {
    setExamStep(1);
    setPesertaInfo({
      pesertaId: null,
      nama: "",
      tanggal: "",
      pabrik: "Stella Cutting",
      skorTes1: 0,
      rincianTes1: null,
    });
    setHasilTes2(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="app-main-layout">
      {/* GLOBAL TOP NAVIGATION */}
      <nav className="global-nav">
        <div className="global-nav-inner">
          <div className="global-brand" onClick={() => setViewMode("ujian")}>
            <img src="/assets/logo_stella.png" alt="Stella Logo" className="global-logo" />
            <div>
              <span className="global-title">Sistem Paperless Rekrutmen Karyawan</span>
              <span className="global-tag">Departemen Cutting</span>
            </div>
          </div>

          <div className="global-nav-buttons">
            <button
              type="button"
              className={`nav-btn ${viewMode === "ujian" ? "active" : ""}`}
              onClick={() => setViewMode("ujian")}
            >
              📝 Portal Lembar Ujian
            </button>
            <button
              type="button"
              className={`nav-btn ${viewMode === "admin" ? "active" : ""}`}
              onClick={() => setViewMode("admin")}
            >
              🔒 Portal Admin HRD
            </button>
          </div>
        </div>
      </nav>

      {/* CONTENT AREA */}
      <div className="app-content-body">
        {viewMode === "admin" ? (
          <AdminDashboard onBackToExam={() => setViewMode("ujian")} />
        ) : (
          <div>
            {/* STEP PROGRESS BAR UNTUK PELAMAR */}
            {examStep < 3 && (
              <div className="exam-progress-tracker">
                <div className={`step-item ${examStep >= 1 ? "active" : ""}`}>
                  <span className="step-circle">1</span>
                  <span className="step-label">Lembar 1: Tes Dasar (Hitungan & Mandarin)</span>
                </div>
                <div className="step-line"></div>
                <div className={`step-item ${examStep >= 2 ? "active" : ""}`}>
                  <span className="step-circle">2</span>
                  <span className="step-label">Lembar 2: Tes Penalaran Pola (36 Soal)</span>
                </div>
              </div>
            )}

            {/* TAHAP 1: LEMBAR 1 (TES DASAR) */}
            {examStep === 1 && (
              <TesDasar onComplete={handleTes1Complete} />
            )}

            {/* TAHAP 2: LEMBAR 2 (TES PENALARAN) */}
            {examStep === 2 && (
              <TesPenalaran
                pesertaInfo={pesertaInfo}
                onComplete={handleTes2Complete}
              />
            )}

            {/* TAHAP 3: RINGKASAN HASIL UJIAN */}
            {examStep === 3 && (
              <div className="result-page-wrapper">
                <div className="result-card">
                  <div className="result-header">
                    <img
                      src="/assets/logo_stella.png"
                      alt="Logo Stella"
                      style={{ height: "60px", marginBottom: "1rem" }}
                    />
                    <h1 className="result-title">Hasil Ujian Seleksi Karyawan Baru</h1>
                    <p className="result-subtitle">
                      Paperless Assessment System - Departemen Cutting PT Stella
                    </p>
                  </div>

                  {/* KARTU STATUS KELULUSAN */}
                  <div
                    className={`status-banner ${
                      hasilTes2?.status_tes2 === "LULUS" ? "status-pass" : "status-fail"
                    }`}
                  >
                    <div className="status-banner-title">
                      {hasilTes2?.status_tes2 === "LULUS"
                        ? "SELAMAT! ANDA DINYATAKAN LULUS"
                        : "MOHON MAAF, ANDA BELUM LULUS"}
                    </div>
                    <div className="status-banner-sub">
                      Status Evaluasi Tes Penalaran: <strong>{hasilTes2?.status_tes2}</strong> (Passing Grade: 80 Poin)
                    </div>
                  </div>

                  {/* IDENTITAS KANDIDAT */}
                  <div className="result-identity-grid">
                    <div>
                      <span className="res-label">Nama Pelamar:</span>
                      <strong className="res-val">{hasilTes2?.nama || pesertaInfo.nama}</strong>
                    </div>
                    <div>
                      <span className="res-label">Tanggal Ujian:</span>
                      <strong className="res-val">{pesertaInfo.tanggal}</strong>
                    </div>
                    <div>
                      <span className="res-label">Departemen:</span>
                      <strong className="res-val">{pesertaInfo.pabrik}</strong>
                    </div>
                    <div>
                      <span className="res-label">ID Peserta:</span>
                      <strong className="res-val">#{hasilTes2?.peserta_id || pesertaInfo.pesertaId}</strong>
                    </div>
                  </div>

                  {/* REKAP NILAI KEDUA LEMBAR */}
                  <div className="scores-summary-cards">
                    {/* Lembar 1 */}
                    <div className="score-box box-tes1">
                      <div className="score-box-label">Skor Lembar 1 (Tes Dasar)</div>
                      <div className="score-box-number">{pesertaInfo.skorTes1} <small>/ 100</small></div>
                      <div className="score-box-detail">
                        <span>Hitungan: {pesertaInfo.rincianTes1?.skor_bagian1 || 0}/20</span>
                        <span> • </span>
                        <span>Mandarin: {pesertaInfo.rincianTes1?.skor_bagian2 || 0}/30</span>
                        <span> • </span>
                        <span>Cerita: {pesertaInfo.rincianTes1?.skor_bagian3 || 0}/50</span>
                      </div>
                    </div>

                    {/* Lembar 2 */}
                    <div className="score-box box-tes2">
                      <div className="score-box-label">Skor Lembar 2 (Tes Penalaran)</div>
                      <div className="score-box-number">{hasilTes2?.skor_tes2} <small>Poin</small></div>
                      <div className="score-box-detail">
                        <span className="text-green">Benar: {hasilTes2?.ringkasan?.benar || 0}</span>
                        <span> • </span>
                        <span className="text-red">Salah: {hasilTes2?.ringkasan?.salah || 0}</span>
                        <span> • </span>
                        <span>Kosong: {hasilTes2?.ringkasan?.kosong || 0}</span>
                      </div>
                    </div>
                  </div>

                  {/* ACTION BUTTONS */}
                  <div className="result-actions">
                    <button
                      type="button"
                      className="btn-print"
                      onClick={() => window.print()}
                    >
                      🖨 Cetak Bukti Ujian
                    </button>
                    <button
                      type="button"
                      className="btn-new-exam"
                      onClick={handleRestart}
                    >
                      Mulai Sesi Ujian Baru
                    </button>
                    <button
                      type="button"
                      className="btn-admin-switch"
                      onClick={() => setViewMode("admin")}
                    >
                      Buka Panel Rekapitulasi HRD ›
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
