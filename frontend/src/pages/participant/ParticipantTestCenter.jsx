import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { testApi, participantApi } from "../../services/api";
import "./ParticipantTestCenter.css";

function ParticipantTestCenter() {
  const navigate = useNavigate();

  const [tests, setTests] = useState([]);
  const [participant, setParticipant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filterCategory, setFilterCategory] = useState("Semua");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const stored = sessionStorage.getItem("currentParticipant");
    if (!stored) {
      navigate("/participant/login");
      return;
    }

    try {
      const parsed = JSON.parse(stored);
      setParticipant(parsed);

      const fetchData = async () => {
        try {
          const sumData = await participantApi.getParticipantSummary(parsed.id);
          if (sumData && sumData.tests) {
            setTests(sumData.tests);
            setParticipant(sumData.participant);
          } else {
            const data = await testApi.getTests();
            setTests(Array.isArray(data) ? data : []);
          }
        } catch (err) {
          console.error("Gagal memuat tes:", err);
        } finally {
          setLoading(false);
        }
      };

      fetchData();
    } catch (e) {
      navigate("/participant/login");
    }
  }, [navigate]);

  const handleStartExam = (testId) => {
    sessionStorage.setItem("selectedTestId", testId);
    navigate("/participant/instruction");
  };

  const filteredTests = tests.filter((t) => {
    const matchCat = filterCategory === "Semua" || (t.categoryName || t.category_name) === filterCategory;
    const matchSearch = (t.name || "").toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="test-center-page">
      {/* HEADER */}
      <section className="test-center-header">
        <div className="test-center-heading">
          <span className="test-center-eyebrow">MODUL ASSESSMENT ONLINE</span>
          <h1>Pusat Ujian Seleksi</h1>
          <p>
            Daftar paket tes evaluasi paperless yang dapat dikerjakan secara mandiri.
            Nilai akan dikalkulasi langsung dan tersimpan pada riwayat seleksi akun Anda.
          </p>
        </div>

        <div className="test-center-candidate-info">
          <span>Kandidat:</span>
          <strong>{participant?.name || "Pelamar"}</strong>
          <small>{participant?.position || "Posisi Seleksi"}</small>
        </div>
      </section>

      {/* FILTERS */}
      <section className="test-center-toolbar">
        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Cari nama tes atau modul..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="filter-chips">
          {["Semua", "Penalaran", "Psikotes", "Kesehatan"].map((cat) => (
            <button
              key={cat}
              type="button"
              className={`filter-chip ${filterCategory === cat ? "active" : ""}`}
              onClick={() => setFilterCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* TESTS GRID */}
      <section className="test-center-grid">
        {loading ? (
          <div className="test-center-loading">Memuat modul ujian dari server...</div>
        ) : filteredTests.length > 0 ? (
          filteredTests.map((t) => {
            const isAssigned = participant?.test_id === t.id || participant?.testId === t.id;
            const isDone = participant?.status === "Selesai" && isAssigned;

            return (
              <div key={t.id} className={`exam-card ${isAssigned ? "assigned-border" : ""}`}>
                <div className="exam-card-header">
                  <span className="exam-category-pill">{t.categoryName || t.category_name}</span>
                  <span className="exam-duration-pill">⏱ {t.duration} Menit</span>
                </div>

                <div className="exam-card-body">
                  <h3 className="exam-title">{t.name}</h3>
                  <p className="exam-desc">
                    {t.description || "Modul assessment terstandarisasi untuk mengukur kompetensi pelamar."}
                  </p>

                  <div className="exam-details-table">
                    <div className="detail-row">
                      <span>Kode Modul</span>
                      <strong>{t.id}</strong>
                    </div>
                    <div className="detail-row">
                      <span>Total Soal</span>
                      <strong>{t.questionCount} Butir Soal</strong>
                    </div>
                    <div className="detail-row">
                      <span>Standar Kelulusan</span>
                      <strong>{t.passingScore ? `Minimal ${t.passingScore}%` : "Evaluasi Kualitatif"}</strong>
                    </div>
                    <div className="detail-row">
                      <span>Acak Soal & Opsi</span>
                      <strong>{t.randomQuestion ? "Aktif" : "Sesuai Urutan"}</strong>
                    </div>
                  </div>
                </div>

                <div className="exam-card-footer">
                  {isDone ? (
                    <div className="exam-completed-box">
                      <div className="completed-badge">✓ Anda Telah Menyelesaikan Ujian Ini</div>
                      <button
                        type="button"
                        className="btn-view-result"
                        onClick={() => navigate("/participant/results")}
                      >
                        Lihat Lembar Hasil Nilai
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      className="btn-take-exam"
                      onClick={() => handleStartExam(t.id)}
                    >
                      Buka Lembar Petunjuk & Ujian →
                    </button>
                  )}
                </div>
              </div>
            );
          })
        ) : (
          <div className="test-center-empty">
            <h3>Tidak Ada Modul Ujian</h3>
            <p>Tidak ditemukan modul tes yang sesuai dengan filter pencarian Anda.</p>
          </div>
        )}
      </section>
    </div>
  );
}

export default ParticipantTestCenter;

