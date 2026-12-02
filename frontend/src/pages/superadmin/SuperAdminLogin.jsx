import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { authApi } from "../../services/api";
import "./SuperAdminLogin.css";

function SuperAdminLogin() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setLoading(true);

    try {
      const response = await authApi.login({
        email,
        password,
        role: "Super Admin",
      });

      sessionStorage.setItem("superAdminLoggedIn", "true");
      sessionStorage.setItem("currentUser", JSON.stringify(response.user));
      navigate("/superadmin/dashboard");
    } catch (err) {
      console.error("Login gagal:", err);
      setErrorMessage(
        err.message || "Gagal masuk. Periksa email dan kata sandi Anda."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="super-admin-login">
      <div className="login-container">

        {/* =====================================
            BRAND
        ====================================== */}
        <div className="login-brand">

          <div className="brand-icon">
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M6 3.5C6 2.67 6.67 2 7.5 2H14L18 6V14"
                stroke="white"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              <path
                d="M14 2V6H18"
                stroke="white"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              <path
                d="M5 8.5H11"
                stroke="white"
                strokeWidth="1.8"
                strokeLinecap="round"
              />

              <path
                d="M5 12H10"
                stroke="white"
                strokeWidth="1.8"
                strokeLinecap="round"
              />

              <path
                d="M15.8 12.2L18 13.3L20.2 12.2V15.3C20.2 17.2 19.3 18.8 18 19.7C16.7 18.8 15.8 17.2 15.8 15.3V12.2Z"
                stroke="white"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <h1>Super Admin</h1>

          <p>
            Paperless Reasoning Test System
          </p>

        </div>


        {/* =====================================
            LOGIN CARD
        ====================================== */}
        <div className="login-card">

          <h2>Masuk ke Akun Anda</h2>

          {errorMessage && (
            <div style={{
              background: '#fee2e2',
              border: '1px solid #fca5a5',
              color: '#991b1b',
              padding: '0.75rem 1rem',
              borderRadius: '0.5rem',
              marginBottom: '1rem',
              fontSize: '0.9rem'
            }}>
              {errorMessage}
            </div>
          )}

          <form onSubmit={handleSubmit}>

            {/* =====================================
                EMAIL
            ====================================== */}
            <div className="form-group">

              <label htmlFor="email">
                Alamat Email
              </label>

              <div className="input-wrapper">

                <span className="input-icon">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect
                      x="3"
                      y="5"
                      width="18"
                      height="14"
                      rx="2"
                      stroke="currentColor"
                      strokeWidth="1.7"
                    />

                    <path
                      d="M4 7L12 13L20 7"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>

                <input
                  type="email"
                  id="email"
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@perusahaan.com"
                  autoComplete="email"
                />

              </div>

            </div>


            {/* =====================================
                PASSWORD
            ====================================== */}
            <div className="form-group">

              <label htmlFor="password">
                Kata Sandi
              </label>

              <div className="input-wrapper">

                <span className="input-icon">

                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect
                      x="5"
                      y="10"
                      width="14"
                      height="11"
                      rx="2"
                      stroke="currentColor"
                      strokeWidth="1.7"
                    />

                    <path
                      d="M8 10V7C8 4.79 9.79 3 12 3C14.21 3 16 4.79 16 7V10"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                    />

                    <circle
                      cx="12"
                      cy="15"
                      r="1"
                      fill="currentColor"
                    />

                  </svg>

                </span>


                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  autoComplete="current-password"
                />


                {/* Toggle Password */}
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                  aria-label={
                    showPassword
                      ? "Sembunyikan password"
                      : "Tampilkan password"
                  }
                >

                  {showPassword ? (

                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <path
                        d="M3 3L21 21"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />

                      <path
                        d="M10.6 10.6C10.25 10.95 10.05 11.45 10.05 12C10.05 13.08 10.92 13.95 12 13.95C12.55 13.95 13.05 13.75 13.4 13.4"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />

                      <path
                        d="M9.9 5.2C10.58 5.07 11.28 5 12 5C17 5 20.5 9 21.5 12C21.15 13.05 20.5 14.2 19.55 15.25"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />

                      <path
                        d="M6.35 6.35C4.55 7.6 3.35 9.55 2.5 12C3.5 15 7 19 12 19C13.35 19 14.6 18.75 15.75 18.25"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                    </svg>

                  ) : (

                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <path
                        d="M2.5 12C3.5 9 7 5 12 5C17 5 20.5 9 21.5 12C20.5 15 17 19 12 19C7 19 3.5 15 2.5 12Z"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      />

                      <circle
                        cx="12"
                        cy="12"
                        r="3"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      />
                    </svg>

                  )}

                </button>

              </div>

            </div>


            {/* =====================================
                REMEMBER + FORGOT PASSWORD
            ====================================== */}
            <div className="login-options">

              <label className="remember-me">

                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) =>
                    setRememberMe(e.target.checked)
                  }
                />

                <span>
                  Ingat saya
                </span>

              </label>


              <button
                type="button"
                className="forgot-password"
                onClick={() =>
                  alert(
                    "Fitur lupa kata sandi akan dibuat nanti."
                  )
                }
              >
                Lupa sandi?
              </button>

            </div>


            {/* =====================================
                LOGIN BUTTON
            ====================================== */}
            <button
              type="submit"
              className="login-button"
              disabled={loading}
            >
              {loading ? "Memverifikasi..." : "Masuk"}
            </button>

          </form>

        </div>


        {/* =====================================
            FOOTER
        ====================================== */}
        <div className="login-footer">
          © 2026 Paperless Reasoning Test System.
        </div>

      </div>
    </div>
  );
}

export default SuperAdminLogin;