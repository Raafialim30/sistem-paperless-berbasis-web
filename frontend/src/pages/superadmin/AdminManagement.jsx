import { useMemo, useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { adminApi } from "../../services/api";
import "./AdminManagement.css";

function AdminManagement() {
  const navigate = useNavigate();
  // ==========================================
  // REAL DATA DARI DATABASE MYSQL
  // ==========================================

  const [admins, setAdmins] = useState([]);

  const loadAdmins = useCallback(async () => {
    try {
      const data = await adminApi.getAdmins();
      setAdmins(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Gagal memuat daftar admin:", err);
    }
  }, []);

  useEffect(() => {
    loadAdmins();
  }, [loadAdmins]);

  // ==========================================
  // SEARCH & FILTER
  // ==========================================

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("Semua Status");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 5;

  // ==========================================
  // MODAL
  // ==========================================

  const [showModal, setShowModal] = useState(false);
  const [editingAdmin, setEditingAdmin] = useState(null);

  // ==========================================
  // FORM
  // ==========================================

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "Admin",
    status: "Aktif",
  });

  // ==========================================
  // SEARCH + FILTER
  // ==========================================

  const filteredAdmins = useMemo(() => {
    const searchValue = search.trim().toLowerCase();

    return admins.filter((admin) => {
      const matchesSearch =
        admin.name.toLowerCase().includes(searchValue) ||
        admin.email.toLowerCase().includes(searchValue);

      const matchesStatus =
        statusFilter === "Semua Status" ||
        admin.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [admins, search, statusFilter]);

  // ==========================================
  // PAGINATION
  // ==========================================

  const totalPages = Math.max(
    1,
    Math.ceil(filteredAdmins.length / itemsPerPage)
  );

  const safeCurrentPage = Math.min(currentPage, totalPages);

  const visibleAdmins = filteredAdmins.slice(
    (safeCurrentPage - 1) * itemsPerPage,
    safeCurrentPage * itemsPerPage
  );

  // ==========================================
  // OPEN ADD MODAL
  // ==========================================

  const openAddModal = () => {
    setEditingAdmin(null);

    setFormData({
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      role: "Admin",
      status: "Aktif",
    });

    setShowModal(true);
  };

  // ==========================================
  // OPEN EDIT MODAL
  // ==========================================

  const openEditModal = (admin) => {
    setEditingAdmin(admin);

    setFormData({
      name: admin.name,
      email: admin.email,
      password: "",
      confirmPassword: "",
      role: admin.role,
      status: admin.status,
    });

    setShowModal(true);
  };

  // ==========================================
  // CLOSE MODAL
  // ==========================================

  const closeModal = () => {
    setShowModal(false);
    setEditingAdmin(null);

    setFormData({
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      role: "Admin",
      status: "Aktif",
    });
  };

  // ==========================================
  // FORM CHANGE
  // ==========================================

  const handleFormChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // ==========================================
  // CREATE / UPDATE
  // ==========================================

  const handleSubmit = async (event) => {
    event.preventDefault();

    // ========================================
    // VALIDASI NAMA
    // ========================================

    if (!formData.name.trim()) {
      alert("Nama lengkap wajib diisi.");
      return;
    }

    // ========================================
    // VALIDASI EMAIL
    // ========================================

    if (!formData.email.trim()) {
      alert("Alamat email wajib diisi.");
      return;
    }

    // ========================================
    // VALIDASI PASSWORD
    // HANYA SAAT TAMBAH ADMIN
    // ========================================

    if (!editingAdmin) {
      if (!formData.password) {
        alert("Password wajib diisi untuk admin baru.");
        return;
      }

      if (formData.password.length < 8) {
        alert("Password minimal 8 karakter.");
        return;
      }

      if (formData.password !== formData.confirmPassword) {
        alert("Password dan konfirmasi password tidak sama.");
        return;
      }
    }

    // ========================================
    // EDIT ADMIN
    // ========================================

    if (editingAdmin) {
      try {
        await adminApi.updateAdmin(editingAdmin.id, {
          name: formData.name.trim(),
          email: formData.email.trim(),
          role: formData.role,
          status: formData.status,
          password: formData.password || undefined,
        });

        // Cek apakah Super Admin yang sedang login mengedit akunnya sendiri
        let isSelf = false;
        try {
          const current = JSON.parse(sessionStorage.getItem("currentUser") || "{}");
          if (current.id === editingAdmin.id || current.email === editingAdmin.email) {
            isSelf = true;
          }
        } catch (e) {}

        if (isSelf) {
          alert("Akun Anda telah diperbarui. Untuk alasan keamanan, sistem akan logout otomatis. Silakan masuk kembali.");
          sessionStorage.removeItem("superAdminLoggedIn");
          sessionStorage.removeItem("currentUser");
          navigate("/superadmin/login");
          return;
        }

        alert("Data admin berhasil diperbarui di database.");
        loadAdmins();
      } catch (err) {
        alert(err.message || "Gagal memperbarui admin.");
        return;
      }
    }

    // ========================================
    // TAMBAH ADMIN BARU
    // ========================================

    else {
      try {
        await adminApi.createAdmin({
          name: formData.name.trim(),
          email: formData.email.trim(),
          password: formData.password,
          role: formData.role,
          status: formData.status,
        });
        alert("Admin baru berhasil ditambahkan ke database.");
        loadAdmins();
      } catch (err) {
        alert(err.message || "Gagal menambahkan admin.");
        return;
      }
    }

    closeModal();
  };

  // ==========================================
  // DELETE ADMIN
  // ==========================================

  const handleDelete = async (admin) => {
    // Proteksi Super Admin
    if (admin.role === "Super Admin") {
      alert("Super Admin tidak dapat dihapus melalui halaman ini.");
      return;
    }

    const confirmed = window.confirm(
      `Apakah Anda yakin ingin menghapus admin "${admin.name}"?`
    );

    if (!confirmed) {
      return;
    }

    try {
      await adminApi.deleteAdmin(admin.id);
      alert("Admin berhasil dihapus dari database.");
      loadAdmins();
      if (visibleAdmins.length === 1 && safeCurrentPage > 1) {
        setCurrentPage((page) => page - 1);
      }
    } catch (err) {
      alert(err.message || "Gagal menghapus admin.");
    }
  };

  // ==========================================
  // TOGGLE STATUS
  // ==========================================

  const toggleStatus = async (admin) => {
    if (admin.role === "Super Admin") {
      alert("Status Super Admin tidak dapat diubah melalui halaman ini.");
      return;
    }

    try {
      await adminApi.toggleStatus(admin.id);
      loadAdmins();
    } catch (err) {
      alert(err.message || "Gagal mengubah status admin.");
    }
  };

  // ==========================================
  // SEARCH
  // ==========================================

  const handleSearch = (value) => {
    setSearch(value);
    setCurrentPage(1);
  };

  // ==========================================
  // FILTER
  // ==========================================

  const handleFilter = (value) => {
    setStatusFilter(value);
    setCurrentPage(1);
  };

  // ==========================================
  // DETAIL ADMIN
  // ==========================================

  const handleView = (admin) => {
    alert(
      `Detail Admin\n\n` +
        `Nama: ${admin.name}\n` +
        `Email: ${admin.email}\n` +
        `Role: ${admin.role}\n` +
        `Status: ${admin.status}\n` +
        `Tanggal Dibuat: ${admin.createdAt}`
    );
  };

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <div className="admin-management-page-wrapper">

      <section className="admin-management-content">

        {/* =====================================
            PAGE HEADER
        ====================================== */}

        <div className="admin-page-header">

          <div>
            <span className="admin-page-eyebrow">
              Manajemen Administrator
            </span>

            <h1>Daftar Admin</h1>

            <p>
              Kelola administrator, hak akses, role, dan status akun
              pada sistem secara terpusat.
            </p>
          </div>

          <button
            type="button"
            className="add-admin-button"
            onClick={openAddModal}
          >
            <span>+</span>
            Tambah Admin
          </button>

        </div>

        {/* =====================================
            SUMMARY
        ====================================== */}

        <div className="admin-summary">
          <div className="admin-summary-card">
            <span>Total Admin</span>
            <strong>{admins.length}</strong>
          </div>

          <div className="admin-summary-card">
            <span>Admin Aktif</span>
            <strong>
              {admins.filter((admin) => admin.status === "Aktif").length}
            </strong>
          </div>

          <div className="admin-summary-card">
            <span>Admin Nonaktif</span>
            <strong>
              {admins.filter((admin) => admin.status === "Nonaktif").length}
            </strong>
          </div>

          <div className="admin-summary-card">
            <span>Super Admin</span>
            <strong>
              {admins.filter((admin) => admin.role === "Super Admin").length}
            </strong>
          </div>
        </div>

        {/* =====================================
            FILTER TOOLBAR
        ====================================== */}

        <div className="admin-toolbar">

          <div className="admin-search">

            <Icon type="search" />

            <input
              type="text"
              placeholder="Cari nama atau email administrator..."
              value={search}
              onChange={(event) =>
                handleSearch(event.target.value)
              }
            />

          </div>

          <div className="status-filter">

            <label htmlFor="status-filter">
              Filter Status:
            </label>

            <select
              id="status-filter"
              value={statusFilter}
              onChange={(event) =>
                handleFilter(event.target.value)
              }
            >
              <option value="Semua Status">
                Semua Status
              </option>

              <option value="Aktif">
                Aktif
              </option>

              <option value="Nonaktif">
                Nonaktif
              </option>
            </select>

          </div>

        </div>

        {/* =====================================
            TABLE
        ====================================== */}

        <div className="admin-table-wrapper">

          <table className="admin-table">

            <thead>
              <tr>
                <th>NAMA</th>
                <th>EMAIL</th>
                <th>ROLE</th>
                <th>STATUS</th>
                <th>TANGGAL DIBUAT</th>
                <th>AKSI</th>
              </tr>
            </thead>

            <tbody>

              {visibleAdmins.length > 0 ? (
                visibleAdmins.map((admin) => (

                  <tr key={admin.id}>

                    {/* NAMA */}
                    <td>
                      <div className="admin-name-cell">

                        <div className="admin-initials">
                          {admin.initials}
                        </div>

                        <span>
                          {admin.name}
                        </span>

                      </div>
                    </td>

                    {/* EMAIL */}
                    <td>
                      <span className="admin-email">
                        {admin.email}
                      </span>
                    </td>

                    {/* ROLE */}
                    <td>
                      <span className="role-text">
                        {admin.role}
                      </span>
                    </td>

                    {/* STATUS */}
                    <td>
                      <span
                        className={`status-badge ${
                          admin.status === "Aktif"
                            ? "status-active"
                            : "status-inactive"
                        }`}
                      >
                        {admin.status}
                      </span>
                    </td>

                    {/* TANGGAL */}
                    <td>
                      <span className="created-date">
                        {admin.createdAt}
                      </span>
                    </td>

                    {/* AKSI */}
                    <td>

                      <div className="admin-actions">

                        {/* LIHAT */}
                        <button
                          type="button"
                          title="Lihat detail"
                          onClick={() =>
                            handleView(admin)
                          }
                        >
                          <Icon type="eye" />
                        </button>

                        {/* EDIT */}
                        <button
                          type="button"
                          title="Edit admin"
                          onClick={() =>
                            openEditModal(admin)
                          }
                        >
                          <Icon type="edit" />
                        </button>

                        {/* STATUS */}
                        <button
                          type="button"
                          title={
                            admin.status === "Aktif"
                              ? "Nonaktifkan"
                              : "Aktifkan"
                          }
                          onClick={() =>
                            toggleStatus(admin)
                          }
                        >
                          <Icon type="power" />
                        </button>

                        {/* DELETE */}
                        <button
                          type="button"
                          className="delete-action"
                          title="Hapus admin"
                          onClick={() =>
                            handleDelete(admin)
                          }
                        >
                          <Icon type="trash" />
                        </button>

                      </div>

                    </td>

                  </tr>

                ))
              ) : (

                <tr>
                  <td
                    colSpan="6"
                    className="empty-table"
                  >
                    Tidak ada admin yang ditemukan.
                  </td>
                </tr>

              )}

            </tbody>

          </table>

        </div>

        {/* =====================================
            TABLE FOOTER
        ====================================== */}

        <div className="admin-table-footer">

          <span>

            Menampilkan{" "}

            <strong>
              {filteredAdmins.length === 0
                ? 0
                : (safeCurrentPage - 1) *
                    itemsPerPage +
                  1}
              -
              {Math.min(
                safeCurrentPage * itemsPerPage,
                filteredAdmins.length
              )}
            </strong>{" "}

            dari {filteredAdmins.length} admin

          </span>

          <div className="pagination">

            {/* PREVIOUS */}
            <button
              type="button"
              disabled={safeCurrentPage === 1}
              onClick={() =>
                setCurrentPage((page) =>
                  Math.max(1, page - 1)
                )
              }
            >
              ‹
            </button>

            {/* PAGE NUMBER */}
            {Array.from(
              { length: totalPages },
              (_, index) => index + 1
            ).map((page) => (

              <button
                type="button"
                key={page}
                className={
                  safeCurrentPage === page
                    ? "pagination-active"
                    : ""
                }
                onClick={() =>
                  setCurrentPage(page)
                }
              >
                {page}
              </button>

            ))}

            {/* NEXT */}
            <button
              type="button"
              disabled={
                safeCurrentPage === totalPages
              }
              onClick={() =>
                setCurrentPage((page) =>
                  Math.min(
                    totalPages,
                    page + 1
                  )
                )
              }
            >
              ›
            </button>

          </div>

        </div>

      </section>

      {/* =====================================
          MODAL TAMBAH / EDIT ADMIN
      ====================================== */}

      {showModal && (

        <div
          className="admin-modal-overlay"
          onMouseDown={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              closeModal();
            }
          }}
        >

          <div className="admin-modal">

            {/* MODAL HEADER */}
            <div className="admin-modal-header">

              <div>

                <h2>
                  {editingAdmin
                    ? "Edit Admin"
                    : "Tambah Admin"}
                </h2>

                <p>
                  {editingAdmin
                    ? "Perbarui informasi administrator."
                    : "Tambahkan administrator baru ke sistem."}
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

            {/* FORM */}
            <form onSubmit={handleSubmit}>

              {/* NAMA */}
              <div className="modal-form-group">

                <label htmlFor="admin-name">
                  Nama Lengkap
                </label>

                <input
                  id="admin-name"
                  type="text"
                  name="name"
                  placeholder="Masukkan nama lengkap"
                  value={formData.name}
                  onChange={handleFormChange}
                  required
                />

              </div>

              {/* EMAIL */}
              <div className="modal-form-group">

                <label htmlFor="admin-email">
                  Alamat Email
                </label>

                <input
                  id="admin-email"
                  type="email"
                  name="email"
                  placeholder="admin@perusahaan.com"
                  value={formData.email}
                  onChange={handleFormChange}
                  required
                />

              </div>

              {/* PASSWORD
                  HANYA MUNCUL SAAT TAMBAH */}
              {!editingAdmin && (

                <div className="modal-form-row">

                  {/* PASSWORD */}
                  <div className="modal-form-group">

                    <label htmlFor="admin-password">
                      Password
                    </label>

                    <input
                      id="admin-password"
                      type="password"
                      name="password"
                      placeholder="Minimal 8 karakter"
                      value={formData.password}
                      onChange={handleFormChange}
                      required
                      autoComplete="new-password"
                    />

                  </div>

                  {/* KONFIRMASI */}
                  <div className="modal-form-group">

                    <label htmlFor="admin-confirm-password">
                      Konfirmasi Password
                    </label>

                    <input
                      id="admin-confirm-password"
                      type="password"
                      name="confirmPassword"
                      placeholder="Ulangi password"
                      value={formData.confirmPassword}
                      onChange={handleFormChange}
                      required
                      autoComplete="new-password"
                    />

                  </div>

                </div>

              )}

              {/* ROLE + STATUS */}
              <div className="modal-form-row">

                {/* ROLE */}
                <div className="modal-form-group">

                  <label htmlFor="admin-role">
                    Role
                  </label>

                  <select
                    id="admin-role"
                    name="role"
                    value={formData.role}
                    onChange={handleFormChange}
                  >
                    <option value="Admin">
                      Admin
                    </option>

                    <option value="Super Admin">
                      Super Admin
                    </option>
                  </select>

                </div>

                {/* STATUS */}
                <div className="modal-form-group">

                  <label htmlFor="admin-status">
                    Status
                  </label>

                  <select
                    id="admin-status"
                    name="status"
                    value={formData.status}
                    onChange={handleFormChange}
                  >
                    <option value="Aktif">
                      Aktif
                    </option>

                    <option value="Nonaktif">
                      Nonaktif
                    </option>
                  </select>

                </div>

              </div>

              {/* INFO PASSWORD SAAT EDIT */}
              {editingAdmin && (

                <div className="password-info">
                  Untuk mengubah password admin,
                  gunakan fitur reset password.
                </div>

              )}

              {/* BUTTON */}
              <div className="modal-actions">

                <button
                  type="button"
                  className="modal-cancel"
                  onClick={closeModal}
                >
                  Batal
                </button>

                <button
                  type="submit"
                  className="modal-save"
                >
                  {editingAdmin
                    ? "Simpan Perubahan"
                    : "Tambah Admin"}
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}

/* ==========================================
   ICON COMPONENT
========================================== */

function Icon({ type }) {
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
          <circle
            cx="11"
            cy="11"
            r="7"
          />
          <path d="M20 20L16 16" />
        </svg>
      );

    case "eye":
      return (
        <svg {...props}>
          <path d="M2.5 12C4.5 8.5 8 6 12 6C16 6 19.5 8.5 21.5 12C19.5 15.5 16 18 12 18C8 18 4.5 15.5 2.5 12Z" />
          <circle
            cx="12"
            cy="12"
            r="3"
          />
        </svg>
      );

    case "edit":
      return (
        <svg {...props}>
          <path d="M4 20H8L19 9C20.1 7.9 20.1 6.1 19 5C17.9 3.9 16.1 3.9 15 5L4 16V20Z" />
          <path d="M13.5 6.5L17.5 10.5" />
        </svg>
      );

    case "power":
      return (
        <svg {...props}>
          <path d="M12 3V12" />
          <path d="M7 5.5A8 8 0 1 0 17 5.5" />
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

    default:
      return null;
  }
}

export default AdminManagement;