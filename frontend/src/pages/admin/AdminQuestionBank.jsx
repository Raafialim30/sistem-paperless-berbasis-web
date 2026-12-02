import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { questionApi } from "../../services/api";
import "./AdminQuestionBank.css";

function AdminQuestionBank() {
  const navigate = useNavigate();

  const [questions, setQuestions] = useState([]);

  const loadQuestions = useCallback(async () => {
    try {
      const data = await questionApi.getQuestions();
      setQuestions(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Gagal memuat bank soal:", err);
    }
  }, []);

  useEffect(() => {
    loadQuestions();
  }, [loadQuestions]);

  // ==========================================
  // STATE SEARCH & FILTER
  // ==========================================

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Semua Kategori");
  const [status, setStatus] = useState("Semua Status");

  // ==========================================
  // FILTER DATA
  // ==========================================

  const filteredQuestions = questions.filter((item) => {
    const matchSearch =
      (item.question || "").toLowerCase().includes(search.toLowerCase()) ||
      (item.id || "").toLowerCase().includes(search.toLowerCase());

    const matchCategory =
      category === "Semua Kategori" || item.category === category;

    const matchStatus =
      status === "Semua Status" || item.status === status;

    return matchSearch && matchCategory && matchStatus;
  });

  // ==========================================
  // HAPUS SOAL
  // ==========================================

  const handleDelete = async (questionItem) => {
    const confirmDelete = window.confirm(
      `Apakah Anda yakin ingin menghapus soal ${questionItem.id || ""} dari database?`
    );

    if (!confirmDelete) return;

    try {
      await questionApi.deleteQuestion(questionItem.db_id || questionItem.id);
      alert("Soal berhasil dihapus dari database.");
      loadQuestions();
    } catch (err) {
      alert(err.message || "Gagal menghapus soal.");
    }
  };

  // ==========================================
  // LIHAT SOAL
  // ==========================================

  const handleView = (item) => {
    alert(
      `[DETAIL SOAL ${item.id}]\n\nPertanyaan: ${item.question}\n\nA. ${item.optionA}\nB. ${item.optionB}\nC. ${item.optionC}\nD. ${item.optionD}${item.optionE ? `\nE. ${item.optionE}` : ''}\n\nKunci Jawaban: ${item.correctAnswer || '-'}\nPenjelasan: ${item.explanation || '-'}`
    );
  };

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <div className="admin-question-bank-page-wrapper">
      <section className="question-bank-content">

          {/* ======================================
              PAGE TITLE
          ======================================= */}

          <div className="page-title-card">

            <div>

              <span className="page-eyebrow">
                Bank Soal & Assessment
              </span>

              <h1>
                Daftar Soal
              </h1>

              <p>
                Kelola, tinjau, dan siapkan bank soal untuk seluruh
                tes kognitif secara terpusat.
              </p>

            </div>

            {/* TAMBAH SOAL */}

            <button
              className="add-question-button"
              type="button"
              onClick={() => navigate("/admin/questions/form")}
            >

              <span>
                +
              </span>

              Tambah Soal

            </button>

          </div>

          {/* ======================================
              SUMMARY
          ======================================= */}

          <div className="question-summary">

            <div className="question-summary-card">
              <div>
                <span>Total Soal</span>
                <strong>{questions.length}</strong>
              </div>
              <span className="summary-icon">▤</span>
            </div>

            <div className="question-summary-card">
              <div>
                <span>Soal Aktif</span>
                <strong>
                  {questions.filter((item) => item.status === "Aktif").length}
                </strong>
              </div>
              <span className="summary-icon success">✓</span>
            </div>

            <div className="question-summary-card">
              <div>
                <span>Soal Non-aktif</span>
                <strong>
                  {questions.filter((item) => item.status !== "Aktif").length}
                </strong>
              </div>
              <span className="summary-icon muted">○</span>
            </div>

            <div className="question-summary-card">
              <div>
                <span>Kategori</span>
                <strong>
                  {[...new Set(questions.map((item) => item.category))].length}
                </strong>
              </div>
              <span className="summary-icon">#</span>
            </div>

          </div>

          {/* ======================================
              FILTER
          ======================================= */}

          <div className="question-filter">

            {/* SEARCH PERTANYAAN */}

            <div className="question-search">

              <span>
                ⌕
              </span>

              <input
                type="text"
                value={search}
                onChange={(e) =>
                  setSearch(
                    e.target.value
                  )
                }
                placeholder="Cari pertanyaan atau kata kunci..."
              />

            </div>

            {/* KATEGORI */}

            <select
              value={category}
              onChange={(e) =>
                setCategory(
                  e.target.value
                )
              }
            >

              <option>
                Semua Kategori
              </option>

              <option>
                Logika Analitik
              </option>

              <option>
                Kemampuan Verbal
              </option>

              <option>
                Kemampuan Numerik
              </option>

              <option>
                Penalaran Visual
              </option>

            </select>

            {/* STATUS */}

            <select
              value={status}
              onChange={(e) =>
                setStatus(
                  e.target.value
                )
              }
            >

              <option>
                Semua Status
              </option>

              <option>
                Aktif
              </option>

              <option>
                Non-aktif
              </option>

            </select>

          </div>

          {/* ======================================
              TABLE
          ======================================= */}

          <div className="question-table-container">

            <table className="question-table">

              {/* ================================
                  TABLE HEADER
              ================================= */}

              <thead>

                <tr>

                  <th>
                    ID
                  </th>

                  <th>
                    PERTANYAAN
                  </th>

                  <th>
                    KATEGORI
                  </th>

                  <th>
                    TINGKAT
                  </th>

                  <th>
                    STATUS
                  </th>

                  <th>
                    AKSI
                  </th>

                </tr>

              </thead>

              {/* ================================
                  TABLE BODY
              ================================= */}

              <tbody>

                {filteredQuestions.length > 0 ? (

                  filteredQuestions.map(
                    (item) => (

                      <tr
                        key={item.id}
                      >

                        {/* ID */}

                        <td className="question-id">
                          {item.id}
                        </td>

                        {/* QUESTION */}

                        <td className="question-text">
                          {item.question}
                        </td>

                        {/* CATEGORY */}

                        <td>

                          <span className="category-text">
                            {item.category}
                          </span>

                        </td>

                        {/* LEVEL */}

                        <td>

                          <span
                            className={`level-badge ${item.level
                              .toLowerCase()
                              .replace(
                                "-",
                                ""
                              )}`}
                          >
                            {item.level}
                          </span>

                        </td>

                        {/* STATUS */}

                        <td>

                          <span
                            className={`status-badge ${
                              item.status ===
                              "Aktif"
                                ? "active"
                                : "inactive"
                            }`}
                          >
                            {item.status}
                          </span>

                        </td>

                        {/* ACTION */}

                        <td>

                          <div className="table-actions">

                            {/* VIEW */}

                            <button
                              type="button"
                              title="Lihat"
                              onClick={() => handleView(item)}
                            >
                              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                                <circle cx="12" cy="12" r="3" />
                              </svg>
                            </button>

                            {/* EDIT */}

                            <button
                              type="button"
                              title="Edit"
                              onClick={() => handleView(item)}
                            >
                              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M4 20H8L19 9C20.1 7.9 20.1 6.1 19 5C17.9 3.9 16.1 3.9 15 5L4 16V20Z" />
                                <path d="M13.5 6.5L17.5 10.5" />
                              </svg>
                            </button>

                            {/* DELETE */}

                            <button
                              type="button"
                              title="Hapus"
                              className="delete-action"
                              onClick={() => handleDelete(item)}
                            >
                              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M4 7H20" />
                                <path d="M10 11V17" />
                                <path d="M14 11V17" />
                                <path d="M6 7L7 21H17L18 7" />
                                <path d="M9 7V4H15V7" />
                              </svg>
                            </button>

                          </div>

                        </td>

                      </tr>

                    )
                  )

                ) : (

                  <tr>

                    <td
                      colSpan="6"
                      className="empty-table"
                    >
                      Tidak ada soal yang
                      ditemukan.
                    </td>

                  </tr>

                )}

              </tbody>

            </table>

            {/* =================================
                TABLE FOOTER
            ================================= */}

            <div className="table-footer">

              <span>
                Menampilkan{" "}
                {filteredQuestions.length}{" "}
                dari{" "}
                {questions.length} soal
              </span>

              <div className="pagination">

                <button
                  type="button"
                  disabled
                >
                  ‹
                </button>

                <button
                  type="button"
                  className="active-page"
                >
                  1
                </button>

                <button type="button">
                  2
                </button>

                <button type="button">
                  3
                </button>

                <span>
                  ...
                </span>

                <button type="button">
                  ›
                </button>

              </div>

            </div>

          </div>

        </section>
    </div>
  );
}

export default AdminQuestionBank;