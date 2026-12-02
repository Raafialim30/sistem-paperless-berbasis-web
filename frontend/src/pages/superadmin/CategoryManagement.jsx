import React, { useState, useEffect, useCallback } from "react";
import { categoryApi } from "../../services/api";
import SuperAdminSidebar from "../../components/SuperAdminSidebar";
import SuperAdminHeader from "../../components/SuperAdminHeader";
import "./CategoryManagement.css";

function CategoryManagement() {
  // ==========================================
  // REAL DATA KATEGORI DARI MYSQL
  // ==========================================

  const [categories, setCategories] = useState([]);

  const loadCategories = useCallback(async () => {
    try {
      const data = await categoryApi.getCategories();
      setCategories(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Gagal memuat kategori:", err);
    }
  }, []);

  useEffect(() => {
    loadCategories();
  }, [loadCategories]);

  // ==========================================
  // FORM
  // ==========================================

  const [categoryName, setCategoryName] = useState("");
  const [categoryCode, setCategoryCode] = useState("");
  const [minScore, setMinScore] = useState("");
  const [maxScore, setMaxScore] = useState("");
  const [categoryStatus, setCategoryStatus] =
    useState("Lulus");

  // ==========================================
  // EDIT
  // ==========================================

  const [editingId, setEditingId] = useState(null);

  // ==========================================
  // MODAL
  // ==========================================

  const [showModal, setShowModal] = useState(false);

  // ==========================================
  // RESET FORM
  // ==========================================

  const resetForm = () => {
    setCategoryName("");
    setCategoryCode("");
    setMinScore("");
    setMaxScore("");
    setCategoryStatus("Lulus");
    setEditingId(null);
  };

  // ==========================================
  // TAMBAH KATEGORI
  // ==========================================

  const handleAddCategory = () => {
    resetForm();
    setShowModal(true);
  };

  // ==========================================
  // SIMPAN KATEGORI
  // ==========================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    const min = Number(minScore);
    const max = Number(maxScore);

    // Validasi nama
    if (!categoryName.trim()) {
      alert("Nama kategori harus diisi.");
      return;
    }

    // Validasi kode
    if (!categoryCode.trim()) {
      alert("Kode kategori harus diisi.");
      return;
    }

    // Validasi nilai
    if (minScore === "" || maxScore === "") {
      alert("Batas nilai harus diisi.");
      return;
    }

    // Validasi 0 - 100
    if (min < 0 || max > 100) {
      alert(
        "Nilai harus berada pada rentang 0 sampai 100."
      );
      return;
    }

    // Validasi batas
    if (min >= max) {
      alert(
        "Batas bawah harus lebih kecil dari batas atas."
      );
      return;
    }

    // ==========================================
    // CEK RENTANG BERTABRAKAN
    // ==========================================

    const isOverlap = categories.some((category) => {
      if (category.id === editingId) {
        return false;
      }

      return (
        min <= category.maxScore &&
        max >= category.minScore
      );
    });

    if (isOverlap) {
      alert(
        "Rentang nilai bertabrakan dengan kategori lain."
      );
      return;
    }

    // ==========================================
    // EDIT
    // ==========================================

    if (editingId !== null) {
      try {
        await categoryApi.updateCategory(editingId, {
          name: categoryName.trim(),
          code: categoryCode.toUpperCase().trim(),
          minScore: min,
          maxScore: max,
          status: categoryStatus,
        });
        alert("Kategori berhasil diperbarui di database.");
        loadCategories();
      } catch (err) {
        alert(err.message || "Gagal memperbarui kategori.");
        return;
      }
    }

    // ==========================================
    // TAMBAH
    // ==========================================

    else {
      try {
        await categoryApi.createCategory({
          name: categoryName.trim(),
          code: categoryCode.toUpperCase().trim(),
          minScore: min,
          maxScore: max,
          status: categoryStatus,
        });
        alert("Kategori berhasil ditambahkan ke database.");
        loadCategories();
      } catch (err) {
        alert(err.message || "Gagal menambahkan kategori.");
        return;
      }
    }

    resetForm();
    setShowModal(false);
  };

  // ==========================================
  // EDIT KATEGORI
  // ==========================================

  const handleEdit = (category) => {
    setEditingId(category.id);

    setCategoryName(category.name);
    setCategoryCode(category.code);
    setMinScore(category.minScore);
    setMaxScore(category.maxScore);
    setCategoryStatus(category.status);

    setShowModal(true);
  };

  // ==========================================
  // HAPUS KATEGORI
  // ==========================================

  const handleDelete = async (id) => {
    const category = categories.find(
      (item) => item.id === id
    );

    if (!category) {
      return;
    }

    const confirmed = window.confirm(
      `Apakah Anda yakin ingin menghapus kategori "${category.name}"?`
    );

    if (!confirmed) {
      return;
    }

    try {
      await categoryApi.deleteCategory(id);
      alert("Kategori berhasil dihapus dari database.");
      loadCategories();
    } catch (err) {
      alert(err.message || "Gagal menghapus kategori.");
    }
  };

  // ==========================================
  // HELPER STATUS
  // ==========================================

  const getStatusClass = (status) => {
    return status
      .toLowerCase()
      .replace(/\s+/g, "-");
  };

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <div className="category-management-page">

      {/* ======================================
          SIDEBAR TERPUSAT
      ======================================= */}

      <SuperAdminSidebar />

      {/* ======================================
          HEADER TERPUSAT
      ======================================= */}

      <SuperAdminHeader />

      {/* ======================================
          MAIN CONTENT
      ======================================= */}

      <main className="category-main">

        <section className="category-content">

          {/* ======================================
              PAGE TITLE
          ======================================= */}

          <div className="category-page-title">

            <div className="category-title-text">

              <span className="category-eyebrow">
                KONFIGURASI PENILAIAN
              </span>

              <h1>Kategori Nilai</h1>

              <p>
                Kelola rentang nilai dan status
                kelulusan untuk hasil assessment
                kandidat.
              </p>

            </div>

            <button
              className="add-category-button"
              onClick={handleAddCategory}
            >
              <span className="add-category-icon">
                +
              </span>

              Tambah Kategori
            </button>

          </div>

          {/* ======================================
              SUMMARY CARDS
          ======================================= */}

          <div className="category-summary">

            {/* TOTAL */}

            <div className="category-summary-card">
              <span className="summary-label">
                Total Kategori
              </span>

              <strong>
                {categories.length}
              </strong>
            </div>

            {/* MINIMUM */}

            <div className="category-summary-card">
              <span className="summary-label">
                Nilai Minimum
              </span>

              <strong>
                {categories.length > 0
                  ? Math.min(
                      ...categories.map(
                        (item) => item.minScore
                      )
                    )
                  : 0}
              </strong>
            </div>

            {/* MAKSIMUM */}

            <div className="category-summary-card">
              <span className="summary-label">
                Nilai Maksimum
              </span>

              <strong>
                {categories.length > 0
                  ? Math.max(
                      ...categories.map(
                        (item) => item.maxScore
                      )
                    )
                  : 0}
              </strong>
            </div>

            {/* STATUS LULUS */}

            <div className="category-summary-card">
              <span className="summary-label">
                Status Kelulusan
              </span>

              <strong>
                {
                  categories.filter(
                    (item) =>
                      item.status === "Lulus"
                  ).length
                }
              </strong>
            </div>

          </div>

          {/* ======================================
              TABLE CARD
          ======================================= */}

          <section className="category-table-card">

            {/* TABLE HEADER */}

            <div className="category-table-header">

              <div>
                <h2>
                  Daftar Kategori Penilaian
                </h2>

                <p>
                  Rentang nilai yang digunakan
                  sistem untuk menentukan hasil
                  assessment kandidat.
                </p>
              </div>

              <span className="category-total">
                {categories.length} kategori
              </span>

            </div>

            {/* TABLE */}

            <div className="category-table-wrapper">

              <table className="category-table">

                <thead>
                  <tr>

                    <th>NO</th>

                    <th>NAMA KATEGORI</th>

                    <th>KODE</th>

                    <th>RENTANG NILAI</th>

                    <th>STATUS</th>

                    <th>AKSI</th>

                  </tr>
                </thead>

                <tbody>

                  {categories.length > 0 ? (
                    categories.map(
                      (category, index) => (
                        <tr
                          key={category.id}
                        >

                          {/* NO */}

                          <td className="category-number">
                            {String(
                              index + 1
                            ).padStart(2, "0")}
                          </td>

                          {/* NAMA */}

                          <td>

                            <div className="category-name">
                              {category.name}
                            </div>

                            <div className="category-description">
                              Kategori hasil
                              assessment
                            </div>

                          </td>

                          {/* KODE */}

                          <td>

                            <span className="category-code">
                              {category.code}
                            </span>

                          </td>

                          {/* RENTANG */}

                          <td>

                            <div className="score-range">

                              <strong>
                                {
                                  category.minScore
                                }
                              </strong>

                              <span>
                                -
                              </span>

                              <strong>
                                {
                                  category.maxScore
                                }
                              </strong>

                            </div>

                          </td>

                          {/* STATUS */}

                          <td>

                            <span
                              className={`category-status ${getStatusClass(
                                category.status
                              )}`}
                            >

                              <span className="status-dot"></span>

                              {category.status}

                            </span>

                          </td>

                          {/* AKSI */}

                          <td>

                            <div className="category-actions">

                              <button
                                type="button"
                                className="category-action-button edit"
                                title="Edit kategori"
                                onClick={() =>
                                  handleEdit(
                                    category
                                  )
                                }
                              >
                                ✎
                              </button>

                              <button
                                type="button"
                                className="category-action-button delete-category"
                                title="Hapus kategori"
                                onClick={() =>
                                  handleDelete(
                                    category.id
                                  )
                                }
                              >
                                ▣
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
                        className="category-empty"
                      >
                        Belum ada kategori
                        penilaian.
                      </td>

                    </tr>
                  )}

                </tbody>

              </table>

            </div>

            {/* TABLE FOOTER */}

            <div className="category-table-footer">

              <span>
                Menampilkan{" "}
                <strong>
                  {categories.length}
                </strong>{" "}
                dari{" "}
                <strong>
                  {categories.length}
                </strong>{" "}
                kategori
              </span>

            </div>

          </section>

        </section>

      </main>

      {/* ======================================
          MODAL TAMBAH / EDIT
      ======================================= */}

      {showModal && (

        <div
          className="category-modal-overlay"
          onMouseDown={(e) => {

            if (
              e.target === e.currentTarget
            ) {
              setShowModal(false);
              resetForm();
            }

          }}
        >

          <div className="category-modal">

            {/* MODAL HEADER */}

            <div className="category-modal-header">

              <div>

                <span className="modal-eyebrow">
                  KONFIGURASI PENILAIAN
                </span>

                <h2>
                  {editingId !== null
                    ? "Edit Kategori"
                    : "Tambah Kategori"}
                </h2>

                <p>
                  Atur rentang nilai dan status
                  kelulusan.
                </p>

              </div>

              <button
                type="button"
                className="category-modal-close"
                onClick={() => {
                  setShowModal(false);
                  resetForm();
                }}
              >
                ×
              </button>

            </div>

            {/* FORM */}

            <form
              className="category-form"
              onSubmit={handleSubmit}
            >

              {/* NAMA */}

              <div className="category-form-group">

                <label>
                  Nama Kategori
                </label>

                <input
                  type="text"
                  value={categoryName}
                  onChange={(e) =>
                    setCategoryName(
                      e.target.value
                    )
                  }
                  placeholder="Contoh: Sangat Baik"
                />

              </div>

              {/* KODE */}

              <div className="category-form-group">

                <label>
                  Kode Kategori
                </label>

                <input
                  type="text"
                  value={categoryCode}
                  onChange={(e) =>
                    setCategoryCode(
                      e.target.value
                    )
                  }
                  placeholder="Contoh: A+"
                />

              </div>

              {/* NILAI */}

              <div className="category-score-row">

                <div className="category-form-group">

                  <label>
                    Batas Bawah
                  </label>

                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={minScore}
                    onChange={(e) =>
                      setMinScore(
                        e.target.value
                      )
                    }
                    placeholder="0"
                  />

                </div>

                <div className="category-form-group">

                  <label>
                    Batas Atas
                  </label>

                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={maxScore}
                    onChange={(e) =>
                      setMaxScore(
                        e.target.value
                      )
                    }
                    placeholder="100"
                  />

                </div>

              </div>

              {/* STATUS */}

              <div className="category-form-group">

                <label>
                  Status Kelulusan
                </label>

                <select
                  value={categoryStatus}
                  onChange={(e) =>
                    setCategoryStatus(
                      e.target.value
                    )
                  }
                >

                  <option>
                    Lulus
                  </option>

                  <option>
                    Lulus Bersyarat
                  </option>

                  <option>
                    Gagal
                  </option>

                </select>

              </div>

              {/* BUTTON */}

              <div className="category-form-buttons">

                <button
                  type="button"
                  className="category-cancel-button"
                  onClick={() => {
                    setShowModal(false);
                    resetForm();
                  }}
                >
                  Batal
                </button>

                <button
                  type="submit"
                  className="category-save-button"
                >
                  {editingId !== null
                    ? "Simpan Perubahan"
                    : "Simpan Kategori"}
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}

export default CategoryManagement;