import React, { useState, useEffect, useCallback } from "react";
import { testApi } from "../../services/api";
import "./TestManagement.css";

function TestManagement() {
  // =========================================================
  // REAL DATA DARI MYSQL
  // =========================================================
  const [tests, setTests] = useState([]);

  const loadTests = useCallback(async () => {
    try {
      const data = await testApi.getTests();
      setTests(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Gagal memuat tes:", err);
    }
  }, []);

  useEffect(() => {
    loadTests();
  }, [loadTests]);

  // =========================================================
  // FORM
  // =========================================================
  const [testName, setTestName] = useState("");
  const [questionCount, setQuestionCount] = useState("");
  const [duration, setDuration] = useState("");
  const [randomQuestion, setRandomQuestion] = useState(false);
  const [randomOption, setRandomOption] = useState(true);

  // Menyimpan ID ketika sedang edit
  const [editingTestId, setEditingTestId] = useState(null);

  // =========================================================
  // SEARCH & FILTER
  // =========================================================
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("Semua Status");

  // =========================================================
  // FILTER DATA
  // =========================================================
  const filteredTests = tests.filter((test) => {
    const keyword = search.toLowerCase().trim();

    const matchSearch =
      test.name.toLowerCase().includes(keyword) ||
      test.id.toLowerCase().includes(keyword);

    const matchStatus =
      statusFilter === "Semua Status" ||
      test.status === statusFilter;

    return matchSearch && matchStatus;
  });

  // =========================================================
  // RESET FORM
  // =========================================================
  const resetForm = () => {
    setTestName("");
    setQuestionCount("");
    setDuration("");
    setRandomQuestion(false);
    setRandomOption(true);
    setEditingTestId(null);
  };

  // =========================================================
  // SIMPAN / UPDATE TES
  // =========================================================
  const handleSaveTest = async (event) => {
    event.preventDefault();

    const trimmedName = testName.trim();
    const totalQuestions = Number(questionCount);
    const testDuration = Number(duration);

    if (!trimmedName) {
      alert("Nama tes harus diisi.");
      return;
    }

    if (totalQuestions <= 0) {
      alert("Jumlah soal harus lebih dari 0.");
      return;
    }

    if (testDuration <= 0) {
      alert("Durasi tes harus lebih dari 0 menit.");
      return;
    }

    // =======================================================
    // MODE EDIT
    // =======================================================
    if (editingTestId) {
      try {
        await testApi.updateTest(editingTestId, {
          name: trimmedName,
          questionCount: totalQuestions,
          duration: testDuration,
          randomQuestion,
          randomOption,
        });
        alert("Tes berhasil diperbarui di database.");
        loadTests();
        resetForm();
      } catch (err) {
        alert(err.message || "Gagal memperbarui tes.");
      }
      return;
    }

    // =======================================================
    // MODE TAMBAH
    // =======================================================
    try {
      await testApi.createTest({
        name: trimmedName,
        questionCount: totalQuestions,
        duration: testDuration,
        status: "Draft",
        randomQuestion,
        randomOption,
      });
      alert("Tes baru berhasil dibuat di database.");
      loadTests();
      resetForm();
    } catch (err) {
      alert(err.message || "Gagal membuat tes.");
    }
  };

  // =========================================================
  // EDIT TES
  // =========================================================
  const handleEditTest = (test) => {
    setEditingTestId(test.id);
    setTestName(test.name);
    setQuestionCount(test.questionCount);
    setDuration(test.duration);
    setRandomQuestion(Boolean(test.randomQuestion));
    setRandomOption(Boolean(test.randomOption));

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // =========================================================
  // ARSIPKAN TES
  // =========================================================
  const handleArchiveTest = async (id) => {
    const selectedTest = tests.find(
      (test) => test.id === id
    );

    if (!selectedTest) return;

    if (selectedTest.status === "Arsip") {
      alert("Tes ini sudah diarsipkan.");
      return;
    }

    const confirmArchive = window.confirm(
      `Apakah Anda yakin ingin mengarsipkan "${selectedTest.name}"?`
    );

    if (!confirmArchive) return;

    try {
      await testApi.updateTest(id, { status: "Arsip" });
      alert("Status tes berhasil diubah menjadi Arsip.");
      loadTests();
      if (editingTestId === id) resetForm();
    } catch (err) {
      alert(err.message || "Gagal mengarsipkan tes.");
    }
  };

  // =========================================================
  // LIHAT DETAIL
  // =========================================================
  const handleViewTest = (test) => {
    alert(
      `Detail Tes\n\n` +
        `Nama: ${test.name}\n` +
        `ID: ${test.id}\n` +
        `Jumlah Soal: ${test.questionCount}\n` +
        `Durasi: ${test.duration} menit\n` +
        `Status: ${test.status}\n` +
        `Acak Soal: ${
          test.randomQuestion ? "Ya" : "Tidak"
        }\n` +
        `Acak Jawaban: ${
          test.randomOption ? "Ya" : "Tidak"
        }`
    );
  };

  // =========================================================
  // SCROLL KE FORM
  // =========================================================
  const handleAddTest = () => {
    resetForm();

    setTimeout(() => {
      document
        .querySelector(".new-test-form")
        ?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
    }, 50);
  };

  return (
    <div className="test-management-page-wrapper">
      <main className="test-content">
        {/* =====================================================
            PAGE HEADER
        ====================================================== */}
        <section className="test-page-title">
          <div className="test-page-heading">
            <span className="test-page-eyebrow">
              MANAJEMEN ASSESSMENT
            </span>

            <h1>Pengelolaan Tes</h1>

            <p>
              Kelola assessment, konfigurasi ujian, dan
              status tes kandidat secara terpusat.
            </p>
          </div>

          <button
            type="button"
            className="add-test-button"
            onClick={handleAddTest}
          >
            <span>+</span>
            Tambah Tes
          </button>
        </section>

        {/* =====================================================
            CONTENT GRID
        ====================================================== */}
        <section className="test-management-grid">
          {/* ===================================================
              FORM
          ==================================================== */}
          <aside className="new-test-form">
            <div className="new-test-title">
              <div className="new-test-icon">⚙</div>

              <div>
                <h2>
                  {editingTestId
                    ? "Edit Tes"
                    : "Pengaturan Tes Baru"}
                </h2>

                <p>
                  Konfigurasi assessment sebelum
                  digunakan kandidat.
                </p>
              </div>
            </div>

            <div className="form-divider"></div>

            <form onSubmit={handleSaveTest}>
              {/* Nama Tes */}
              <div className="test-form-group">
                <label htmlFor="test-name">
                  Nama Tes
                </label>

                <input
                  id="test-name"
                  type="text"
                  value={testName}
                  onChange={(event) =>
                    setTestName(event.target.value)
                  }
                  placeholder="Contoh: Assessment Kognitif"
                />
              </div>

              {/* Jumlah Soal + Durasi */}
              <div className="test-form-row">
                <div className="test-form-group">
                  <label htmlFor="question-count">
                    Jumlah Soal
                  </label>

                  <input
                    id="question-count"
                    type="number"
                    min="1"
                    value={questionCount}
                    onChange={(event) =>
                      setQuestionCount(event.target.value)
                    }
                    placeholder="50"
                  />
                </div>

                <div className="test-form-group">
                  <label htmlFor="duration">
                    Durasi
                  </label>

                  <div className="input-with-suffix">
                    <input
                      id="duration"
                      type="number"
                      min="1"
                      value={duration}
                      onChange={(event) =>
                        setDuration(event.target.value)
                      }
                      placeholder="90"
                    />

                    <span>menit</span>
                  </div>
                </div>
              </div>

              {/* Pengacakan Soal */}
              <div className="test-option">
                <div>
                  <strong>
                    Pengacakan Soal
                  </strong>

                  <p>
                    Urutan soal berbeda untuk
                    setiap kandidat.
                  </p>
                </div>

                <button
                  type="button"
                  aria-label="Pengacakan soal"
                  className={`toggle ${
                    randomQuestion ? "on" : ""
                  }`}
                  onClick={() =>
                    setRandomQuestion(
                      (previous) => !previous
                    )
                  }
                >
                  <span></span>
                </button>
              </div>

              {/* Pengacakan Jawaban */}
              <div className="test-option">
                <div>
                  <strong>
                    Acak Pilihan Jawaban
                  </strong>

                  <p>
                    Opsi jawaban diacak untuk
                    mengurangi pola jawaban.
                  </p>
                </div>

                <button
                  type="button"
                  aria-label="Acak pilihan jawaban"
                  className={`toggle ${
                    randomOption ? "on" : ""
                  }`}
                  onClick={() =>
                    setRandomOption(
                      (previous) => !previous
                    )
                  }
                >
                  <span></span>
                </button>
              </div>

              <div className="form-divider"></div>

              {/* BUTTON */}
              <div className="test-form-buttons">
                <button
                  type="button"
                  className="cancel-test-button"
                  onClick={resetForm}
                >
                  Batal
                </button>

                <button
                  type="submit"
                  className="save-test-button"
                >
                  {editingTestId
                    ? "Simpan Perubahan"
                    : "Simpan Tes"}
                </button>
              </div>
            </form>
          </aside>

          {/* ===================================================
              LIST TES
          ==================================================== */}
          <section className="test-list-card">
            {/* Toolbar */}
            <div className="test-list-toolbar">
              <div className="test-search">
                <span>⌕</span>

                <input
                  type="text"
                  placeholder="Cari nama tes atau ID..."
                  value={search}
                  onChange={(event) =>
                    setSearch(event.target.value)
                  }
                />
              </div>

              <div className="test-filter">
                <label htmlFor="status-filter">
                  Status
                </label>

                <select
                  id="status-filter"
                  value={statusFilter}
                  onChange={(event) =>
                    setStatusFilter(event.target.value)
                  }
                >
                  <option>Semua Status</option>
                  <option>Aktif</option>
                  <option>Draft</option>
                  <option>Arsip</option>
                </select>
              </div>
            </div>

            {/* Table */}
            <div className="test-table-wrapper">
              <table className="test-table">
                <thead>
                  <tr>
                    <th>NAMA ASSESSMENT</th>
                    <th>SOAL / DURASI</th>
                    <th>STATUS</th>
                    <th>AKSI</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredTests.length > 0 ? (
                    filteredTests.map((test) => (
                      <tr key={test.id}>
                        {/* Nama */}
                        <td>
                          <div className="test-name">
                            {test.name}
                          </div>

                          <div className="test-id">
                            ID: {test.id}
                          </div>
                        </td>

                        {/* Soal */}
                        <td>
                          <div className="test-number">
                            {test.questionCount} Soal
                          </div>

                          <div className="test-duration">
                            {test.duration} menit
                          </div>
                        </td>

                        {/* Status */}
                        <td>
                          <span
                            className={`test-status ${test.status
                              .toLowerCase()
                              .replace(/\s+/g, "-")}`}
                          >
                            <span className="status-dot"></span>
                            {test.status}
                          </span>
                        </td>

                        {/* Action */}
                        <td>
                          <div className="test-actions">
                            <button
                              type="button"
                              title="Lihat detail"
                              aria-label="Lihat detail"
                              onClick={() =>
                                handleViewTest(test)
                              }
                            >
                              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                                <circle cx="12" cy="12" r="3" />
                              </svg>
                            </button>

                            <button
                              type="button"
                              title="Edit tes"
                              aria-label="Edit tes"
                              onClick={() =>
                                handleEditTest(test)
                              }
                            >
                              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M4 20H8L19 9C20.1 7.9 20.1 6.1 19 5C17.9 3.9 16.1 3.9 15 5L4 16V20Z" />
                                <path d="M13.5 6.5L17.5 10.5" />
                              </svg>
                            </button>

                            <button
                              type="button"
                              title="Arsipkan tes"
                              aria-label="Arsipkan tes"
                              className="archive-action"
                              onClick={() =>
                                handleArchiveTest(test.id)
                              }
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
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan="4"
                        className="test-empty"
                      >
                        <div className="empty-icon">
                          ○
                        </div>

                        <strong>
                          Tes tidak ditemukan
                        </strong>

                        <p>
                          Coba ubah kata kunci pencarian
                          atau filter status.
                        </p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Footer */}
            <div className="test-list-footer">
              <span>
                Menampilkan{" "}
                <strong>
                  {filteredTests.length}
                </strong>{" "}
                dari{" "}
                <strong>{tests.length}</strong> tes
              </span>

              <div className="test-pagination">
                <button
                  type="button"
                  disabled
                >
                  ‹
                </button>

                <button
                  type="button"
                  className="current"
                >
                  1
                </button>

                <button type="button">
                  2
                </button>

                <button type="button">
                  3
                </button>

                <span>...</span>

                <button type="button">
                  ›
                </button>
              </div>
            </div>
          </section>
        </section>
      </main>
    </div>
  );
}

export default TestManagement;