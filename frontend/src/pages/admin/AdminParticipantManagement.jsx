import { useMemo, useState, useEffect, useCallback } from "react";
import { participantApi } from "../../services/api";
import "./AdminParticipantManagement.css";

// =====================================================
// COMPONENT
// =====================================================

const AdminParticipantManagement = () => {
  const [participants, setParticipants] = useState([]);

  const loadParticipants = useCallback(async () => {
    try {
      const data = await participantApi.getParticipants();
      setParticipants(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Gagal memuat peserta:", err);
    }
  }, []);

  useEffect(() => {
    loadParticipants();
  }, [loadParticipants]);

  // SEARCH & FILTER
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("Semua Status");
  const [currentPage, setCurrentPage] = useState(1);

  // MODAL
  const [showModal, setShowModal] = useState(false);
  const [showDetail, setShowDetail] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [selectedParticipant, setSelectedParticipant] = useState(null);
  const [editingParticipant, setEditingParticipant] = useState(null);

  // FORM
  const emptyForm = {
    name: "",
    nik: "",
    email: "",
    phone: "",
    position: "Departemen Cutting",
    education: "",
    status: "Belum Mulai",
  };

  const [formData, setFormData] = useState(emptyForm);

  const itemsPerPage = 5;

  // ===================================================
  // FILTER DATA
  // ===================================================

  const filteredParticipants = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return participants.filter((participant) => {
      const matchesSearch =
        participant.name.toLowerCase().includes(keyword) ||
        participant.nik.includes(keyword) ||
        participant.email.toLowerCase().includes(keyword) ||
        participant.position.toLowerCase().includes(keyword);

      const matchesStatus =
        statusFilter === "Semua Status" ||
        participant.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [participants, search, statusFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredParticipants.length / itemsPerPage)
  );

  const visibleParticipants = filteredParticipants.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // ===================================================
  // MODAL
  // ===================================================

  const openAddModal = () => {
    setEditingParticipant(null);
    setFormData(emptyForm);
    setShowModal(true);
  };

  const openEditModal = (participant) => {
    setEditingParticipant(participant);
    setFormData({
      name: participant.name,
      nik: participant.nik,
      email: participant.email,
      phone: participant.phone,
      position: participant.position,
      education: participant.education,
      status: participant.status,
    });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingParticipant(null);
    setFormData(emptyForm);
  };

  const handleFormChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // ===================================================
  // SIMPAN PELAMAR
  // ===================================================

  const handleSubmit = async (event) => {
    event.preventDefault();

    const trimmedName = formData.name.trim();

    if (!trimmedName || formData.nik.length !== 16) {
      alert("Nama wajib diisi dan NIK harus 16 digit.");
      return;
    }

    if (editingParticipant) {
      try {
        await participantApi.updateParticipant(editingParticipant.id, {
          ...formData,
          name: trimmedName,
        });
        alert("Data pelamar berhasil diperbarui di database.");
        loadParticipants();
      } catch (err) {
        alert(err.message || "Gagal memperbarui data pelamar.");
        return;
      }
    } else {
      try {
        await participantApi.createParticipant({
          ...formData,
          name: trimmedName,
        });
        alert("Pelamar baru berhasil didaftarkan ke database.");
        loadParticipants();
      } catch (err) {
        alert(err.message || "Gagal mendaftarkan pelamar.");
        return;
      }
    }

    setCurrentPage(1);
    closeModal();
  };

  // ===================================================
  // HAPUS
  // ===================================================

  const handleDelete = async (participant) => {
    const confirmed = window.confirm(
      `Apakah Anda yakin ingin menghapus data pelamar "${participant.name}"?`
    );

    if (!confirmed) return;

    try {
      await participantApi.deleteParticipant(participant.id);
      alert("Data pelamar berhasil dihapus dari database.");
      loadParticipants();
      setCurrentPage(1);
    } catch (err) {
      alert(err.message || "Gagal menghapus pelamar.");
    }
  };

  // ===================================================
  // DETAIL & HASIL
  // ===================================================

  const openDetail = (participant) => {
    setSelectedParticipant(participant);
    setShowDetail(true);
  };

  const openResult = (participant) => {
    if (participant.status !== "Selesai") return;

    setSelectedParticipant(participant);
    setShowResult(true);
  };

  return (
    <div className="admin-participant-management-wrapper">
      <section className="admin-participant-content">
        {/* HEADER */}
        <div className="admin-participant-page-header">
          <div>
            <span className="admin-participant-page-eyebrow">
              Manajemen Rekrutmen
            </span>
            <h1>Kelola Pelamar</h1>
            <p>
              Kelola data kandidat, proses seleksi, dan hasil evaluasi
              kognitif secara terpusat.
            </p>
          </div>

          <button
            className="admin-add-participant-button"
            type="button"
            onClick={openAddModal}
          >
            <span>+</span>
            Tambah Pelamar
          </button>
        </div>

        {/* SUMMARY */}
        <div className="admin-participant-summary">
          <div className="summary-item">
            <span>Total Pelamar</span>
            <strong>{participants.length}</strong>
          </div>

          <div className="summary-item">
            <span>Selesai Tes</span>
            <strong>
              {participants.filter((item) => item.status === "Selesai").length}
            </strong>
          </div>

          <div className="summary-item">
            <span>Dalam Proses</span>
            <strong>
              {
                participants.filter(
                  (item) => item.status === "Sedang Proses"
                ).length
              }
            </strong>
          </div>

          <div className="summary-item">
            <span>Belum Mulai</span>
            <strong>
              {
                participants.filter(
                  (item) => item.status === "Belum Mulai"
                ).length
              }
            </strong>
          </div>
        </div>

        {/* TOOLBAR */}
        <div className="admin-participant-toolbar">
          <div className="admin-participant-search">
            <Icon type="search" />
            <input
              type="text"
              placeholder="Cari nama, NIK, email, atau posisi..."
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setCurrentPage(1);
              }}
            />
          </div>

          <div className="admin-participant-filter">
            <label htmlFor="admin-participant-status-filter">Status Seleksi</label>
            <select
              id="admin-participant-status-filter"
              value={statusFilter}
              onChange={(event) => {
                setStatusFilter(event.target.value);
                setCurrentPage(1);
              }}
            >
              <option>Semua Status</option>
              <option>Belum Mulai</option>
              <option>Sedang Proses</option>
              <option>Selesai</option>
            </select>
          </div>
        </div>

        {/* TABLE */}
        <div className="admin-admin-participant-table-wrapper">
          <table className="admin-participant-table">
            <thead>
              <tr>
                <th>KANDIDAT</th>
                <th>POSISI DILAMAR</th>
                <th>KONTAK</th>
                <th>STATUS SELEKSI</th>
                <th>NILAI</th>
                <th>TANGGAL DAFTAR</th>
                <th>AKSI</th>
              </tr>
            </thead>

            <tbody>
              {visibleParticipants.length > 0 ? (
                visibleParticipants.map((participant) => (
                  <tr key={participant.id}>
                    <td>
                      <div className="admin-participant-name">
                        <div className="admin-participant-initial">
                          {participant.initials}
                        </div>
                        <div className="candidate-main">
                          <strong>{participant.name}</strong>
                          <span>NIK {participant.nik}</span>
                        </div>
                      </div>
                    </td>

                    <td>
                      <div className="position-cell">
                        <strong>{participant.position}</strong>
                        <span>{participant.education}</span>
                      </div>
                    </td>

                    <td>
                      <div className="contact-cell">
                        <span>{participant.email}</span>
                        <span>{participant.phone}</span>
                      </div>
                    </td>

                    <td>
                      <StatusBadge status={participant.status} />
                    </td>

                    <td>
                      {participant.score !== null ? (
                        <div className="score-cell">
                          <strong>{participant.score}</strong>
                          <span>{participant.category}</span>
                        </div>
                      ) : (
                        <span className="score-empty">Belum ada</span>
                      )}
                    </td>

                    <td>
                      <span className="date-cell">
                        {participant.createdAt}
                      </span>
                    </td>

                    <td>
                      <div className="admin-participant-actions">
                        <button
                          type="button"
                          className="text-action"
                          onClick={() => openDetail(participant)}
                        >
                          Detail
                        </button>

                        <button
                          type="button"
                          className={
                            participant.status === "Selesai"
                              ? "result-button"
                              : "result-button disabled"
                          }
                          disabled={participant.status !== "Selesai"}
                          onClick={() => openResult(participant)}
                        >
                          Hasil
                        </button>

                        <button
                          type="button"
                          className="action-icon-button"
                          title="Edit pelamar"
                          aria-label="Edit pelamar"
                          onClick={() => openEditModal(participant)}
                        >
                          <Icon type="edit" />
                        </button>

                        <button
                          type="button"
                          className="action-icon-button delete"
                          title="Hapus pelamar"
                          aria-label="Hapus pelamar"
                          onClick={() => handleDelete(participant)}
                        >
                          <Icon type="trash" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="empty-participant">
                    <div className="empty-state">
                      <strong>Pelamar tidak ditemukan</strong>
                      <span>
                        Coba ubah kata kunci pencarian atau filter status.
                      </span>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* FOOTER */}
        <div className="admin-participant-footer">
          <span>
            Menampilkan{" "}
            <strong>
              {filteredParticipants.length === 0
                ? 0
                : (currentPage - 1) * itemsPerPage + 1}
            </strong>{" "}
            -{" "}
            <strong>
              {Math.min(
                currentPage * itemsPerPage,
                filteredParticipants.length
              )}
            </strong>{" "}
            dari <strong>{filteredParticipants.length}</strong> pelamar
          </span>

          <div className="admin-participant-pagination">
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() =>
                setCurrentPage((page) => Math.max(1, page - 1))
              }
              aria-label="Halaman sebelumnya"
            >
              ‹
            </button>

            {Array.from({ length: totalPages }, (_, index) => index + 1).map(
              (page) => (
                <button
                  type="button"
                  key={page}
                  className={currentPage === page ? "active" : ""}
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </button>
              )
            )}

            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() =>
                setCurrentPage((page) => Math.min(totalPages, page + 1))
              }
              aria-label="Halaman berikutnya"
            >
              ›
            </button>
          </div>
        </div>
      </section>

      {/* =====================================================
          MODAL TAMBAH / EDIT PELAMAR
      ====================================================== */}

      {showModal && (
        <div
          className="admin-admin-participant-modal-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeModal();
          }}
        >
          <div className="admin-participant-modal">
            <div className="admin-participant-modal-header">
              <div>
                <span className="modal-eyebrow">
                  {editingParticipant ? "PEMBARUAN DATA" : "DATA KANDIDAT"}
                </span>
                <h2>
                  {editingParticipant ? "Edit Pelamar" : "Tambah Pelamar"}
                </h2>
                <p>
                  {editingParticipant
                    ? "Perbarui informasi kandidat yang dipilih."
                    : "Masukkan data kandidat untuk proses seleksi."}
                </p>
              </div>

              <button
                type="button"
                className="modal-close"
                onClick={closeModal}
                aria-label="Tutup"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-section-title">Informasi Pribadi</div>

              <div className="form-grid">
                <div className="form-group full">
                  <label htmlFor="admin-participant-name">
                    Nama Lengkap <span>*</span>
                  </label>
                  <input
                    id="admin-participant-name"
                    type="text"
                    name="name"
                    placeholder="Contoh: Budi Santoso"
                    value={formData.name}
                    onChange={handleFormChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="participant-nik">
                    NIK <span>*</span>
                  </label>
                  <input
                    id="participant-nik"
                    type="text"
                    name="nik"
                    inputMode="numeric"
                    placeholder="16 digit NIK"
                    value={formData.nik}
                    onChange={(event) => {
                      const value = event.target.value
                        .replace(/\D/g, "")
                        .slice(0, 16);

                      setFormData((previous) => ({
                        ...previous,
                        nik: value,
                      }));
                    }}
                    minLength="16"
                    maxLength="16"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="participant-phone">Nomor HP</label>
                  <input
                    id="participant-phone"
                    type="tel"
                    name="phone"
                    inputMode="tel"
                    placeholder="08xxxxxxxxxx"
                    value={formData.phone}
                    onChange={handleFormChange}
                  />
                </div>

                <div className="form-group full">
                  <label htmlFor="participant-email">Email</label>
                  <input
                    id="participant-email"
                    type="email"
                    name="email"
                    placeholder="nama@email.com"
                    value={formData.email}
                    onChange={handleFormChange}
                  />
                </div>
              </div>

              <div className="form-section-title">Informasi Lamaran</div>

              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="participant-position">
                    Posisi Dilamar <span>*</span>
                  </label>
                  <input
                    id="participant-position"
                    type="text"
                    name="position"
                    placeholder="Contoh: Departemen Cutting"
                    value={formData.position}
                    onChange={handleFormChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="participant-education">
                    Pendidikan Terakhir
                  </label>
                  <input
                    id="participant-education"
                    type="text"
                    name="education"
                    placeholder="Contoh: S1 Manajemen"
                    value={formData.education}
                    onChange={handleFormChange}
                  />
                </div>

                <div className="form-group full">
                  <label htmlFor="admin-participant-status">
                    Status Seleksi <span>*</span>
                  </label>
                  <select
                    id="admin-participant-status"
                    name="status"
                    value={formData.status}
                    onChange={handleFormChange}
                  >
                    <option>Belum Mulai</option>
                    <option>Sedang Proses</option>
                    <option>Selesai</option>
                  </select>
                </div>
              </div>

              <div className="form-note">
                <Icon type="info" />
                <span>
                  Nilai tes dan kategori hasil tidak diisi manual. Data
                  tersebut akan tersedia setelah kandidat menyelesaikan tes.
                </span>
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="cancel-button"
                  onClick={closeModal}
                >
                  Batal
                </button>

                <button type="submit" className="save-button">
                  {editingParticipant ? "Simpan Perubahan" : "Tambah Pelamar"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =====================================================
          DETAIL PELAMAR
      ====================================================== */}

      {showDetail && selectedParticipant && (
        <div
          className="admin-admin-participant-modal-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setShowDetail(false);
          }}
        >
          <div className="admin-participant-detail-modal">
            <div className="admin-participant-modal-header">
              <div>
                <span className="modal-eyebrow">PROFIL KANDIDAT</span>
                <h2>Detail Pelamar</h2>
                <p>Informasi kandidat dan progres seleksi.</p>
              </div>

              <button
                type="button"
                className="modal-close"
                onClick={() => setShowDetail(false)}
                aria-label="Tutup"
              >
                ×
              </button>
            </div>

            <div className="detail-profile">
              <div className="detail-avatar">
                {selectedParticipant.initials}
              </div>

              <div className="detail-profile-main">
                <h3>{selectedParticipant.name}</h3>
                <span>{selectedParticipant.position}</span>
                <StatusBadge status={selectedParticipant.status} />
              </div>
            </div>

            <div className="detail-section-title">Informasi Kandidat</div>

            <div className="detail-grid">
              <DetailItem label="Nama Lengkap" value={selectedParticipant.name} />
              <DetailItem label="NIK" value={selectedParticipant.nik} />
              <DetailItem label="Email" value={selectedParticipant.email} />
              <DetailItem label="Nomor HP" value={selectedParticipant.phone} />
              <DetailItem
                label="Posisi Dilamar"
                value={selectedParticipant.position}
              />
              <DetailItem
                label="Pendidikan"
                value={selectedParticipant.education}
              />
              <DetailItem
                label="Tanggal Terdaftar"
                value={selectedParticipant.createdAt}
              />
              <DetailItem
                label="Status Seleksi"
                value={selectedParticipant.status}
              />
            </div>

            <div className="detail-section-title">Hasil Evaluasi</div>

            <div className="detail-result-summary">
              <div>
                <span>Nilai Tes</span>
                <strong>
                  {selectedParticipant.score !== null
                    ? `${selectedParticipant.score}/100`
                    : "Belum tersedia"}
                </strong>
              </div>

              <div>
                <span>Kategori</span>
                <strong>
                  {selectedParticipant.category || "Belum tersedia"}
                </strong>
              </div>
            </div>

            <button
              type="button"
              className="detail-close-button"
              onClick={() => setShowDetail(false)}
            >
              Tutup
            </button>
          </div>
        </div>
      )}

      {/* =====================================================
          HASIL TES
      ====================================================== */}

      {showResult && selectedParticipant && (
        <div
          className="admin-admin-participant-modal-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setShowResult(false);
          }}
        >
          <div className="result-modal">
            <div className="admin-participant-modal-header">
              <div>
                <span className="modal-eyebrow">HASIL EVALUASI</span>
                <h2>Hasil Tes Kandidat</h2>
                <p>Ringkasan hasil evaluasi penalaran kognitif.</p>
              </div>

              <button
                type="button"
                className="modal-close"
                onClick={() => setShowResult(false)}
                aria-label="Tutup"
              >
                ×
              </button>
            </div>

            <div className="result-profile">
              <div className="detail-avatar">
                {selectedParticipant.initials}
              </div>

              <div>
                <h3>{selectedParticipant.name}</h3>
                <span>{selectedParticipant.position}</span>
              </div>
            </div>

            <div className="score-card">
              <span>Nilai Tes Kognitif</span>
              <strong>{selectedParticipant.score}</strong>
              <small>dari 100</small>
            </div>

            <div className="category-result">
              <div>
                <span>Kategori Hasil</span>
                <strong>{selectedParticipant.category}</strong>
              </div>
              <StatusBadge status="Selesai" />
            </div>

            <button
              type="button"
              className="detail-close-button"
              onClick={() => setShowResult(false)}
            >
              Tutup
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// =====================================================
// STATUS BADGE
// =====================================================

const StatusBadge = ({ status }) => {
  let className = "status-belum";

  if (status === "Selesai") {
    className = "status-selesai";
  } else if (status === "Sedang Proses") {
    className = "status-proses";
  }

  return (
    <span className={`admin-participant-status ${className}`}>
      <span className="status-dot" />
      {status}
    </span>
  );
};

// =====================================================
// DETAIL ITEM
// =====================================================

const DetailItem = ({ label, value }) => (
  <div className="detail-item">
    <span>{label}</span>
    <strong>{value || "-"}</strong>
  </div>
);

// =====================================================
// ICON
// =====================================================

const Icon = ({ type }) => {
  const props = {
    width: 16,
    height: 16,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  switch (type) {
    case "search":
      return (
        <svg {...props}>
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20L16 16" />
        </svg>
      );

    case "edit":
      return (
        <svg {...props}>
          <path d="M4 20H8L19 9C20.1 7.9 20.1 6.1 19 5C17.9 3.9 16.1 3.9 15 5L4 16V20Z" />
          <path d="M13.5 6.5L17.5 10.5" />
        </svg>
      );

    case "trash":
      return (
        <svg {...props}>
          <path d="M4 7H20" />
          <path d="M10 11V17" />
          <path d="M14 11V17" />
          <path d="M6 7L7 21H17L18 7" />
          <path d="M9 7V4H15V7" />
        </svg>
      );

    case "info":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 11V16" />
          <path d="M12 8H12.01" />
        </svg>
      );

    default:
      return null;
  }
};

export default AdminParticipantManagement;