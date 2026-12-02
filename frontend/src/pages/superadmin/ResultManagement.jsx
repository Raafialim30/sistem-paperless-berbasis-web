import React, { useMemo, useState, useEffect, useCallback } from "react";
import { resultApi } from "../../services/api";
import "./ResultManagement.css";

function ResultManagement() {
  const [results, setResults] = useState([]);

  const loadResults = useCallback(async () => {
    try {
      const data = await resultApi.getResults();
      setResults(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Gagal memuat hasil tes:", err);
    }
  }, []);

  useEffect(() => {
    loadResults();
  }, [loadResults]);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("Semua Status");
  const [testFilter, setTestFilter] = useState("Semua Tes");
  const [selectedResult, setSelectedResult] = useState(null);

  const filteredResults = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return results.filter((result) => {
      const matchSearch =
        !keyword ||
        result.name.toLowerCase().includes(keyword) ||
        result.nik.toLowerCase().includes(keyword);

      const matchStatus =
        statusFilter === "Semua Status" ||
        result.status === statusFilter;

      const matchTest =
        testFilter === "Semua Tes" ||
        result.test === testFilter;

      return matchSearch && matchStatus && matchTest;
    });
  }, [results, search, statusFilter, testFilter]);

  const summary = useMemo(() => {
    const total = filteredResults.length;
    const passed = filteredResults.filter(
      (item) => item.status === "Lulus"
    ).length;
    const failed = filteredResults.filter(
      (item) => item.status === "Gagal"
    ).length;

    const average =
      total > 0
        ? Math.round(
            filteredResults.reduce((sum, item) => sum + item.score, 0) /
              total
          )
        : 0;

    return { total, passed, failed, average };
  }, [filteredResults]);

  const handleResetFilter = () => {
    setSearch("");
    setStatusFilter("Semua Status");
    setTestFilter("Semua Tes");
  };

  const handleExportCSV = () => {
    if (filteredResults.length === 0) {
      window.alert("Tidak ada data untuk diekspor.");
      return;
    }

    const header = [
      "Nama",
      "NIK",
      "Tes",
      "Nilai",
      "Kategori",
      "Status",
      "Waktu Pengerjaan",
      "Tanggal",
    ];

    const rows = filteredResults.map((result) => [
      result.name,
      result.nik,
      result.test,
      result.score,
      result.category,
      result.status,
      result.duration,
      result.date,
    ]);

    const csvContent = [header, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value).replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob(["\ufeff" + csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "hasil-tes-paperless.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  return (
    <main className="result-management-page-wrapper">
      <section className="result-content">
        {/* PAGE HEADER */}
        <div className="result-page-header">
          <div>
            <span className="result-eyebrow">MANAJEMEN HASIL</span>
            <h1>Hasil Tes</h1>
            <p>
              Tinjau, filter, dan analisis hasil assessment kandidat secara
              terpusat.
            </p>
          </div>

          <button
            className="export-result-button"
            type="button"
            onClick={handleExportCSV}
          >
            <span className="export-icon">↓</span>
            Ekspor CSV
          </button>
        </div>

        {/* SUMMARY */}
        <div className="result-summary-grid">
          <div className="result-summary-card">
            <span>Total Hasil</span>
            <strong>{summary.total}</strong>
            <small>Data sesuai filter aktif</small>
          </div>

          <div className="result-summary-card success">
            <span>Kandidat Lulus</span>
            <strong>{summary.passed}</strong>
            <small>Berhasil memenuhi standar</small>
          </div>

          <div className="result-summary-card danger">
            <span>Kandidat Gagal</span>
            <strong>{summary.failed}</strong>
            <small>Belum memenuhi standar</small>
          </div>

          <div className="result-summary-card accent">
            <span>Rata-rata Nilai</span>
            <strong>{summary.average}</strong>
            <small>Dari hasil yang ditampilkan</small>
          </div>
        </div>

        {/* FILTER */}
        <div className="result-filter-card">
          <div className="result-filter-heading">
            <div>
              <h2>Filter Hasil Assessment</h2>
              <p>Gunakan filter untuk menemukan hasil kandidat dengan cepat.</p>
            </div>

            <button
              className="result-reset-button"
              type="button"
              onClick={handleResetFilter}
            >
              Reset Filter
            </button>
          </div>

          <div className="result-filter-fields">
            <div className="result-filter-group search">
              <label htmlFor="result-search">Cari Kandidat</label>
              <div className="result-search-input">
                <span aria-hidden="true">⌕</span>
                <input
                  id="result-search"
                  type="text"
                  placeholder="Cari berdasarkan nama atau NIK..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>

            <div className="result-filter-group">
              <label htmlFor="result-status">Status</label>
              <select
                id="result-status"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option>Semua Status</option>
                <option>Lulus</option>
                <option>Gagal</option>
              </select>
            </div>

            <div className="result-filter-group">
              <label htmlFor="result-test">Jenis Tes</label>
              <select
                id="result-test"
                value={testFilter}
                onChange={(e) => setTestFilter(e.target.value)}
              >
                <option>Semua Tes</option>
                <option>Tes Kognitif Umum</option>
                <option>Tes Kepribadian</option>
                <option>Tes Kognitif Lanjut</option>
              </select>
            </div>
          </div>
        </div>

        {/* TABLE */}
        <div className="result-table-card">
          <div className="result-table-heading">
            <div>
              <h2>Daftar Hasil Assessment</h2>
              <p>{filteredResults.length} hasil ditemukan</p>
            </div>

            <span className="result-live-badge">
              ● Data Terbaru
            </span>
          </div>

          <div className="result-table-wrapper">
            <table className="result-table">
              <thead>
                <tr>
                  <th>NAMA & NIK</th>
                  <th>TES</th>
                  <th>NILAI</th>
                  <th>KATEGORI</th>
                  <th>STATUS</th>
                  <th>WAKTU</th>
                  <th>TANGGAL</th>
                  <th>AKSI</th>
                </tr>
              </thead>

              <tbody>
                {filteredResults.length > 0 ? (
                  filteredResults.map((result) => (
                    <tr key={result.id}>
                      <td>
                        <div className="result-candidate">
                          <div className="result-avatar">
                            {result.name.charAt(0).toUpperCase()}
                          </div>

                          <div>
                            <div className="result-name">{result.name}</div>
                            <div className="result-nik">{result.nik}</div>
                          </div>
                        </div>
                      </td>

                      <td>
                        <span className="result-test-name">
                          {result.test}
                        </span>
                      </td>

                      <td>
                        <span className="result-score">{result.score}</span>
                      </td>

                      <td>
                        <span className="result-category">
                          {result.category}
                        </span>
                      </td>

                      <td>
                        <span
                          className={`result-status ${
                            result.status === "Lulus" ? "lulus" : "gagal"
                          }`}
                        >
                          <span className="status-dot" />
                          {result.status}
                        </span>
                      </td>

                      <td>{result.duration}</td>
                      <td>{result.date}</td>

                      <td>
                        <button
                          className="view-result-button"
                          title="Lihat detail hasil"
                          type="button"
                          onClick={() => setSelectedResult(result)}
                        >
                          Lihat Detail
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="8" className="result-empty">
                      <div className="result-empty-icon">⌕</div>
                      <strong>Tidak ada hasil tes</strong>
                      <span>
                        Coba ubah kata kunci atau filter yang digunakan.
                      </span>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="result-table-footer">
            <span>
              Menampilkan <strong>{filteredResults.length}</strong> dari{" "}
              <strong>{results.length}</strong> data
            </span>

            <div className="result-pagination">
              <button type="button" disabled aria-label="Halaman sebelumnya">
                ‹
              </button>
              <button
                type="button"
                className="current"
                aria-current="page"
              >
                1
              </button>
              <button type="button">2</button>
              <button type="button">3</button>
              <button type="button" aria-label="Halaman berikutnya">
                ›
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* DETAIL MODAL */}
      {selectedResult && (
        <div
          className="result-modal-overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setSelectedResult(null);
            }
          }}
        >
          <div
            className="result-detail-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="result-detail-title"
          >
            <div className="result-modal-header">
              <div>
                <span className="result-modal-eyebrow">DETAIL ASSESSMENT</span>
                <h2 id="result-detail-title">Hasil Tes Kandidat</h2>
                <p>Ringkasan hasil evaluasi kandidat.</p>
              </div>

              <button
                className="result-modal-close"
                type="button"
                onClick={() => setSelectedResult(null)}
                aria-label="Tutup detail"
              >
                ×
              </button>
            </div>

            <div className="result-detail-body">
              <div className="result-detail-person">
                <div className="result-detail-avatar">
                  {selectedResult.name.charAt(0).toUpperCase()}
                </div>

                <div>
                  <h3>{selectedResult.name}</h3>
                  <p>NIK: {selectedResult.nik}</p>
                </div>

                <span
                  className={`result-status ${
                    selectedResult.status === "Lulus" ? "lulus" : "gagal"
                  }`}
                >
                  <span className="status-dot" />
                  {selectedResult.status}
                </span>
              </div>

              <div className="result-detail-highlight">
                <span>Nilai Assessment</span>
                <strong>{selectedResult.score}</strong>
                <small>{selectedResult.category}</small>
              </div>

              <div className="result-detail-grid">
                <div>
                  <span>Jenis Tes</span>
                  <strong>{selectedResult.test}</strong>
                </div>

                <div>
                  <span>Waktu Pengerjaan</span>
                  <strong>{selectedResult.duration}</strong>
                </div>

                <div>
                  <span>Tanggal Assessment</span>
                  <strong>{selectedResult.date}</strong>
                </div>

                <div>
                  <span>Status Seleksi</span>
                  <strong>{selectedResult.status}</strong>
                </div>
              </div>
            </div>

            <div className="result-modal-footer">
              <button
                type="button"
                onClick={() => setSelectedResult(null)}
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default ResultManagement;