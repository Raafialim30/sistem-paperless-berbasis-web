import { useMemo, useState, useEffect, useCallback } from "react";
import { adminApi } from "../../services/api";
import "./AdminManagement.css";

const AdminManagement = () => {
  const [admins, setAdmins] = useState([]);

  const loadAdmins = useCallback(async () => {
    try {
      const data = await adminApi.getAdmins();
      setAdmins(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Gagal memuat admin:", err);
    }
  }, []);

  useEffect(() => {
    loadAdmins();
  }, [loadAdmins]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("Semua Status");
  const [currentPage, setCurrentPage] = useState(1);

  const [showModal, setShowModal] = useState(false);
  const [editingAdmin, setEditingAdmin] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "Admin",
    status: "Aktif",
  });

  const itemsPerPage = 5;

  /* =========================
     SEARCH + FILTER
  ========================== */

  const filteredAdmins = useMemo(() => {
    return admins.filter((admin) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        admin.name.toLowerCase().includes(searchValue) ||
        admin.email.toLowerCase().includes(searchValue);

      const matchesStatus =
        statusFilter === "Semua Status" ||
        admin.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [admins, search, statusFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredAdmins.length / itemsPerPage)
  );

  const visibleAdmins = filteredAdmins.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  /* =========================
     FORM
  ========================== */

  const openAddModal = () => {
    setEditingAdmin(null);

    setFormData({
      name: "",
      email: "",
      role: "Admin",
      status: "Aktif",
    });

    setShowModal(true);
  };

  const openEditModal = (admin) => {
    setEditingAdmin(admin);

    setFormData({
      name: admin.name,
      email: admin.email,
      role: admin.role,
      status: admin.status,
    });

    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingAdmin(null);
  };

  const handleFormChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  /* =========================
     CREATE / UPDATE
  ========================== */

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (editingAdmin) {
      try {
        await adminApi.updateAdmin(editingAdmin.id, {
          name: formData.name,
          email: formData.email,
          role: formData.role,
          status: formData.status,
          password: formData.password || undefined,
        });
        loadAdmins();
      } catch (err) {
        alert(err.message || "Gagal mengupdate admin.");
        return;
      }
    } else {
      try {
        await adminApi.createAdmin({
          name: formData.name,
          email: formData.email,
          password: formData.password || "admin123",
          role: formData.role,
          status: formData.status,
        });
        loadAdmins();
      } catch (err) {
        alert(err.message || "Gagal membuat admin.");
        return;
      }
    }

    closeModal();
  };

  /* =========================
     DELETE
  ========================== */

  const handleDelete = async (admin) => {
    if (admin.role === "Super Admin") {
      alert("Super Admin tidak dapat dihapus.");
      return;
    }
    const confirmed = window.confirm(
      `Apakah Anda yakin ingin menghapus admin "${admin.name}"?`
    );

    if (!confirmed) return;

    try {
      await adminApi.deleteAdmin(admin.id);
      loadAdmins();
    } catch (err) {
      alert(err.message || "Gagal menghapus admin.");
    }
  };

  /* =========================
     TOGGLE STATUS
  ========================== */

  const toggleStatus = async (admin) => {
    if (admin.role === "Super Admin") {
      alert("Status Super Admin tidak dapat diubah.");
      return;
    }
    try {
      await adminApi.toggleStatus(admin.id);
      loadAdmins();
    } catch (err) {
      alert(err.message || "Gagal mengubah status admin.");
    }
  };

  /* =========================
     RESET PAGE
  ========================== */

  const handleSearch = (value) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const handleFilter = (value) => {
    setStatusFilter(value);
    setCurrentPage(1);
  };

  return (
    <div className="admin-management">

      {/* =================================
          SIDEBAR
      ================================== */}

      <aside className="admin-management-sidebar">

        <div className="admin-sidebar-brand">

          <div className="admin-sidebar-logo">
            SA
          </div>

          <div>
            <h2>Super Admin</h2>
            <span>Portal Administrasi</span>
          </div>

        </div>

        <nav className="admin-sidebar-navigation">

          <SidebarItem
            icon="dashboard"
            label="Dasbor"
          />

          <SidebarItem
            icon="admin"
            label="Kelola Admin"
            active
          />

          <SidebarItem
            icon="users"
            label="Kelola Peserta"
          />

          <SidebarItem
            icon="database"
            label="Bank Soal"
          />

          <SidebarItem
            icon="test"
            label="Pengelolaan Tes"
          />

          <SidebarItem
            icon="category"
            label="Kategori Nilai"
          />

          <SidebarItem
            icon="result"
            label="Hasil Tes"
          />

          <SidebarItem
            icon="audit"
            label="Audit Log"
          />

          <SidebarItem
            icon="settings"
            label="Pengaturan Sistem"
          />

        </nav>

        <div className="admin-sidebar-bottom">
          <SidebarItem
            icon="profile"
            label="Profil"
          />
        </div>

      </aside>

      {/* =================================
          MAIN
      ================================== */}

      <main className="admin-management-main">

        {/* TOPBAR */}

        <header className="admin-management-topbar">

          <div className="admin-topbar-brand">
            <strong>Super Admin Portal</strong>
          </div>

          <div className="admin-topbar-actions">

            <button className="topbar-icon-button">
              <Icon type="bell" />
            </button>

            <div className="topbar-avatar">
              SA
            </div>

          </div>

        </header>

        {/* CONTENT */}

        <section className="admin-management-content">

          {/* HEADER */}

          <div className="admin-page-header">

            <div>
              <h1>Daftar Admin</h1>

              <p>
                Kelola hak akses dan peran administrator sistem.
              </p>
            </div>

            <button
              className="add-admin-button"
              onClick={openAddModal}
            >
              <span>+</span>
              Tambah Admin
            </button>

          </div>

          {/* FILTER */}

          <div className="admin-toolbar">

            <div className="admin-search">

              <Icon type="search" />

              <input
                type="text"
                placeholder="Cari nama atau email..."
                value={search}
                onChange={(event) =>
                  handleSearch(event.target.value)
                }
              />

            </div>

            <div className="status-filter">

              <label>Filter Status:</label>

              <select
                value={statusFilter}
                onChange={(event) =>
                  handleFilter(event.target.value)
                }
              >
                <option>Semua Status</option>
                <option>Aktif</option>
                <option>Nonaktif</option>
              </select>

            </div>

          </div>

          {/* TABLE */}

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

                      <td>
                        <div className="admin-name-cell">

                          <div className="admin-initials">
                            {admin.initials}
                          </div>

                          <span>{admin.name}</span>

                        </div>
                      </td>

                      <td>
                        <span className="admin-email">
                          {admin.email}
                        </span>
                      </td>

                      <td>
                        <span className="role-text">
                          {admin.role}
                        </span>
                      </td>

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

                      <td>
                        <span className="created-date">
                          {admin.createdAt}
                        </span>
                      </td>

                      <td>

                        <div className="admin-actions">

                          {/* Lihat */}
                          <button
                            title="Lihat detail"
                            onClick={() =>
                              alert(
                                `Detail Admin:\n\nNama: ${admin.name}\nEmail: ${admin.email}\nRole: ${admin.role}\nStatus: ${admin.status}`
                              )
                            }
                          >
                            <Icon type="eye" />
                          </button>

                          {/* Edit */}
                          <button
                            title="Edit admin"
                            onClick={() =>
                              openEditModal(admin)
                            }
                          >
                            <Icon type="edit" />
                          </button>

                          {/* Status */}
                          <button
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

                          {/* Delete */}
                          <button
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

          {/* PAGINATION */}

          <div className="admin-table-footer">

            <span>
              Menampilkan{" "}
              <strong>
                {filteredAdmins.length === 0
                  ? 0
                  : (currentPage - 1) * itemsPerPage + 1}
                -
                {Math.min(
                  currentPage * itemsPerPage,
                  filteredAdmins.length
                )}
              </strong>{" "}
              dari {filteredAdmins.length} admin
            </span>

            <div className="pagination">

              <button
                disabled={currentPage === 1}
                onClick={() =>
                  setCurrentPage((page) =>
                    Math.max(1, page - 1)
                  )
                }
              >
                ‹
              </button>

              {Array.from(
                { length: totalPages },
                (_, index) => index + 1
              ).map((page) => (

                <button
                  key={page}
                  className={
                    currentPage === page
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

              <button
                disabled={currentPage === totalPages}
                onClick={() =>
                  setCurrentPage((page) =>
                    Math.min(totalPages, page + 1)
                  )
                }
              >
                ›
              </button>

            </div>

          </div>

        </section>

      </main>

      {/* =================================
          MODAL TAMBAH / EDIT ADMIN
      ================================== */}

      {showModal && (

        <div
          className="admin-modal-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeModal();
            }
          }}
        >

          <div className="admin-modal">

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
                className="modal-close"
                onClick={closeModal}
              >
                ×
              </button>

            </div>

            <form onSubmit={handleSubmit}>

              <div className="modal-form-group">

                <label>Nama Lengkap</label>

                <input
                  type="text"
                  name="name"
                  placeholder="Masukkan nama lengkap"
                  value={formData.name}
                  onChange={handleFormChange}
                  required
                />

              </div>

              <div className="modal-form-group">

                <label>Alamat Email</label>

                <input
                  type="email"
                  name="email"
                  placeholder="admin@perusahaan.com"
                  value={formData.email}
                  onChange={handleFormChange}
                  required
                />

              </div>

              <div className="modal-form-row">

                <div className="modal-form-group">

                  <label>Role</label>

                  <select
                    name="role"
                    value={formData.role}
                    onChange={handleFormChange}
                  >
                    <option>Admin</option>
                    <option>Super Admin</option>
                  </select>

                </div>

                <div className="modal-form-group">

                  <label>Status</label>

                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleFormChange}
                  >
                    <option>Aktif</option>
                    <option>Nonaktif</option>
                  </select>

                </div>

              </div>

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
};

/* ==========================================
   SIDEBAR ITEM
========================================== */

const SidebarItem = ({
  icon,
  label,
  active = false,
}) => {
  return (
    <button
      className={`admin-sidebar-item ${
        active ? "active" : ""
      }`}
    >
      <Icon type={icon} />
      <span>{label}</span>
    </button>
  );
};

/* ==========================================
   ICON
========================================== */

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

    case "dashboard":
      return (
        <svg {...props}>
          <rect x="3" y="3" width="7" height="7" />
          <rect x="14" y="3" width="7" height="7" />
          <rect x="3" y="14" width="7" height="7" />
          <rect x="14" y="14" width="7" height="7" />
        </svg>
      );

    case "admin":
      return (
        <svg {...props}>
          <circle cx="12" cy="8" r="3" />
          <path d="M5 20C5 16.7 8.1 14 12 14C15.9 14 19 16.7 19 20" />
        </svg>
      );

    case "users":
      return (
        <svg {...props}>
          <circle cx="9" cy="8" r="3" />
          <path d="M3 20C3 16.7 5.7 14 9 14C12.3 14 15 16.7 15 20" />
          <path d="M16 5.5C18.2 5.5 20 7.3 20 9.5" />
        </svg>
      );

    case "database":
      return (
        <svg {...props}>
          <ellipse cx="12" cy="5" rx="8" ry="3" />
          <path d="M4 5V12C4 13.7 7.6 15 12 15C16.4 15 20 13.7 20 12V5" />
          <path d="M4 12V19C4 20.7 7.6 22 12 22C16.4 22 20 20.7 20 19V12" />
        </svg>
      );

    case "test":
      return (
        <svg {...props}>
          <rect x="5" y="3" width="14" height="18" rx="2" />
          <path d="M9 7H15" />
          <path d="M9 11H15" />
          <path d="M9 15H13" />
        </svg>
      );

    case "category":
      return (
        <svg {...props}>
          <path d="M4 6H20" />
          <path d="M4 12H20" />
          <path d="M4 18H20" />
          <circle cx="8" cy="6" r="2" />
          <circle cx="15" cy="12" r="2" />
          <circle cx="10" cy="18" r="2" />
        </svg>
      );

    case "result":
      return (
        <svg {...props}>
          <rect x="4" y="3" width="16" height="18" rx="2" />
          <path d="M8 8H16" />
          <path d="M8 12H16" />
          <path d="M8 16H12" />
        </svg>
      );

    case "audit":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7V12L15 14" />
        </svg>
      );

    case "settings":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="3" />
          <path d="M19 12A7 7 0 0 0 18.5 9.5L20 8L18 6L16.5 7.5A7 7 0 0 0 14 7L13.5 5H10.5L10 7A7 7 0 0 0 7.5 7.5L6 6L4 8L5.5 9.5A7 7 0 0 0 5 12L3 12.5V15.5L5 16A7 7 0 0 0 6 18L4.5 19.5L6.5 21.5L8 20A7 7 0 0 0 10 21L10.5 23H13.5L14 21A7 7 0 0 0 16 20L17.5 21.5L19.5 19.5L18 18A7 7 0 0 0 19 16L21 15.5V12.5L19 12Z" />
        </svg>
      );

    case "profile":
      return (
        <svg {...props}>
          <circle cx="12" cy="8" r="3" />
          <path d="M5 21C5 17.7 8.1 15 12 15C15.9 15 19 17.7 19 21" />
        </svg>
      );

    case "search":
      return (
        <svg {...props}>
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20L16 16" />
        </svg>
      );

    case "bell":
      return (
        <svg {...props}>
          <path d="M18 8A6 6 0 0 0 6 8C6 15 3 15 3 17H21C21 15 18 15 18 8Z" />
          <path d="M10 21H14" />
        </svg>
      );

    case "eye":
      return (
        <svg {...props}>
          <path d="M2.5 12C4.5 8.5 8 6 12 6C16 6 19.5 8.5 21.5 12C19.5 15.5 16 18 12 18C8 18 4.5 15.5 2.5 12Z" />
          <circle cx="12" cy="12" r="3" />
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
};

export default AdminManagement;