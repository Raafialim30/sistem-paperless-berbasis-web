import React, { useState, useEffect } from "react";

const FASTAPI_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

export default function TesPenalaran({ pesertaInfo, onComplete }) {
  // State 36 jawaban (key: "1"..."36", value: "A"|"B"|"C"|"D"|"")
  const [jawaban, setJawaban] = useState({});

  // Timer 30 menit (1800 detik)
  const [timeLeft, setTimeLeft] = useState(30 * 60);
  const [submitting, setSubmitting] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  // Hitung mundur waktu
  useEffect(() => {
    if (timeLeft <= 0) {
      // Waktu habis -> auto submit
      handleAutoSubmit();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  // Format detik ke MM:SS
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  // Toggle pilihan jawaban (klik ulang untuk unselect / membatalkan)
  const handleSelectOption = (soalNum, option) => {
    setJawaban((prev) => {
      const current = prev[soalNum];
      if (current === option) {
        // Unselect (jadikan kosong)
        const updated = { ...prev };
        delete updated[soalNum];
        return updated;
      } else {
        return {
          ...prev,
          [soalNum]: option,
        };
      }
    });
  };

  const totalTerjawab = Object.values(jawaban).filter((v) => !!v).length;
  const totalKosong = 36 - totalTerjawab;

  const handleAutoSubmit = () => {
    alert("Waktu ujian (30 menit) telah habis! Jawaban Anda akan otomatis dikumpulkan.");
    executeSubmit();
  };

  const executeSubmit = async () => {
    setSubmitting(true);
    setShowConfirmModal(false);

    try {
      const payload = {
        peserta_id: pesertaInfo?.pesertaId,
        nama: pesertaInfo?.nama || "Pelamar",
        tanggal: pesertaInfo?.tanggal || "",
        pabrik: pesertaInfo?.pabrik || "Stella Cutting",
        jawaban: jawaban,
      };

      const res = await fetch(`${FASTAPI_BASE_URL}/api/submit-tes2`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error("Gagal mengumpulkan jawaban Tes Penalaran.");
      }

      const data = await res.json();
      onComplete(data);
    } catch (err) {
      console.error(err);
      alert("Terjadi kesalahan koneksi ke backend: " + err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="penalaran-container">
      {/* ============================================================ */}
      {/* STICKY HEADER DENGAN TIMER, PROGRES & TOMBOL KUMPULKAN       */}
      {/* ============================================================ */}
      <header className="penalaran-sticky-header">
        <div className="header-inner">
          <div className="header-brand">
            <img src="/assets/logo_stella.png" alt="Logo" className="header-logo" />
            <div>
              <h2 className="header-title">Tes Penalaran Pola (Matriks Logika)</h2>
              <p className="header-sub">
                Kandidat: <strong>{pesertaInfo?.nama || "Pelamar"}</strong> | Dept: <strong>{pesertaInfo?.pabrik || "Stella Cutting"}</strong>
              </p>
            </div>
          </div>

          <div className="header-controls">
            {/* Timer Countdown */}
            <div className={`timer-badge ${timeLeft < 300 ? "timer-warning" : ""}`}>
              <span className="timer-icon">⏱</span>
              <span className="timer-text">{formatTime(timeLeft)}</span>
            </div>

            {/* Progres Soal */}
            <div className="progress-badge">
              <span>Terjawab: <strong>{totalTerjawab}</strong> / 36</span>
            </div>

            {/* Tombol Kumpulkan */}
            <button
              type="button"
              className="btn-kumpulkan"
              disabled={submitting}
              onClick={() => setShowConfirmModal(true)}
            >
              {submitting ? "Mengirim..." : "Kumpulkan Jawaban →"}
            </button>
          </div>
        </div>
      </header>

      {/* ============================================================ */}
      {/* PETUNJUK & ATURAN PENILAIAN LEMBAR 2                          */}
      {/* ============================================================ */}
      <div className="penalaran-info-banner">
        <div className="info-grid">
          <div>
            <span className="badge-rule gold">Aturan Penilaian:</span>
            <ul className="rule-list">
              <li>No. 1–32: Jawaban benar bernilai <strong>+2.5 poin</strong></li>
              <li>No. 33–36: Jawaban benar bernilai <strong>+5.0 poin</strong></li>
            </ul>
          </div>
          <div>
            <span className="badge-rule red">Aturan Penalti:</span>
            <ul className="rule-list">
              <li>Jawaban salah: <strong>-2.5 poin</strong></li>
              <li>Jawaban kosong / tidak diisi: <strong>0 poin</strong></li>
            </ul>
          </div>
          <div>
            <span className="badge-rule green">Standar Kelulusan:</span>
            <p className="rule-desc">
              Skor minimal <strong>80 Poin</strong> untuk dinyatakan <strong>LULUS</strong>.
              <br />
              <small><em>*Klik ulang tombol A/B/C/D untuk membatalkan pilihan.</em></small>
            </p>
          </div>
        </div>
      </div>

      {/* QUICK JUMP DRAWER / NAVIGASI NOMOR */}
      <div className="quick-jump-bar">
        <span className="jump-label">Lompat ke Soal:</span>
        <div className="jump-grid">
          {Array.from({ length: 36 }, (_, i) => i + 1).map((num) => {
            const isAnswered = !!jawaban[num];
            return (
              <a
                key={num}
                href={`#soal-${num}`}
                className={`jump-btn ${isAnswered ? "answered" : "unanswered"} ${num >= 33 ? "special" : ""}`}
              >
                {num}
              </a>
            );
          })}
        </div>
      </div>

      {/* ============================================================ */}
      {/* GRID 36 SOAL GAMBAR                                         */}
      {/* ============================================================ */}
      <main className="questions-grid-container">
        {Array.from({ length: 36 }, (_, idx) => {
          const soalNum = idx + 1;
          const isSpecial = soalNum >= 33;
          const currentAnswer = jawaban[soalNum] || "";

          return (
            <div
              key={soalNum}
              id={`soal-${soalNum}`}
              className={`question-card ${isSpecial ? "card-special" : ""} ${currentAnswer ? "card-answered" : ""}`}
            >
              {/* Header Kartu */}
              <div className="q-card-header">
                <span className="q-number">Soal #{soalNum}</span>
                <span className={`q-points-badge ${isSpecial ? "special-points" : ""}`}>
                  {isSpecial ? "⭐ 5.0 Poin" : "2.5 Poin"}
                </span>
              </div>

              {/* Gambar Soal (Sel 9 Sudah Bersih) */}
              <div className="q-img-wrapper">
                <img
                  src={`/assets/penalaran/soal_${soalNum}.png`}
                  alt={`Soal ${soalNum}`}
                  className="q-image"
                  loading="lazy"
                />
              </div>

              {/* 4 Pilihan Tombol (A, B, C, D) */}
              <div className="q-options-wrapper">
                <div className="options-label">Pilih Simbol Pengisi Kotak Kosong:</div>
                <div className="options-btn-group">
                  {["A", "B", "C", "D"].map((opt) => {
                    const isSelected = currentAnswer === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        className={`opt-btn ${isSelected ? "selected" : ""}`}
                        onClick={() => handleSelectOption(soalNum, opt)}
                      >
                        <span className="opt-letter">{opt}</span>
                        {isSelected && <span className="opt-check">✓</span>}
                      </button>
                    );
                  })}
                </div>
                {currentAnswer && (
                  <button
                    type="button"
                    className="btn-clear-choice"
                    onClick={() => handleSelectOption(soalNum, currentAnswer)}
                  >
                    ✕ Kosongkan pilihan
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </main>

      {/* FLOATING SUBMIT BUTTON PADA BAGIAN BAWAH */}
      <div className="floating-bottom-bar">
        <div className="bottom-bar-inner">
          <div>
            <span>Status: <strong>{totalTerjawab}</strong> Terjawab, <strong>{totalKosong}</strong> Kosong</span>
          </div>
          <button
            type="button"
            className="btn-kumpulkan-large"
            disabled={submitting}
            onClick={() => setShowConfirmModal(true)}
          >
            {submitting ? "Memproses Penilaian..." : "Selesai & Kumpulkan Jawaban Ujian →"}
          </button>
        </div>
      </div>

      {/* ============================================================ */}
      {/* MODAL KONFIRMASI PENGUMPULAN                                 */}
      {/* ============================================================ */}
      {showConfirmModal && (
        <div className="modal-overlay">
          <div className="modal-dialog">
            <h3 className="modal-title">Konfirmasi Pengumpulan Ujian</h3>
            <p className="modal-desc">
              Apakah Anda yakin ingin menyelesaikan dan mengumpulkan Tes Penalaran sekarang?
            </p>
            <div className="modal-stats">
              <div className="stat-box answered">
                <span className="stat-num">{totalTerjawab}</span>
                <span className="stat-lbl">Soal Terjawab</span>
              </div>
              <div className="stat-box empty">
                <span className="stat-num">{totalKosong}</span>
                <span className="stat-lbl">Soal Kosong (0 Poin)</span>
              </div>
            </div>
            <p className="modal-warning">
              ⚠️ <em>Catatan: Jawaban salah akan mengurangi -2.5 poin. Pastikan jawaban Anda sudah optimal.</em>
            </p>
            <div className="modal-actions">
              <button
                type="button"
                className="btn-modal-cancel"
                onClick={() => setShowConfirmModal(false)}
              >
                Kembali Periksa
              </button>
              <button
                type="button"
                className="btn-modal-confirm"
                onClick={executeSubmit}
                disabled={submitting}
              >
                {submitting ? "Menilai..." : "Ya, Kumpulkan Jawaban"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
