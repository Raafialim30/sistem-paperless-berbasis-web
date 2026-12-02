import React, { useEffect, useState } from "react";
import { settingsApi } from "../../services/api";
import "./SystemSettings.css";

function SystemSettings() {
  const [companyName, setCompanyName] = useState("Sistem Paperless Seleksi Pelamar");
  const [logo, setLogo] = useState(null);
  const [twoFactor, setTwoFactor] = useState(false);
  const [passwordPolicy, setPasswordPolicy] = useState({
    minLength: true,
    combination: true,
    rotation: false,
  });
  const [timezone, setTimezone] = useState("Asia/Jakarta (WIB)");
  const [dateFormat, setDateFormat] = useState("DD/MM/YYYY");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const data = await settingsApi.getSettings();
        if (data.companyName) setCompanyName(data.companyName);
        if (data.twoFactor !== undefined) setTwoFactor(data.twoFactor);
        if (data.passwordPolicy) setPasswordPolicy(data.passwordPolicy);
        if (data.timezone) setTimezone(data.timezone);
        if (data.dateFormat) setDateFormat(data.dateFormat);
      } catch (err) {
        console.error("Gagal memuat pengaturan sistem:", err);
      }
    };

    fetchSettings();
  }, []);

  useEffect(() => {
    return () => {
      if (logo?.url) {
        URL.revokeObjectURL(logo.url);
      }
    };
  }, [logo]);

  const handleLogoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const allowedTypes = [
      "image/png",
      "image/jpeg",
      "image/jpg",
      "image/svg+xml",
    ];

    if (!allowedTypes.includes(file.type)) {
      alert("Format logo harus PNG, JPG, JPEG, atau SVG.");
      e.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert("Ukuran logo maksimal 2MB.");
      e.target.value = "";
      return;
    }

    if (logo?.url) {
      URL.revokeObjectURL(logo.url);
    }

    const imageUrl = URL.createObjectURL(file);
    setLogo({ file, url: imageUrl });
  };

  const handleDeleteLogo = () => {
    if (logo?.url) {
      URL.revokeObjectURL(logo.url);
    }
    setLogo(null);
    const input = document.getElementById("logo-upload");
    if (input) input.value = "";
  };

  const handlePasswordPolicy = (key) => {
    setPasswordPolicy((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const settingsData = {
      companyName,
      twoFactor,
      passwordPolicy,
      timezone,
      dateFormat,
    };

    try {
      await settingsApi.updateSettings(settingsData);
      setSaved(true);
      setTimeout(() => {
        setSaved(false);
      }, 3000);
    } catch (err) {
      alert(err.message || "Gagal menyimpan pengaturan sistem.");
    }
  };

  const handleCancel = () => {
    setCompanyName("Super Admin Portal Corp");
    setTwoFactor(true);
    setPasswordPolicy({
      minLength: true,
      combination: true,
      rotation: false,
    });
    setTimezone("Asia/Jakarta (WIB)");
    setDateFormat("DD/MM/YYYY");
    handleDeleteLogo();
    setSaved(false);
  };

  return (
    <div className="system-settings-page">
      <main className="system-settings-content">
        {/* PAGE HEADER */}
        <div className="system-settings-title">
          <div>
            <span className="settings-eyebrow">SISTEM & KEAMANAN</span>
            <h1>Pengaturan Sistem</h1>
            <p>Kelola konfigurasi umum, keamanan, dan identitas platform.</p>
          </div>
        </div>

        {/* SUCCESS MESSAGE */}
        {saved && (
          <div className="settings-success" role="alert">
            <span className="success-icon">✓</span>
            <div>
              <strong>Perubahan berhasil disimpan</strong>
              <p>Pengaturan sistem telah diperbarui.</p>
            </div>
          </div>
        )}

        {/* FORM */}
        <form onSubmit={handleSave}>
          <div className="settings-layout">
            {/* LEFT COLUMN */}
            <div className="settings-left-column">
              {/* IDENTITAS PERUSAHAAN */}
              <section className="settings-card">
                <div className="settings-card-header">
                  <div className="settings-card-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
                      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
                    </svg>
                  </div>
                  <div>
                    <h2>Identitas Perusahaan</h2>
                    <p>Informasi dasar yang digunakan oleh platform.</p>
                  </div>
                </div>

                <div className="settings-field">
                  <label htmlFor="company-name">Nama Platform / Perusahaan</label>
                  <input
                    id="company-name"
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Masukkan nama platform"
                  />
                </div>

                <div className="logo-section">
                  <label>Logo Utama</label>
                  <div className="logo-upload-container">
                    <div className="logo-preview">
                      {logo ? (
                        <img src={logo.url} alt="Logo platform" />
                      ) : (
                        <span>SA</span>
                      )}
                    </div>
                    <div className="logo-upload-content">
                      <div className="logo-actions">
                        <label htmlFor="logo-upload" className="upload-button">
                          Unggah Logo
                        </label>
                        <input
                          id="logo-upload"
                          type="file"
                          accept=".png,.jpg,.jpeg,.svg"
                          onChange={handleLogoUpload}
                        />
                        {logo && (
                          <button
                            type="button"
                            className="delete-logo-button"
                            onClick={handleDeleteLogo}
                          >
                            Hapus Logo
                          </button>
                        )}
                      </div>
                      <p className="field-help">PNG, JPG, JPEG, atau SVG. Maksimal 2MB.</p>
                    </div>
                  </div>
                </div>
              </section>

              {/* PENGATURAN UMUM */}
              <section className="settings-card">
                <div className="settings-card-header">
                  <div className="settings-card-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="3"></circle>
                      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
                    </svg>
                  </div>
                  <div>
                    <h2>Pengaturan Umum</h2>
                    <p>Atur preferensi regional aplikasi.</p>
                  </div>
                </div>

                <div className="settings-field">
                  <label htmlFor="timezone">Zona Waktu Default</label>
                  <select
                    id="timezone"
                    value={timezone}
                    onChange={(e) => setTimezone(e.target.value)}
                  >
                    <option value="Asia/Jakarta (WIB)">Asia/Jakarta (WIB)</option>
                    <option value="Asia/Makassar (WITA)">Asia/Makassar (WITA)</option>
                    <option value="Asia/Jayapura (WIT)">Asia/Jayapura (WIT)</option>
                    <option value="UTC">UTC</option>
                  </select>
                </div>

                <div className="settings-field">
                  <label htmlFor="date-format">Format Tanggal</label>
                  <select
                    id="date-format"
                    value={dateFormat}
                    onChange={(e) => setDateFormat(e.target.value)}
                  >
                    <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                    <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                    <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                  </select>
                </div>
              </section>
            </div>

            {/* RIGHT COLUMN */}
            <div className="settings-right-column">
              {/* KEAMANAN */}
              <section className="settings-card">
                <div className="settings-card-header">
                  <div className="settings-card-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                    </svg>
                  </div>
                  <div>
                    <h2>Keamanan</h2>
                    <p>Lindungi akses administrator dan sistem.</p>
                  </div>
                </div>

                <div className="security-option">
                  <div className="security-option-content">
                    <strong>Autentikasi 2 Faktor (2FA)</strong>
                    <p>Wajibkan untuk semua admin</p>
                  </div>
                  <button
                    type="button"
                    className={`toggle-button ${twoFactor ? "on" : ""}`}
                    onClick={() => setTwoFactor(!twoFactor)}
                    aria-label="Toggle autentikasi dua faktor"
                  >
                    <span></span>
                  </button>
                </div>

                <div className="security-divider"></div>

                <div className="password-policy">
                  <strong className="policy-title">Kebijakan Kata Sandi</strong>
                  <label className="policy-checkbox">
                    <input
                      type="checkbox"
                      checked={passwordPolicy.minLength}
                      onChange={() => handlePasswordPolicy("minLength")}
                    />
                    <span>Minimal 12 karakter</span>
                  </label>

                  <label className="policy-checkbox">
                    <input
                      type="checkbox"
                      checked={passwordPolicy.combination}
                      onChange={() => handlePasswordPolicy("combination")}
                    />
                    <span>Kombinasi huruf, angka, dan simbol</span>
                  </label>

                  <label className="policy-checkbox">
                    <input
                      type="checkbox"
                      checked={passwordPolicy.rotation}
                      onChange={() => handlePasswordPolicy("rotation")}
                    />
                    <span>Rotasi setiap 90 hari</span>
                  </label>
                </div>
              </section>

              {/* ACTION CARD */}
              <section className="settings-action-card">
                <div className="action-title">
                  <strong>Simpan Pengaturan</strong>
                  <span>Pastikan konfigurasi sudah sesuai.</span>
                </div>

                <button type="submit" className="save-settings-button">
                  ✓ Simpan Perubahan
                </button>

                <button
                  type="button"
                  className="cancel-settings-button"
                  onClick={handleCancel}
                >
                  Batalkan Perubahan
                </button>
              </section>
            </div>
          </div>
        </form>
      </main>
    </div>
  );
}

export default SystemSettings;