import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { participantApi } from "../../services/api";
import "./ParticipantLogin.css";

function ParticipantLogin() {
  const navigate = useNavigate();

  const [mode, setMode] = useState("login"); // "login" | "register"
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Login form state
  const [loginData, setLoginData] = useState({
    nik: "",
    email: "",
  });

  // Register form state (posisi otomatis diset ke Departemen Cutting tanpa menampilkan input pilihan posisi)
  const [registerData, setRegisterData] = useState({
    name: "",
    nik: "",
    email: "",
    phone: "",
    position: "Departemen Cutting",
    education: "SMA / SMK Sederajat",
    testId: "TEST-PEN",
  });

  const handleLoginChange = (e) => {
    const { name, value } = e.target;
    setLoginData((prev) => ({ ...prev, [name]: value }));
  };

  const handleRegisterChange = (e) => {
    const { name, value } = e.target;
    setRegisterData((prev) => ({ ...prev, [name]: value }));
  };

  // Submit Login
  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    if (!loginData.nik.trim()) {
      setErrorMessage("Nomor Induk Kependudukan (NIK) wajib diisi.");
      return;
    }

    setLoading(true);

    try {
      const response = await participantApi.loginParticipant({
        nik: loginData.nik.trim(),
        email: loginData.email.trim(),
      });

      sessionStorage.setItem("currentParticipant", JSON.stringify(response.participant));
      if (response.participant.test_id || response.participant.testId) {
        sessionStorage.setItem("selectedTestId", response.participant.test_id || response.participant.testId);
      }
      navigate("/participant/dashboard");
    } catch (err) {
      console.error("Login gagal:", err);
      setErrorMessage(
        err.message || "Gagal masuk. NIK belum terdaftar atau email tidak sesuai."
      );
    } finally {
      setLoading(false);
    }
  };

  // Submit Register
  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    if (!registerData.name.trim() || !registerData.nik.trim() || !registerData.email.trim() || !registerData.phone.trim()) {
      setErrorMessage("Semua kolom formulir wajib diisi dengan lengkap.");
      return;
    }

    if (!/^\d{16}$/.test(registerData.nik.trim())) {
      setErrorMessage("NIK harus berupa 16 digit angka sesuai KTP.");
      return;
    }

    setLoading(true);

    try {
      const response = await participantApi.registerParticipant(registerData);
      const savedParticipant = {
        ...(response.participant || {}),
        testId: registerData.testId,
      };
      sessionStorage.setItem("currentParticipant", JSON.stringify(savedParticipant));
      sessionStorage.setItem("selectedTestId", registerData.testId);

      navigate("/participant/dashboard");
    } catch (err) {
      console.error("Pendaftaran gagal:", err);
      setErrorMessage(err.message || "Gagal mendaftarkan peserta. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="participant-login-container">
      <div className="participant-login-wrapper">
        {/* HEADER LOGO & BRAND */}
        <div className="participant-login-header">
          <div className="participant-login-logo-box">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="8.5" cy="7" r="4" />
              <polyline points="17 11 19 13 23 9" />
            </svg>
          </div>
          <h1 className="participant-login-title">Portal Pelamar</h1>
          <p className="participant-login-subtitle">Paperless Recruitment & Assessment System</p>
        </div>

        {/* CARD */}
        <div className="participant-login-card">
          {/* TAB SWITCHER */}
          <div className="login-tab-switcher">
            <button
              type="button"
              className={`login-tab-btn ${mode === "login" ? "active" : ""}`}
              onClick={() => { setMode("login"); setErrorMessage(""); }}
            >
              Masuk (NIK Terdaftar)
            </button>
            <button
              type="button"
              className={`login-tab-btn ${mode === "register" ? "active" : ""}`}
              onClick={() => { setMode("register"); setErrorMessage(""); }}
            >
              Daftar Peserta Baru
            </button>
          </div>

          {errorMessage && (
            <div className="participant-login-alert">
              <span>⚠</span>
              <div>{errorMessage}</div>
            </div>
          )}

          {mode === "login" ? (
            /* =================== FORM LOGIN =================== */
            <form onSubmit={handleLoginSubmit} className="participant-login-form">
              <div className="participant-form-group">
                <label htmlFor="login-nik">Nomor Induk Kependudukan (NIK - 16 Digit) *</label>
                <input
                  id="login-nik"
                  name="nik"
                  type="text"
                  maxLength={16}
                  placeholder="Contoh: 3174123456789012"
                  value={loginData.nik}
                  onChange={handleLoginChange}
                  required
                />
              </div>

              <div className="participant-form-group">
                <label htmlFor="login-email">Alamat Email Terdaftar (Opsional / Verifikasi)</label>
                <input
                  id="login-email"
                  name="email"
                  type="email"
                  placeholder="nama@email.com"
                  value={loginData.email}
                  onChange={handleLoginChange}
                />
              </div>

              <button type="submit" className="btn-participant-submit" disabled={loading}>
                {loading ? "Memverifikasi..." : "Masuk ke Portal Pelamar →"}
              </button>

              <div className="login-quick-helper">
                <p>
                  Belum pernah mengisi formulir?{" "}
                  <button type="button" className="link-button" onClick={() => setMode("register")}>
                    Daftar di sini
                  </button>
                </p>
              </div>
            </form>
          ) : (
            /* =================== FORM REGISTER =================== */
            <form onSubmit={handleRegisterSubmit} className="participant-login-form">
              {/* Info Departemen Cutting Tetap */}
              <div style={{
                background: "#f0fdf4",
                border: "1px solid #bbf7d0",
                borderRadius: "8px",
                padding: "8px 12px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                fontSize: "12.5px"
              }}>
                <span style={{ color: "#166534", fontWeight: 600 }}>Departemen Penempatan:</span>
                <span style={{
                  background: "#16a34a",
                  color: "#ffffff",
                  fontWeight: 700,
                  padding: "3px 10px",
                  borderRadius: "5px",
                  fontSize: "12px"
                }}>
                  Departemen Cutting
                </span>
              </div>

              <div className="participant-form-group">
                <label htmlFor="reg-name">Nama Lengkap Sesuai KTP *</label>
                <input
                  id="reg-name"
                  name="name"
                  type="text"
                  placeholder="Contoh: Ahmad Wijaya"
                  value={registerData.name}
                  onChange={handleRegisterChange}
                  required
                />
              </div>

              <div className="form-row-dual">
                <div className="participant-form-group">
                  <label htmlFor="reg-nik">NIK (16 Digit) *</label>
                  <input
                    id="reg-nik"
                    name="nik"
                    type="text"
                    maxLength={16}
                    placeholder="Contoh: 3174123456789012"
                    value={registerData.nik}
                    onChange={handleRegisterChange}
                    required
                  />
                </div>
                <div className="participant-form-group">
                  <label htmlFor="reg-phone">No. WhatsApp/HP *</label>
                  <input
                    id="reg-phone"
                    name="phone"
                    type="tel"
                    placeholder="081234567890"
                    value={registerData.phone}
                    onChange={handleRegisterChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row-dual">
                <div className="participant-form-group">
                  <label htmlFor="reg-email">Alamat Email *</label>
                  <input
                    id="reg-email"
                    name="email"
                    type="email"
                    placeholder="nama@email.com"
                    value={registerData.email}
                    onChange={handleRegisterChange}
                    required
                  />
                </div>
                <div className="participant-form-group">
                  <label htmlFor="reg-education">Pendidikan Terakhir *</label>
                  <select
                    id="reg-education"
                    name="education"
                    value={registerData.education}
                    onChange={handleRegisterChange}
                  >
                    <option value="SMA / SMK Sederajat">SMA / SMK Sederajat</option>
                    <option value="D3">Diploma 3 (D3)</option>
                    <option value="S1">Sarjana (S1)</option>
                    <option value="S2">Magister (S2)</option>
                  </select>
                </div>
              </div>

              <div className="participant-form-group">
                <label htmlFor="reg-testId">Modul Tes Pilihan Utama *</label>
                <select
                  id="reg-testId"
                  name="testId"
                  value={registerData.testId}
                  onChange={handleRegisterChange}
                >
                  <option value="TEST-PEN">Tes Penalaran (Logika, Verbal, Numerik - 30 Soal)</option>
                  <option value="TEST-PSI">Tes Psikotes (Big Five Personality - 50 Soal)</option>
                  <option value="TEST-BW">Tes Buta Warna (Ishihara Plate - 14 Soal)</option>
                </select>
              </div>

              <button type="submit" className="btn-participant-submit" disabled={loading}>
                {loading ? "Menyimpan Data..." : "Daftar & Buka Portal Pelamar →"}
              </button>
            </form>
          )}

          <div className="participant-login-footer">
            <Link to="/admin/login" className="portal-switch-link">
              Masuk sebagai Administrator HRD ›
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ParticipantLogin;

