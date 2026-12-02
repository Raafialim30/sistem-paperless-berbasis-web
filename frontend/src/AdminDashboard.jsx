import React, { useState, useEffect } from "react";

const FASTAPI_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

export default function AdminDashboard({ onBackToExam }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [loginError, setLoginError] = useState("");

  const [pesertaList, setPesertaList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  // Cek apakah sudah pernah login di sessionStorage
  useEffect(() => {
    const authStatus = sessionStorage.getItem("hrd_authenticated");
    if (authStatus === "true") {
      setIsAuthenticated(true);
      fetchPeserta();
    }
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    if (passwordInput === "hrd2026") {
      setIsAuthenticated(true);
      sessionStorage.setItem("hrd_authenticated", "true");
      setLoginError("");
      fetchPeserta();
    } else {
      setLoginError("Password salah! Silakan masukkan password HRD yang benar.");
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem("hrd_authenticated");
    setPasswordInput("");
  };

  const fetchPeserta = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${FASTAPI_BASE_URL}/api/peserta`);
      if (!res.ok) throw new Error("Gagal mengambil data peserta");
      const data = await res.json();
      setPesertaList(data);
    } catch (err) {
      console.error(err);
      alert("Gagal memuat rekap peserta: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  // Filter pencarian nama / pabrik
  const filteredList = pesertaList.filter((p) => {
    const q = searchTerm.toLowerCase();
    return (
      p.nama.toLowerCase().includes(q) ||
      (p.pabrik && p.pabrik.toLowerCase().includes(q)) ||
      (p.tanggal && p.tanggal.toLowerCase().includes(q))
    );
  });

  // Statistik Ringkasan
  const totalPeserta = pesertaList.length;
  const totalLulus = pesertaList.filter((p) => p.status_tes2 === "LULUS").length;
  const totalGagal = pesertaList.filter((p) => p.status_tes2 === "TIDAK LULUS").length;
  const avgSkor2 =
    totalPeserta > 0
      ? (pesertaList.reduce((acc, curr) => acc + (curr.skor_tes2 || 0), 0) / totalPeserta).toFixed(1)
      : "0";

  // Login Form jika belum login
  if (!isAuthenticated) {
    return (
      <div className="admin-login-wrapper">
        <div className="admin-login-card">
          <div className="admin-login-icon">
            <img src="/assets/logo_stella.png" alt="Stella" style={{ height: "45px" }} />
          </div>
          <h2 className="admin-login-title">Portal HRD Rekrutmen</h2>
          <p className="admin-login-sub">Departemen Cutting - PT Stella</p>

          {loginError && <div className="alert-box-error">{loginError}</div>}

          <form onSubmit={handleLogin} className="admin-login-form">
            <div className="form-group-admin">
              <label htmlFor="hrd-pass">Password Akses Administrator:</label>
              <input
                id="hrd-pass"
                type="password"
                className="input-admin"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="Ketik password HRD (hrd2026)"
                required
                autoFocus
              />
            </div>
            <button type="submit" className="btn-admin-login">
              Masuk ke Panel HRD →
            </button>
            <button
              type="button"
              className="btn-back-link"
              onClick={onBackToExam}
            >
              ← Kembali ke Lembar Ujian
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-dashboard-wrapper">
      {/* HEADER DASHBOARD */}
      <header className="admin-header">
        <div className="admin-header-brand">
          <img src="/assets/logo_stella.png" alt="Logo" className="admin-brand-logo" />
          <div>
            <h1 className="admin-brand-title">Dashboard Rekapitulasi Seleksi Karyawan</h1>
            <p className="admin-brand-sub">Departemen Cutting | PT Stella Assessment System</p>
          </div>
        </div>

        <div className="admin-header-actions">
          <a
            href={`${FASTAPI_BASE_URL}/api/export-excel`}
            className="btn-download-excel"
            download="Rekap_Seleksi_Karyawan.xlsx"
          >
            📥 Download Rekap Excel (.xlsx)
          </a>
          <button
            type="button"
            className="btn-refresh"
            onClick={fetchPeserta}
            disabled={loading}
          >
            {loading ? "Memuat..." : "🔄 Refresh"}
          </button>
          <button type="button" className="btn-logout" onClick={handleLogout}>
            Keluar (Logout)
          </button>
          <button type="button" className="btn-portal-switch" onClick={onBackToExam}>
            Buka Lembar Ujian Pelamar ›
          </button>
        </div>
      </header>

      {/* STAT CARDS */}
      <div className="stat-cards-grid">
        <div className="stat-card">
          <div className="stat-card-title">Total Peserta</div>
          <div className="stat-card-val text-blue">{totalPeserta}</div>
          <div className="stat-card-footer">Kandidat terdaftar</div>
        </div>

        <div className="stat-card">
          <div className="stat-card-title">Lulus Ujian (Skor ≥ 80)</div>
          <div className="stat-card-val text-green">{totalLulus}</div>
          <div className="stat-card-footer">
            {totalPeserta > 0 ? `${((totalLulus / totalPeserta) * 100).toFixed(0)}% kelulusan` : "0%"}
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card-title">Tidak Lulus (Skor &lt; 80)</div>
          <div className="stat-card-val text-red">{totalGagal}</div>
          <div className="stat-card-footer">Perlu evaluasi ulang</div>
        </div>

        <div className="stat-card">
          <div className="stat-card-title">Rata-rata Skor Tes 2</div>
          <div className="stat-card-val text-purple">{avgSkor2}</div>
          <div className="stat-card-footer">Passing grade: 80.0</div>
        </div>
      </div>

      {/* FILTER & SEARCH */}
      <div className="table-controls-bar">
        <div className="search-box-wrapper">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            className="search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Cari berdasarkan nama pelamar atau departemen..."
          />
        </div>
        <div className="table-summary-info">
          Menampilkan <strong>{filteredList.length}</strong> dari {totalPeserta} pelamar
        </div>
      </div>

      {/* DATA TABLE */}
      <div className="table-card-wrapper">
        <table className="rekap-data-table">
          <thead>
            <tr>
              <th style={{ width: "60px" }}>No</th>
              <th>Tanggal</th>
              <th>Nama Pelamar</th>
              <th>Pabrik / Departemen</th>
              <th className="text-center">Skor Lembar 1 (Dasar)</th>
              <th className="text-center">Skor Lembar 2 (Penalaran)</th>
              <th className="text-center">Status Tes 2</th>
              <th>Waktu Submit</th>
            </tr>
          </thead>
          <tbody>
            {filteredList.length === 0 ? (
              <tr>
                <td colSpan={8} className="empty-table-cell">
                  {loading ? "Sedang memuat data dari database..." : "Belum ada data pelamar yang sesuai."}
                </td>
              </tr>
            ) : (
              filteredList.map((p, idx) => {
                const isLulus = p.status_tes2 === "LULUS";
                return (
                  <tr key={p.id}>
                    <td>{idx + 1}</td>
                    <td>{p.tanggal}</td>
                    <td className="cell-nama">{p.nama}</td>
                    <td>{p.pabrik}</td>
                    <td className="text-center font-bold">{p.skor_tes1} / 100</td>
                    <td className="text-center font-bold">{p.skor_tes2}</td>
                    <td className="text-center">
                      <span className={`status-badge ${isLulus ? "badge-lulus" : "badge-gagal"}`}>
                        {p.status_tes2}
                      </span>
                    </td>
                    <td className="cell-time">{p.waktu}</td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
