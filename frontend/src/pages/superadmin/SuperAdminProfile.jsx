import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { authApi } from "../../services/api";
import "./SuperAdminProfile.css";

function SuperAdminProfile() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "Super Admin Utama",
    email: "superadmin@paperless.id",
    role: "Super Admin",
    status: "Aktif",
    initials: "SA",
    createdAt: "",
  });

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  useEffect(() => {
    const stored = sessionStorage.getItem("currentUser");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setUser((prev) => ({ ...prev, ...parsed }));
      } catch (e) {}
    }

    const fetchProfile = async () => {
      try {
        const data = await authApi.getProfile();
        if (data) {
          setUser(data);
          sessionStorage.setItem("currentUser", JSON.stringify(data));
        }
      } catch (err) {
        console.error("Gagal memuat profil admin:", err);
      }
    };

    fetchProfile();
  }, []);

  // =====================================
  // CHANGE PASSWORD
  // =====================================

  const handleChangePassword = async (e) => {
    e.preventDefault();

    if (!newPassword || !confirmPassword) {
      alert("Kolom kata sandi baru dan konfirmasi harus diisi.");
      return;
    }

    if (newPassword.length < 8) {
      alert("Kata sandi baru minimal 8 karakter.");
      return;
    }

    if (newPassword !== confirmPassword) {
      alert("Konfirmasi kata sandi baru tidak cocok.");
      return;
    }

    try {
      await authApi.updateProfile({
        password: newPassword,
      });
      alert("Kata sandi berhasil diperbarui. Untuk alasan keamanan, sistem akan logout otomatis. Silakan masuk kembali.");
      sessionStorage.removeItem("superAdminLoggedIn");
      sessionStorage.removeItem("currentUser");
      navigate("/superadmin/login");
    } catch (err) {
      alert(err.message || "Gagal memperbarui kata sandi.");
    }
  };

  // =====================================
  // LOGOUT
  // =====================================

  const handleLogout = () => {
    const confirmation = window.confirm(
      "Apakah Anda yakin ingin keluar dari sistem?"
    );

    if (confirmation) {
      sessionStorage.removeItem("superAdminLoggedIn");
      sessionStorage.removeItem("currentUser");
      navigate("/superadmin/login");
    }
  };

  return (
    <div className="super-profile-page-wrapper">
      <section className="super-profile-content">

            {/* =================================
                TITLE
            ================================== */}

            <div className="super-profile-title">
              <h1>Profil Anda</h1>
              <p>
                Kelola informasi pribadi dan pengaturan keamanan akun Anda.
              </p>
            </div>

            {/* =================================
                PROFILE GRID
            ================================== */}

            <div className="super-profile-grid">

              {/* =================================
                  LEFT COLUMN
              ================================== */}

              <div className="profile-left-column">

                {/* PROFILE CARD */}
                <div className="profile-card">
                  <div className="profile-photo-wrapper">
                    <div className="profile-photo">
                      <span>{user.initials || "SA"}</span>
                    </div>
                  </div>

                  <h2>{user.name}</h2>
                  <span className="super-admin-badge">
                    ⚙ {user.role ? user.role.toUpperCase() : "SUPER ADMIN"}
                  </span>

                  {/* LOGIN INFORMATION */}
                  <div className="profile-login-info">
                    <div>
                      <span>STATUS AKUN</span>
                      <strong className="account-active">
                        ● {user.status || "Aktif"}
                      </strong>
                    </div>
                    <div>
                      <span>TERDAFTAR SEJAK</span>
                      <strong>{user.createdAt || "Sistem"}</strong>
                    </div>
                  </div>
                </div>

                {/* EMPLOYEE INFORMATION */}
                <div className="employee-card">
                  <h3>
                    <span>♙</span>
                    Informasi Akun
                  </h3>

                  <div className="employee-field">
                    <label>NAMA LENGKAP</label>
                    <div className="employee-value">{user.name}</div>
                  </div>

                  <div className="employee-field">
                    <label>EMAIL SISTEM</label>
                    <div className="employee-value">{user.email}</div>
                  </div>

                  <div className="employee-field">
                    <label>HAK AKSES / PERAN</label>
                    <div className="employee-value">{user.role}</div>
                  </div>
                </div>

              </div>

              {/* =================================
                  RIGHT COLUMN
              ================================== */}

              <div className="profile-right-column">

                {/* CHANGE PASSWORD */}
                <div className="password-card">
                  <div className="password-header">
                    <div className="password-icon">↻</div>
                    <div>
                      <h2>Ganti Kata Sandi</h2>
                      <p>
                        Pastikan akun Anda menggunakan kata sandi yang kuat dan aman.
                      </p>
                    </div>
                  </div>

                  <form onSubmit={handleChangePassword}>
                    <div className="password-field">
                      <label>Kata Sandi Baru</label>
                      <input
                        type="password"
                        placeholder="Minimal 8 karakter"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                      />
                      <small>Minimal 8 karakter untuk keamanan maksimal.</small>
                    </div>

                    <div className="password-field">
                      <label>Konfirmasi Kata Sandi Baru</label>
                      <input
                        type="password"
                        placeholder="Ulangi kata sandi baru"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                      />
                    </div>

                    <button
                      type="submit"
                      className="update-password-button"
                    >
                      ▣
                      <span>Perbarui Kata Sandi</span>
                    </button>
                  </form>
                </div>

                {/* DANGER ZONE */}
                <div className="danger-card">
                  <div className="danger-content">
                    <div className="danger-icon">△</div>
                    <div>
                      <h2>Zona Berbahaya</h2>
                      <p>
                        Keluar dari sesi portal administrasi ini. Anda akan diminta untuk masuk kembali untuk mengakses sistem.
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="logout-button"
                    onClick={handleLogout}
                  >
                    ↪
                    <span>Keluar Sistem</span>
                  </button>
                </div>

              </div>

            </div>

          </section>
    </div>
  );
}

export default SuperAdminProfile;
