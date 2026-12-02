import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { participantApi } from "../../services/api";
import "./ParticipantProfile.css";

function ParticipantProfile() {
  const navigate = useNavigate();

  const [participant, setParticipant] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    nik: "",
    email: "",
    phone: "",
    position: "",
    education: "",
  });
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" });

  useEffect(() => {
    const stored = sessionStorage.getItem("currentParticipant");
    if (!stored) {
      navigate("/participant/login");
      return;
    }

    try {
      const parsed = JSON.parse(stored);
      setParticipant(parsed);
      setFormData({
        name: parsed.name || "",
        nik: parsed.nik || "",
        email: parsed.email || "",
        phone: parsed.phone || "",
        position: parsed.position || "",
        education: parsed.education || "S1",
      });

      // Ambil data fresh dari backend
      participantApi.getParticipant(parsed.id).then((fresh) => {
        if (fresh) {
          setParticipant(fresh);
          setFormData({
            name: fresh.name || "",
            nik: fresh.nik || "",
            email: fresh.email || "",
            phone: fresh.phone || "",
            position: fresh.position || "",
            education: fresh.education || "S1",
          });
        }
      }).catch(() => {});
    } catch (e) {
      navigate("/participant/login");
    }
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!participant) return;

    setSaving(true);
    setMessage({ text: "", type: "" });

    try {
      const res = await participantApi.updateParticipant(participant.id, {
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        education: formData.education,
      });

      setParticipant(res.participant);
      sessionStorage.setItem("currentParticipant", JSON.stringify(res.participant));
      setMessage({ text: "Profil berhasil diperbarui di database.", type: "success" });
    } catch (err) {
      console.error(err);
      setMessage({ text: err.message || "Gagal memperbarui profil.", type: "error" });
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = () => {
    if (window.confirm("Keluar dari sesi portal pelamar?")) {
      sessionStorage.removeItem("currentParticipant");
      sessionStorage.removeItem("selectedTestId");
      sessionStorage.removeItem("testResult");
      navigate("/participant/login");
    }
  };

  return (
    <div className="part-profile-page">
      {/* HEADER */}
      <section className="part-profile-header">
        <div className="part-profile-heading">
          <span className="part-profile-eyebrow">INFORMASI AKUN KANDIDAT</span>
          <h1>Profil & Berkas Pelamar</h1>
          <p>Kelola data identitas dan informasi kontak pelamar Anda untuk keperluan seleksi kerja.</p>
        </div>
      </section>

      {message.text && (
        <div className={`profile-alert ${message.type === "success" ? "alert-success" : "alert-danger"}`}>
          {message.text}
        </div>
      )}

      {/* GRID LAYOUT */}
      <div className="part-profile-grid">
        {/* LEFT COLUMN: IDENTITY CARD */}
        <div className="profile-col-left">
          <div className="identity-summary-card">
            <div className="avatar-circle-large">
              <span>{participant?.initials || (participant?.name ? participant.name.slice(0, 2).toUpperCase() : "KP")}</span>
            </div>
            <h2>{participant?.name || "Kandidat Pelamar"}</h2>
            <span className="candidate-position-badge">
              💼 {participant?.position || "Pelamar"}
            </span>

            <div className="identity-info-list">
              <div className="info-row">
                <span>STATUS SELEKSI</span>
                <strong className="status-highlight">● {participant?.status || "Sedang Proses"}</strong>
              </div>
              <div className="info-row">
                <span>TERDAFTAR PADA</span>
                <strong>{participant?.createdAt || "Hari Ini"}</strong>
              </div>
            </div>
          </div>

          <div className="ktp-verified-card">
            <div className="ktp-badge-header">
              <span className="ktp-icon">🪪</span>
              <div>
                <h4>Nomor Induk Kependudukan (KTP)</h4>
                <p>Identitas tunggal resmi terverifikasi</p>
              </div>
            </div>
            <div className="ktp-number-display">{participant?.nik || "-"}</div>
          </div>
        </div>

        {/* RIGHT COLUMN: EDIT FORM */}
        <div className="profile-col-right">
          <div className="edit-profile-card">
            <div className="edit-card-header">
              <h3>Perbarui Data Kontak & Pendidikan</h3>
              <p>Pastikan nomor WhatsApp dan alamat email Anda aktif untuk menerima info tahapan tes selanjutnya.</p>
            </div>

            <form onSubmit={handleUpdate} className="profile-edit-form">
              <div className="form-group-item">
                <label htmlFor="p-name">Nama Lengkap Sesuai KTP *</label>
                <input
                  id="p-name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group-item">
                <label htmlFor="p-nik">NIK KTP (Terkunci Sistem)</label>
                <input
                  id="p-nik"
                  name="nik"
                  type="text"
                  value={formData.nik}
                  disabled
                  style={{ background: "#f1f5f9", cursor: "not-allowed", color: "#64748b" }}
                />
                <small>NIK tidak dapat diubah setelah terdaftar di database.</small>
              </div>

              <div className="form-grid-2">
                <div className="form-group-item">
                  <label htmlFor="p-email">Alamat Email Aktif *</label>
                  <input
                    id="p-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group-item">
                  <label htmlFor="p-phone">No. WhatsApp / Telepon *</label>
                  <input
                    id="p-phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-grid-2">
                <div className="form-group-item">
                  <label htmlFor="p-position">Posisi yang Dilamar</label>
                  <input
                    id="p-position"
                    name="position"
                    type="text"
                    value={formData.position}
                    disabled
                    style={{ background: "#f1f5f9", cursor: "not-allowed", color: "#64748b" }}
                  />
                </div>

                <div className="form-group-item">
                  <label htmlFor="p-education">Pendidikan Terakhir *</label>
                  <select
                    id="p-education"
                    name="education"
                    value={formData.education}
                    onChange={handleChange}
                  >
                    <option value="SMA / SMK Sederajat">SMA / SMK Sederajat</option>
                    <option value="D3">Diploma 3 (D3)</option>
                    <option value="S1">Sarjana (S1)</option>
                    <option value="S2">Magister (S2)</option>
                  </select>
                </div>
              </div>

              <button type="submit" className="btn-save-profile" disabled={saving}>
                {saving ? "Menyimpan ke Database..." : "Simpan Perubahan Data"}
              </button>
            </form>
          </div>

          {/* DANGER / LOGOUT CARD */}
          <div className="profile-danger-card">
            <div>
              <h4>Keluar Sesi Portal Pelamar</h4>
              <p>Keluar dari sesi portal saat ini. Anda dapat masuk kembali kapan saja menggunakan NIK Anda.</p>
            </div>
            <button type="button" className="btn-profile-logout" onClick={handleLogout}>
              Keluar Sesi
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ParticipantProfile;

