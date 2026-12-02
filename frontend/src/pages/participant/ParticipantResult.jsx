import React, { useState, useEffect, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import { participantApi } from "../../services/api";
import "./ParticipantResult.css";

function ParticipantResult() {
  const navigate = useNavigate();

  const [participant, setParticipant] = useState(null);
  const [result, setResult] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadResultData = useCallback(async (partId) => {
    try {
      // 1. Ambil summary & result pelamar
      const sumData = await participantApi.getParticipantSummary(partId);
      if (sumData) {
        setParticipant(sumData.participant);
        setResult(sumData.result);
      }

      // 2. Ambil rincian jawaban pelamar
      const answersData = await participantApi.getParticipantAnswers(partId);
      setAnswers(Array.isArray(answersData) ? answersData : []);
    } catch (err) {
      console.error("Gagal memuat hasil ujian:", err);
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
      loadResultData(parsed.id);
    } catch (e) {
      navigate("/participant/login");
    }
  }, [navigate, loadResultData]);

  const isPassed = result?.status === "Lulus";

  if (loading) {
    return (
      <div className="participant-result-page">
        <div className="result-loading-box">
          <p>Memuat lembar hasil ujian dan evaluasi jawaban...</p>
        </div>
      </div>
    );
  }

  if (!result && participant?.status !== "Selesai") {
    return (
      <div className="participant-result-page">
        <div className="result-empty-card">
          <div className="empty-icon-box">📋</div>
          <h2>Belum Ada Riwayat Hasil Ujian</h2>
          <p>
            Anda belum menyelesaikan sesi ujian kognitif atau kepribadian. Silakan buka modul tes yang tersedia untuk memulai assessment.
          </p>
          <Link to="/participant/tests" className="btn-go-tests">
            Buka Pusat Ujian Sekarang →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="participant-result-page">
      {/* HEADER */}
      <section className="result-page-header">
        <div className="result-page-heading">
          <span className="result-page-eyebrow">HASIL & EVALUASI SELEKSI</span>
          <h1>Laporan Hasil Penilaian</h1>
          <p>
            Lembar evaluasi assessment online paperless untuk kandidat: <strong>{participant?.name}</strong>.
          </p>
        </div>

        <button
          type="button"
          className="btn-print-result"
          onClick={() => window.print()}
        >
          🖨 Cetak / Simpan PDF
        </button>
      </section>

      {/* RESULT HERO CARD */}
      <section className="result-hero-card">
        <div className="result-score-block">
          <div className="score-circle">
            <span className="score-number">{result?.score ?? participant?.score ?? 0}</span>
            <span className="score-label">Skor Akhir</span>
          </div>

          <div className="score-meta">
            <span className={`result-status-tag ${isPassed ? "tag-pass" : "tag-fail"}`}>
              {result?.status || participant?.test_status || "Selesai"}
            </span>
            <h3>{result?.test || "Tes Seleksi Pelamar"}</h3>
            <p>
              Kategori Evaluasi: <strong>{result?.category || participant?.category || "Terekam"}</strong>
            </p>
          </div>
        </div>

        {/* METRICS ROW */}
        <div className="result-stats-grid">
          <div className="stat-pill">
            <span className="stat-pill-label">Total Butir Soal</span>
            <strong className="stat-pill-val">{result?.totalQuestions || answers.length || 0} Soal</strong>
          </div>
          <div className="stat-pill">
            <span className="stat-pill-label">Jawaban Benar</span>
            <strong className="stat-pill-val text-green">{result?.correctAnswers ?? "-"}</strong>
          </div>
          <div className="stat-pill">
            <span className="stat-pill-label">Jawaban Salah</span>
            <strong className="stat-pill-val text-red">{result?.wrongAnswers ?? "-"}</strong>
          </div>
          <div className="stat-pill">
            <span className="stat-pill-label">Durasi Pengerjaan</span>
            <strong className="stat-pill-val">{result?.duration || "-"}</strong>
          </div>
        </div>

        {/* QUICK NAVIGATION ACTION BUTTONS */}
        <div className="result-quick-actions" style={{ borderTop: "1px solid #f1f5f9", paddingTop: "16px" }}>
          <Link to="/participant/tests" className="btn-nav-action primary">
            ← Kembali ke Pusat Ujian
          </Link>
          <Link to="/participant/dashboard" className="btn-nav-action secondary">
            📊 Dasbor Pelamar
          </Link>
          <button type="button" className="btn-nav-action secondary" onClick={() => window.print()}>
            🖨 Cetak Dokumen PDF
          </button>
        </div>
      </section>

      {/* BIG FIVE DIMENSIONS (IF AVAILABLE) */}
      {result?.dimensionScores && (
        <section className="result-psychometric-card">
          <div className="psychometric-card-header">
            <div>
              <h3>Pemetaan 5 Dimensi Kepribadian (Big Five Model)</h3>
              <p>Analisis karakter kerja dan preferensi perilaku profesional kandidat:</p>
            </div>
            {result?.category && (
              <span className="dominant-tag-pill">
                ⭐ {result.category}
              </span>
            )}
          </div>

          <div className="result-dim-grid">
            {Object.entries(result.dimensionScores).map(([key, dim]) => {
              const code = (dim.code || key.substring(0, 3)).toLowerCase();
              const lvl = (dim.level || '').toLowerCase();
              let lvlClass = 'lvl-rendah';
              if (lvl.includes('sangat tinggi')) lvlClass = 'lvl-sangat-tinggi';
              else if (lvl.includes('tinggi')) lvlClass = 'lvl-tinggi';
              else if (lvl.includes('sedang')) lvlClass = 'lvl-sedang';

              return (
                <div key={key} className="result-dim-item">
                  <div className="result-dim-top">
                    <div className="result-dim-title">
                      <span className="result-dim-code">{dim.code || key.substring(0, 3).toUpperCase()}</span>
                      <strong>{dim.name || key}</strong>
                    </div>
                    <span className={`result-dim-level ${lvlClass}`}>
                      Tingkat: {dim.level}
                    </span>
                  </div>

                  <div className="result-dim-meta">
                    <span>Fokus: <strong>{dim.trait || key}</strong></span>
                    <span>
                      Rata-rata: <strong>{dim.average} / 5.00</strong> ({dim.percentage}%)
                    </span>
                  </div>

                  <div className="result-dim-progress-track">
                    <div
                      className={`result-dim-progress-bar ${code}`}
                      style={{ width: `${Math.min(100, Math.max(8, dim.percentage || 0))}%` }}
                    />
                  </div>

                  <p className="result-dim-desc">
                    {dim.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* DETAIL ANSWERS TABLE */}
      <section className="result-answers-section">
        <div className="answers-section-title">
          <h3>Lembar Rincian Pengerjaan Soal</h3>
          <p>Rincian jawaban yang telah Anda submit ke dalam sistem seleksi:</p>
        </div>

        {answers.length > 0 ? (
          <div className="answers-table-container">
            <table className="answers-table">
              <thead>
                <tr>
                  <th style={{ width: "60px" }}>NO</th>
                  <th style={{ width: "110px" }}>KODE</th>
                  <th>PERTANYAAN / SOAL</th>
                  <th style={{ width: "140px" }}>KATEGORI</th>
                  <th style={{ width: "100px", textAlign: "center" }}>JAWABAN</th>
                  <th style={{ width: "110px", textAlign: "center" }}>STATUS</th>
                </tr>
              </thead>
              <tbody>
                {answers.map((ans, idx) => (
                  <tr key={ans.id || idx}>
                    <td className="center-bold">{idx + 1}</td>
                    <td>
                      <span className="qcode-badge">{ans.questionCode || `#${ans.questionId}`}</span>
                    </td>
                    <td>
                      <div className="table-qtext">
                        {ans.questionText || `Pertanyaan ID #${ans.questionId}`}
                      </div>
                      {ans.imageUrl && (
                        <div className="table-img-preview">
                          <img src={ans.imageUrl} alt="Ilustrasi" />
                        </div>
                      )}
                    </td>
                    <td>
                      <span className="qcat-badge">{ans.category || "Assessment"}</span>
                    </td>
                    <td className="center-bold">
                      <span className="selected-option-pill">{ans.selectedOption || "-"}</span>
                    </td>
                    <td className="center-bold">
                      {ans.isCorrect ? (
                        <span className="ans-tag-correct">✓ Tepat</span>
                      ) : (
                        <span className="ans-tag-incorrect">✗ Kurang Tepat</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="empty-answers-note">
            <p>Lembar jawaban telah terenkripsi dan tersimpan dengan aman pada database seleksi.</p>
          </div>
        )}
      </section>
    </div>
  );
}

export default ParticipantResult;

