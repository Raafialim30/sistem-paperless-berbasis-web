# Software Requirements Specification (SRS)
## for
## Sistem Paperless Berbasis Web pada Pelaksanaan Tes Penalaran untuk Seleksi Pelamar (Departemen Cutting)

**Version 1.0 approved**  

**Prepared by**  
**Raafi Muhammad Alim**  
**2 Desember 2026**

---

## Table of Contents

- [1. Pendahuluan](#1-pendahuluan)
  - [1.1 Tujuan Penulisan Dokumen](#11-tujuan-penulisan-dokumen)
  - [1.2 Audien yang Dituju dan Pembaca yang Disarankan](#12-audien-yang-dituju-dan-pembaca-yang-disarankan)
  - [1.3 Ruang Lingkup](#13-ruang-lingkup)
  - [1.4 Definisi dan Istilah](#14-definisi-dan-istilah)
  - [1.5 Referensi](#15-referensi)
- [2. Deskripsi Keseluruhan](#2-deskripsi-keseluruhan)
  - [2.1 Deskripsi Produk](#21-deskripsi-produk)
  - [2.2 Fungsi Produk](#22-fungsi-produk)
  - [2.3 Penggolongan Karakteristik Pengguna](#23-penggolongan-karakteristik-pengguna)
  - [2.4 Lingkungan Operasi / Asumsi dan Dependensi](#24-lingkungan-operasi--asumsi-dan-dependensi)
  - [2.5 Batasan Desain dan Implementasi](#25-batasan-desain-dan-implementasi)
  - [2.6 Dokumentasi Pengguna](#26-dokumentasi-pengguna)
- [3. Functional Requirement](#3-functional-requirement)
- [4. Non Functional Requirements](#4-non-functional-requirements)
- [5. Perancangan Perilaku Sistem](#5-perancangan-perilaku-sistem)
  - [5.1 Use Case Diagram & Spesifikasi Use Case](#51-use-case-diagram--spesifikasi-use-case)
  - [5.2 Alur Sistem (Activity Diagram / Swimlane)](#52-alur-sistem-activity-diagram--swimlane)
  - [5.3 Arsitektur Sistem](#53-arsitektur-sistem)
  - [5.4 Class Diagram & Perancangan Data](#54-class-diagram--perancangan-data)
  - [5.5 Sequence Diagram](#55-sequence-diagram)
- [6. Kebutuhan Antarmuka Eksternal](#6-kebutuhan-antarmuka-eksternal)
  - [6.1 User Interfaces](#61-user-interfaces)
  - [6.2 Hardware Interface](#62-hardware-interface)
  - [6.3 Software Interface](#63-software-interface)
  - [6.4 Communication Interface](#64-communication-interface)
- [7. Pengujian Sistem (Testing)](#7-pengujian-sistem-testing)
  - [7.1 Pengujian Fungsional (Black-Box Testing)](#71-pengujian-fungsional-black-box-testing)
  - [7.2 Pengujian Logika / Algoritma](#72-pengujian-logika--algoritma)
- [Revision History](#revision-history)

---

## Revision History

| Name | Date | Reason For Changes | Version |
| :--- | :--- | :--- | :--- |
| Raafi Muhammad Alim | 2 Desember 2026 | Penyusunan awal dokumen SRS Bab 1–4 berdasarkan analisis kode sumber Sistem Paperless Berbasis Web | 1.0 |
| Raafi Muhammad Alim | 2 Desember 2026 | Penambahan Bab 5 (Perancangan Perilaku Sistem: Use Case, Activity Diagram, Arsitektur, Class Diagram, CDM/PDM, dan Sequence Diagram) | 1.0 |
| Raafi Muhammad Alim | 2 Desember 2026 | Penambahan Bab 6 (Kebutuhan Antarmuka Eksternal) dan Bab 7 (Pengujian Sistem: Black-Box & Logika/Algoritma) | 1.0 |

---

## 1. Pendahuluan

### 1.1 Tujuan Penulisan Dokumen
Tujuan dari dokumen *Software Requirements Specification* (SRS) ini adalah untuk memberikan deskripsi lengkap mengenai spesifikasi kebutuhan fungsional dan non-fungsional dari aplikasi **Sistem Paperless Berbasis Web pada Pelaksanaan Tes Penalaran untuk Seleksi Pelamar (Departemen Cutting)**. Dokumen ini disusun sebagai panduan teknis bagi tim pengembang dalam memelihara dan mengembangkan fitur aplikasi, menjadi acuan tim penguji dalam memverifikasi kesesuaian sistem terhadap kebutuhan bisnis rekrutmen, serta menjadi dokumentasi resmi bagi pemangku kepentingan pada laporan akhir magang.

### 1.2 Audien yang Dituju dan Pembaca yang Disarankan
Dokumen ini ditujukan untuk seluruh pemangku kepentingan yang terlibat dalam pengembangan, pengujian, dan pengoperasian **Sistem Paperless Berbasis Web**. Pembaca diharapkan memiliki pemahaman dasar mengenai pengembangan aplikasi web modern. Pembaca yang disarankan meliputi:

a) **Tim Pengembang dan Teknisi (*Developers*):** Bertanggung jawab penuh dalam menerjemahkan spesifikasi kebutuhan ke dalam baris kode, baik pada sisi *Frontend* (**React.js** dengan Create React App dan Vite) maupun *Backend* (**Python Flask** dan **FastAPI** beserta integrasi ORM **SQLAlchemy**).  
b) **Manajer Proyek (*Project Managers*):** Menggunakan dokumen ini untuk memantau progres pengembangan, mengelola ruang lingkup pekerjaan, serta memastikan seluruh target fitur seleksi karyawan tercapai sesuai jadwal.  
c) **Tim Penjamin Mutu dan Penguji (*Quality Assurance & Testers*):** Menggunakan dokumen ini sebagai standar dasar dalam menyusun skenario pengujian (*test case*) fungsional maupun non-fungsional guna memastikan aplikasi bebas dari *bug* dan sesuai spesifikasi kode.  
d) **Administrator Sistem (*Super Admin* & *Admin HRD*):** Bertanggung jawab dalam pengelolaan operasional sistem rekrutmen, mulai dari konfigurasi server, pemeliharaan basis data MySQL/SQLite, pengelolaan paket tes dan bank soal, pemantauan hasil tes, hingga pengaturan hak akses akun pengelola.  
e) **Pengguna Akhir (*End Users / Participant*):** Calon pelamar kerja untuk penempatan **Departemen Cutting** yang menggunakan portal pelamar untuk mendaftar, mengikuti ujian seleksi secara daring (*paperless*), dan melihat evaluasi hasil tesnya.

### 1.3 Ruang Lingkup
Aplikasi **Sistem Paperless Berbasis Web** dikembangkan sebagai platform digital seleksi calon karyawan baru (khusus penempatan **Departemen Cutting**) guna menggantikan formulir pendaftaran dan lembar ujian berbasis kertas. Ruang lingkup dan batasan teknis/operasional yang nyata di dalam kode sumber meliputi:

1. **Fokus Fungsional & Domain Seleksi:** Sistem berfokus pada pelaksanaan tiga modul asesmen utama pada aplikasi portal utama, yaitu **Tes Penalaran** (`TEST-PEN`, 30 soal logika/verbal/numerik, durasi 45 menit, `passing_score = 70`), **Tes Psikotes** (`TEST-PSI`, 50 pernyataan skala Likert berbasis 5 dimensi *Big Five*, durasi 30 menit), dan **Tes Buta Warna** (`TEST-BW`, citra pelat titik warna Ishihara pada `/static/ishihara/`, durasi 15 menit, `passing_score = 80`), serta modul tambahan ujian lembar kerja bilingual Indonesia–Mandarin dan 36 soal penalaran pola berbasis gambar hasil pemrosesan PDF CamScanner (`TesDasar.jsx` & `TesPenalaran.jsx`).
2. **Batasan Posisi Pelamar:** Formulir registrasi publik kandidat (`ParticipantLogin.jsx` dan `ParticipantForm.jsx`) secara otomatis menetapkan kolom `position` menjadi `'Departemen Cutting'`, sehingga tidak menyediakan dropdown posisi lain pada sisi pelamar.
3. **Batasan Ukuran Unggahan File & Format Aset:** Pada konfigurasi Back-End (`backend/config.py`), ukuran maksimum unggahan berkas dibatasi sebesar **16 MB** (`MAX_CONTENT_LENGTH = 16 * 1024 * 1024`) dengan folder penyimpanan lokal pada direktori `uploads/`. Gambar pelat Ishihara (`ishihara_plate_1.png` s/d `ishihara_plate_20.png`) dan soal matriks pola (`soal_1.png` s/d `soal_36.png`) disimpan dalam format **PNG** di direktori statis lokal (`backend/static/ishihara/`, `frontend/public/static/ishihara/`, dan `frontend/public/assets/penalaran/`).
4. **Batasan Validasi & Hak Akses Rute:** Nomor Induk Kependudukan (`nik`) pelamar divalidasi harus berupa tepat **16 digit angka** (`^\d{16}$`). Rute antarmuka dipisahkan menjadi tiga portal terpisah (`/superadmin/*`, `/admin/*`, dan `/participant/*`), dan rute `/` otomatis mengarahkan ke `/participant/login`. Pada endpoint soal ujian kandidat (`/api/tests/<test_id>/questions` dan `/api/tests/active/questions`), server wajib memanggil `to_dict(include_answer=False)` agar kolom `correct_answer` dan `explanation` tidak pernah dikirim ke sisi klien.
5. **Dependensi Koneksi & Layanan Eksternal:** Secara operasional aplikasi memerlukan koneksi jaringan HTTP/HTTPS yang stabil antara *Frontend* dan *Backend* serta akses ke basis data (**MySQL** `paperless_db` atau **SQLite** `ujian_seleksi.db`). Sistem ini tidak bergantung pada API pihak ketiga eksternal (seperti layanan peta atau *payment gateway*), melainkan melayani seluruh API, aset gambar, serta ekspor Excel secara mandiri.

### 1.4 Definisi dan Istilah
Untuk menghindari perbedaan interpretasi istilah yang digunakan dalam dokumen ini, berikut adalah definisi operasional dari istilah teknis dan akronim yang terdapat pada proyek:

- **SRS (*Software Requirements Specification*):** Dokumen teknis yang merinci spesifikasi kebutuhan fungsional dan non-fungsional perangkat lunak sebagai acuan pengembangan dan pengujian sistem.
- **Sistem Paperless Berbasis Web:** Aplikasi seleksi pelamar kerja berbasis web yang menggantikan proses administrasi dan ujian kertas dengan portal digital terpadu.
- **Super Admin:** Peran pengelola tertinggi (`role = 'Super Admin'` pada tabel `admins`) yang memiliki akses penuh terhadap seluruh modul termasuk Kelola Admin, Kategori Nilai, Audit Log, Profil, dan Pengaturan Sistem.
- **Admin:** Peran pengelola operasional HRD (`role = 'Admin'` pada tabel `admins`) yang bertugas mengelola peserta, bank soal, paket tes, serta memantau hasil ujian.
- **Participant (Pelamar):** Calon karyawan penempatan `Departemen Cutting` yang datanya tersimpan pada tabel `participants` dan berhak mengikuti ujian seleksi online.
- **NIK:** Nomor Induk Kependudukan (16 digit angka) yang menjadi kunci identitas unik (`unique=True`) setiap pelamar saat registrasi dan login.
- **TEST-PEN / TEST-PSI / TEST-BW:** Kode pengenal tiga paket asesmen utama pada tabel `tests`, masing-masing untuk Tes Penalaran, Tes Psikotes (Big Five), dan Tes Buta Warna (Ishihara).
- **Big Five Personality:** Model lima dimensi kepribadian (*Extraversion, Agreeableness, Conscientiousness, Emotional Stability, Openness to Experience*) yang dihitung pada `backend/routes/results.py` menggunakan konversi skala Likert (`A=1` s/d `E=5`).
- **REST API (*Representational State Transfer Application Programming Interface*):** Arsitektur komunikasi data berbasis HTTP/JSON yang menghubungkan antarmuka React dengan server Python Flask dan FastAPI.
- **React.js (`react` & `react-dom`):** Pustaka JavaScript untuk membangun antarmuka pengguna (*Frontend* SPA) dengan navigasi halaman menggunakan `react-router-dom`.
- **Create React App (`react-scripts`) & Vite:** *Build tool* dan *bundler* yang digunakan pada folder `frontend/` (CRA untuk portal utama `App.js` dan Vite untuk modul lembar kerja `App.jsx`).
- **Flask & FastAPI:** *Web framework* Python yang digunakan pada sisi *Backend* (`backend/app.py` memakai Flask; `backend/main.py` memakai FastAPI dan `uvicorn`).
- **SQLAlchemy & Flask-SQLAlchemy:** Pustaka *Object-Relational Mapping* (ORM) Python yang memetakan kelas model (`models.py`) ke tabel relasional basis data.
- **PyMySQL:** *Database driver* Python murni untuk menghubungkan SQLAlchemy ke server basis data MySQL/MariaDB (`paperless_db`).
- **JWT (*JSON Web Token*):** Token otorisasi berbasis standar RFC 7519 dengan algoritma HMAC-SHA256 (`HS256`) yang diimplementasikan di `backend/security.py`.
- **CORS (*Cross-Origin Resource Sharing*):** Mekanisme keamanan HTTP header (`flask-cors` dan `CORSMiddleware`) yang mengatur domain Front-End mana saja yang diizinkan mengakses API Back-End.
- **Gunicorn:** *WSGI HTTP Server* Python untuk menjalankan aplikasi Flask pada lingkungan produksi berbasis Linux (`backend/wsgi.py`, `backend/Procfile`).
- **Pillow, Pandas, & OpenPyXL:** Pustaka Python pendukung yang digunakan untuk pembuatan gambar pelat Ishihara (`seed_dataset.py`) serta pengolahan data dan ekspor laporan `.xlsx` (`main.py`).

### 1.5 Referensi
Dokumen ini disusun berdasarkan referensi berikut:

- **IEEE Std 830-1998**, *IEEE Recommended Practice for Software Requirements Specifications*.
- **React Documentation (v19.x)** & **React Router Documentation (v7.x)**. Tersedia: `https://react.dev/` dan `https://reactrouter.com/`. (Referensi implementasi antarmuka SPA pada `frontend/`).
- **Vite Documentation (v8.x)** & **Create React App Documentation**. Tersedia: `https://vite.dev/` dan `https://create-react-app.dev/`. (Referensi *tooling* dan *production build* Front-End).
- **Pallets Projects — Flask Documentation (v3.1.x)** & **Werkzeug Security Utilities**. Tersedia: `https://flask.palletsprojects.com/` dan `https://werkzeug.palletsprojects.com/`. (Dokumentasi teknis pengembangan Back-End REST API dan password hashing).
- **SQLAlchemy Documentation (v2.0.x)** & **Flask-SQLAlchemy (v3.1.x)**. Tersedia: `https://www.sqlalchemy.org/`. (Referensi perancangan model basis data relasional).
- **FastAPI Documentation** & **Uvicorn ASGI Server**. Tersedia: `https://fastapi.tiangolo.com/`. (Referensi pengembangan API modul lembar kerja `backend/main.py`).
- **Pillow (PIL Fork)**, **Pandas**, & **OpenPyXL Documentation**. Tersedia: `https://pillow.readthedocs.io/` dan `https://pandas.pydata.org/`. (Referensi pembuatan pelat Ishihara dan ekspor spreadsheet `.xlsx`).

---

## 2. Deskripsi Keseluruhan

### 2.1 Deskripsi Produk
**Sistem Paperless Berbasis Web pada Pelaksanaan Tes Penalaran untuk Seleksi Pelamar (Departemen Cutting)** merupakan platform aplikasi web *end-to-end* yang dirancang untuk mendigitalisasi seluruh siklus rekrutmen dan asesmen kandidat karyawan baru secara *paperless*. Sebelum adanya sistem ini, proses seleksi dilakukan menggunakan formulir identitas dan lembar soal cetak (seperti soal hitungan dasar bilingual Indonesia–Mandarin, tes penalaran pola matriks, psikotes, dan tes buta warna) yang membutuhkan koreksi serta rekapitulasi manual oleh staf HRD.

Melalui sistem ini, pelamar melakukan registrasi atau login menggunakan NIK, mengerjakan modul tes secara langsung di peramban dengan pengatur waktu otomatis (*countdown timer*), dan menerima hasil evaluasi instan sesaat setelah selesai. Sementara itu, staf **Admin HRD** dan **Super Admin** dapat mengelola bank soal, paket tes, kategori penilaian, akun pengelola, jejak audit aktivitas, hingga memantau rekapitulasi nilai secara terpusat.

Secara arsitektur, produk ini menerapkan pemisahan **Client–Server (Front-End — Back-End — Database)**:
1. **Aplikasi Portal Utama:** Menggunakan **React.js** (`react-scripts` / CRA pada `src/App.js`) sebagai *Single Page Application* yang berkomunikasi lewat HTTP/JSON melalui `frontend/src/services/api.js` ke Back-End **Python Flask** (`backend/app.py`, 11 Blueprint REST API) yang terhubung melalui **Flask-SQLAlchemy** + **PyMySQL** ke basis data **MySQL (`paperless_db`)**.
2. **Modul Lembar Kerja Stella / CamScanner:** Menggunakan antarmuka **React + Vite** (`src/App.jsx`) yang terhubung ke layanan **FastAPI** (`backend/main.py`) dan basis data **SQLite (`ujian_seleksi.db`)** untuk melayani lembar kerja Tes Dasar bilingual, 36 soal gambar penalaran matriks pola, serta ekspor rekapitulasi ke Excel (`.xlsx`).

### 2.2 Fungsi Produk
Berdasarkan modul dan halaman yang diimplementasikan di dalam kode sumber, sistem memiliki fungsi-fungsi utama sebagai berikut:

1. **Autentikasi & Registrasi Multi-Role:** Menyediakan portal masuk terpisah untuk `Super Admin` (`/superadmin/login`), `Admin` (`/admin/login`), dan `Participant` (`/participant/login` & `/participant/register`), dilengkapi penerbitan token JWT HS256 dan verifikasi peran.
2. **Portal Asesmen Pelamar (`Participant`):** Menyediakan dasbor progres pelamar (`ParticipantDashboard`), pusat modul tes aktif (`ParticipantTestCenter`), halaman petunjuk pelaksanaan (`InstructionPage`), halaman pengerjaan ujian berwaktu (`TestPage`), halaman hasil evaluasi & profil kepribadian (`ResultPage`, `ParticipantResult`), serta pembaruan profil kandidat (`ParticipantProfile`).
3. **Penilaian Otomatis (*Auto-Scoring Engine*):** Menghitung nilai secara otomatis di sisi server (`backend/routes/results.py`):
   - Persentase jawaban benar terhadap `passing_score` dan pemetaan predikat dari tabel `score_categories` untuk **Tes Penalaran (`TEST-PEN`)** dan **Tes Buta Warna (`TEST-BW`)**.
   - Konversi skala Likert (`A=1` s/d `E=5`) serta kalkulasi skor total, rata-rata, persentase, tingkat dimensi, dan dimensi dominan 5 faktor **Big Five** untuk **Tes Psikotes (`TEST-PSI`)**.
4. **Manajemen Data Master & Operasional HRD (`Admin` & `Super Admin`):** Menyediakan fasilitas CRUD lengkap untuk pengelolaan pelamar (`ParticipantManagement`, `AdminParticipantManagement`), bank soal teks & gambar (`QuestionBank`, `AdminQuestionBank`, `AdminQuestionForm`), paket tes (`TestManagement`), pemantauan hasil dan rincian jawaban (`ResultManagement`), serta statistik dasbor (`AdminDashboard`, `SuperAdminDashboard`).
5. **Administrasi Lanjutan & Tata Kelola Sistem (`Super Admin`):** Menyediakan manajemen akun admin (`AdminManagement`), konfigurasi rentang nilai (`CategoryManagement`), pemantauan riwayat aktivitas sistem (`AuditLog`), manajemen profil & sandi (`SuperAdminProfile`), dan konfigurasi global aplikasi (`SystemSettings`).
6. **Modul Lembar Kerja Digital & Ekspor Excel (Vite + FastAPI):** Menyediakan replika digital kertas ujian Lembar 1 (`TesDasar.jsx`), ujian 36 soal gambar matriks pola Lembar 2 dengan sistem poin berbobot dan penalti (`TesPenalaran.jsx`), dasbor rekap HRD (`AdminDashboard.jsx`), serta pengunduhan file `Rekap_Seleksi_Karyawan.xlsx`.

### 2.3 Penggolongan Karakteristik Pengguna
Karakteristik pengguna yang berinteraksi dengan **Sistem Paperless Berbasis Web** terbagi ke dalam kategori peran sesuai mekanisme autentikasi pada kode sumber sebagai berikut:

**Tabel 1 Karakteristik Pengguna**

| Karakteristik Pengguna | Deskripsi Tugas |
| :--- | :--- |
| **Super Admin** | Pengguna dengan hak akses tertinggi pada tabel `admins` (`role = 'Super Admin'`). Bertanggung jawab mengelola akun Admin/Super Admin (tambah, ubah, aktif/nonaktif, hapus), mengelola kategori rentang nilai (`score_categories`), memantau statistik & tren kelulusan bulanan, memantau `audit_logs`, mengelola peserta, bank soal, paket tes, hasil ujian, serta mengatur konfigurasi sistem global (`system_settings`) dan kata sandi profil. |
| **Admin** | Staf HRD / tim seleksi pada tabel `admins` (`role = 'Admin'`). Bertugas menjalankan operasional seleksi harian: memantau dasbor statistik admin, mendaftarkan/mengelola data pelamar, menambah dan menyunting bank soal serta paket tes, serta meninjau daftar hasil tes dan rincian jawaban peserta. |
| **Participant (Pelamar)** | Calon karyawan untuk penempatan `Departemen Cutting` pada tabel `participants`. Bertugas melakukan registrasi data diri dengan NIK 16 digit atau login menggunakan NIK terdaftar, membaca instruksi tes, mengerjakan modul asesmen (Penalaran, Psikotes Big Five, atau Buta Warna Ishihara) dalam batas waktu yang ditentukan, melihat/mencetak hasil tes, serta memperbarui profil pribadi. |
| **Admin HRD (Modul Lembar Kerja FastAPI)** | Pengelola HRD pada modul tambahan (`frontend/src/AdminDashboard.jsx`) yang masuk menggunakan kata sandi terproteksi (`hrd2026`) untuk memantau rekap nilai Tes Dasar (Lembar 1) dan Tes Penalaran Pola (Lembar 2), mencari kandidat, serta mengunduh laporan Excel (`.xlsx`). |

### 2.4 Lingkungan Operasi / Asumsi dan Dependensi
Operasional **Sistem Paperless Berbasis Web** didasarkan pada sejumlah asumsi teknis serta ketergantungan pada perangkat lunak dan pustaka berikut:

1. **Asumsi Operasional:** Perangkat pengguna memiliki peramban web modern dengan JavaScript aktif, resolusi layar yang memadai untuk membaca teks maupun gambar pelat Ishihara/matriks pola, serta memiliki koneksi jaringan stabil ke server API dan basis data.
2. **Dependensi Perangkat Lunak & Library:** Spesifikasi seluruh komponen lingkungan operasi yang terdeteksi langsung di dalam berkas konfigurasi proyek (`backend/requirements.txt`, `frontend/package.json`, `backend/runtime.txt`, dan environment Python terpasang) disajikan pada tabel berikut:

**Tabel 2 Lingkungan Operasi (Asumsi dan Dependensi)**

| Komponen | Lingkungan Operasi | Spesifikasi |
| :--- | :--- | :--- |
| **Perangkat Lunak Utama** | Sistem Operasi | Windows 10/11 (pengembangan lokal) atau Linux Ubuntu/Debian (server hosting produksi). |
| **Sisi Server (Backend)** | Bahasa Pemrograman & Runtime | Python versi **3.12.5** (`backend/runtime.txt`). |
| | Framework Web Utama | **Flask** versi `3.1.3` (`Flask>=3.0.0`) dengan **Flask-Cors** `6.0.5` (`Flask-Cors>=4.0.0`) dan **Werkzeug** `3.1.8` (`Werkzeug>=3.0.0`). |
| | Framework Web Modul Tambahan | **FastAPI** versi `0.165.0` dengan server ASGI **Uvicorn** `0.54.0`. |
| | Server WSGI Produksi | **Gunicorn** (`gunicorn>=21.2.0`) via entrypoint `backend/wsgi.py` & `backend/Procfile`. |
| | Library Database / ORM / Driver | **Flask-SQLAlchemy** `3.1.1` (`>=3.1.1`), **SQLAlchemy** `2.0.52`, dan **PyMySQL** `1.2.0` (`>=1.1.0`) + **cryptography** (`>=41.0.0`). |
| | Library Pendukung Backend | **python-dotenv** `1.2.3` (`>=1.0.0`), **Pillow** `13.0.0` (`>=10.0.0`), **Pandas** `3.1.1`, **OpenPyXL** `3.1.5`, **PyMuPDF** `2.2`, **opencv-python-headless** `5.1.0.95`, **NumPy** `2.5.5`. |
| **Sisi Klien (Frontend)** | Runtime & Package Manager | **Node.js** versi `v22.20.0` dengan **npm** versi `10.9.3`. |
| | Framework UI & Routing | **React.js** (`react` & `react-dom` versi `^19.2.8`) dan **react-router-dom** versi `^7.18.2`. |
| | Build Tooling | **Create React App** (`react-scripts` `5.0.1`) untuk portal utama (`App.js`) dan **Vite** (`^8.4.0` + `@vitejs/plugin-react` `^6.3.0`) untuk modul lembar kerja (`App.jsx`). |
| | Browser | Google Chrome, Mozilla Firefox, Microsoft Edge, atau Safari (sesuai konfigurasi `browserslist` di `frontend/package.json`). |
| **Basis Data** | DBMS | **MySQL Server** (melalui XAMPP port `3306` untuk lokal dengan database `paperless_db`, atau MySQL Cloud/PostgreSQL via `DATABASE_URL`) dan **SQLite** (`ujian_seleksi.db` untuk modul FastAPI). |
| **Komunikasi Data** | Protokol & Format | **HTTP/HTTPS** dengan format pertukaran data **JSON**, otorisasi **Bearer JWT (`HS256`)**, serta ekspor biner **`.xlsx`**. |

### 2.5 Batasan Desain dan Implementasi
Beberapa kendala dan batasan desain teknis yang diimplementasikan di dalam kode sumber saat ini meliputi:

1. **Penyimpanan Gambar & File:** Gambar pelat tes buta warna (`TEST-BW`) disimpan sebagai berkas PNG lokal di `backend/static/ishihara/` dan disalin ke `frontend/public/static/ishihara/` dengan batas unggahan server `MAX_CONTENT_LENGTH` maksimal **16 MB** di `backend/config.py`. Apabila gambar dari server API gagal dimuat, `TestPage.jsx` menerapkan *fallback* otomatis ke `/static/ishihara/<filename>`.
2. **Manajemen Sesi & Token:** Data autentikasi di sisi klien disimpan pada `sessionStorage` (`currentUser`, `adminLoggedIn`, `superAdminLoggedIn`, `currentParticipant`, `selectedTestId`, `testResult`), sehingga sesi otomatis terhapus saat tab ditutup. Token JWT `HS256` pada `backend/security.py` memiliki masa berlaku **24 jam** (`expires_in = 86400`), dan decorator `@token_required` mendukung *fallback* header `X-Admin-Id` untuk kompatibilitas pengembangan.
3. **Validasi Input & Integritas Data:**
   - Registrasi pelamar memvalidasi format NIK wajib **16 digit numerik** (`^\d{16}$`) serta keunikan NIK pada tabel `participants`.
   - Pembuatan akun admin memvalidasi keunikan `email` pada tabel `admins`, dan halaman ubah sandi `SuperAdminProfile.jsx` memberlakukan panjang kata sandi minimal **8 karakter**.
   - Kueri `GET /api/audit-logs` dibatasi maksimal **100 baris terbaru** demi menjaga kecepatan respons.
4. **Kestabilan Koneksi Basis Data:** SQLAlchemy dikonfigurasi dengan `pool_recycle: 280` dan `pool_pre_ping: True` pada `backend/config.py` untuk mengantisipasi pemutusan koneksi idle oleh MySQL.

### 2.6 Dokumentasi Pengguna
Jenis dokumentasi dan panduan teknis yang disertakan di dalam proyek ini meliputi:
1. **Dokumen Spesifikasi Kebutuhan Perangkat Lunak (`DOKUMEN_SRS.md`):** Berkas dokumentasi resmi standar SRS IEEE yang merinci tujuan, deskripsi sistem, kebutuhan fungsional (`RF`), dan kebutuhan non-fungsional (`NFR`).
2. **Panduan Proyek Front-End (`frontend/README.md`):** Dokumentasi standar perintah instalasi, pengembangan (`npm start`, `npm run dev`), pengujian, dan proses kompilasi produksi (`npm run build`, `npm run build:vite`).
3. **Template Konfigurasi Lingkungan (`.env.example`):** Dokumentasi variabel konfigurasi lingkungan produksi dan lokal pada `backend/.env.example` dan `frontend/.env.example`.
4. **Dokumentasi API Interaktif & Health Check:** Endpoint pemeriksaan status server Flask (`GET /api/health`) serta antarmuka dokumentasi OpenAPI / Swagger UI otomatis pada modul FastAPI (`http://localhost:8000/docs`).

---

## 3. Functional Requirement

Seluruh kebutuhan fungsional berikut diekstrak secara langsung dari rute halaman React (`frontend/src/App.js`, `frontend/src/App.jsx`) dan endpoint Back-End (`backend/routes/*.py`, `backend/main.py`):

| Req.ID | Deskripsi |
| :--- | :--- |
| **RF-01** | **Super Admin dan Admin dapat mengelola akun Admin (`AdminManagement.jsx`, `/api/admins`)** |
| RF-01.1 | Pengelola dapat melihat tabel daftar seluruh akun Admin dan Super Admin beserta fitur pencarian nama/email serta filter status (`Semua Status`, `Aktif`, `Nonaktif`) dan filter role melalui `GET /api/admins`. |
| RF-01.2 | Pengelola dapat menambahkan akun Admin atau Super Admin baru dengan mengisi nama, email, password, role, status, dan nomor telepon dengan validasi keunikan email serta enkripsi hash password melalui `POST /api/admins`. |
| RF-01.3 | Pengelola dapat memperbarui data profil, role, status, atau kata sandi akun admin yang sudah terdaftar melalui `PUT /api/admins/<id>`. |
| RF-01.4 | Pengelola dapat mengaktifkan atau menonaktifkan akun admin secara langsung (`PATCH /api/admins/<id>/status`) serta menghapus akun admin secara permanen melalui konfirmasi sistem (`DELETE /api/admins/<id>`). |

| Req.ID | Deskripsi |
| :--- | :--- |
| **RF-02** | **Super Admin dan Admin dapat mengelola data Peserta / Pelamar (`ParticipantManagement.jsx`, `AdminParticipantManagement.jsx`, `/api/participants`)** |
| RF-02.1 | Pengelola dapat melihat daftar seluruh kandidat pelamar dengan fitur pencarian (`name`, `nik`, `position`, `email`) dan filter status (`Belum Mulai`, `Sedang Proses`, `Selesai`) melalui `GET /api/participants`. |
| RF-02.2 | Pengelola dapat mendaftarkan kandidat baru secara manual dengan validasi keunikan NIK, penempatan default `Departemen Cutting`, dan penugasan otomatis ke paket tes aktif melalui `POST /api/participants`. |
| RF-02.3 | Pengelola dapat melihat detail profil dan hasil tes kandidat (`GET /api/participants/<id>`) serta memperbarui data identitas dan status kandidat melalui `PUT /api/participants/<id>`. |
| RF-02.4 | Pengelola dapat menghapus data kandidat secara permanen beserta seluruh riwayat jawaban (`participant_answers`) dan hasil tes (`test_results`) secara *cascade* melalui `DELETE /api/participants/<id>`. |

| Req.ID | Deskripsi |
| :--- | :--- |
| **RF-03** | **Super Admin dan Admin dapat mengelola Bank Soal (`QuestionBank.jsx`, `AdminQuestionBank.jsx`, `AdminQuestionForm.jsx`, `/api/questions`)** |
| RF-03.1 | Pengelola dapat meninjau tabel bank soal beserta kunci jawaban dengan filter pencarian kode/teks soal, kategori, status, dan `test_id` melalui `GET /api/questions` dan `GET /api/questions/<id>`. |
| RF-03.2 | Pengelola dapat menambahkan soal baru dengan mengisi pertanyaan, kategori, tingkat kesulitan (`level`), opsi A–D (dan opsional opsi E), kunci jawaban (`correctAnswer`), pembahasan (`explanation`), `testId`, serta `imageUrl` dengan kode soal otomatis (`#1001+`) melalui `POST /api/questions`. |
| RF-03.3 | Pengelola dapat menyunting teks soal, pilihan jawaban, kunci jawaban, kategori, status, maupun gambar pada soal yang sudah ada melalui `PUT /api/questions/<id>`. |
| RF-03.4 | Pengelola dapat menghapus butir soal yang duplikat atau tidak relevan secara permanen dari bank soal melalui `DELETE /api/questions/<id>`. |

| Req.ID | Deskripsi |
| :--- | :--- |
| **RF-04** | **Super Admin dan Admin dapat mengelola Paket Tes (`TestManagement.jsx`, `/api/tests`)** |
| RF-04.1 | Pengelola dapat melihat daftar seluruh paket tes (`TEST-PEN`, `TEST-PSI`, `TEST-BW`, `TS-2026-XXX`) beserta fitur pencarian ID/nama tes dan filter status (`Aktif`, `Draft`, `Arsip`) melalui `GET /api/tests`. |
| RF-04.2 | Pengelola dapat membuat paket tes baru dengan ID otomatis berformat `TS-2026-XXX`, jumlah soal (`questionCount`), durasi menit (`duration`), status, serta pengaturan pengacakan soal (`randomQuestion`) dan pengacakan opsi (`randomOption`) melalui `POST /api/tests`. |
| RF-04.3 | Pengelola dapat memperbarui konfigurasi paket tes yang sudah tersimpan melalui `PUT /api/tests/<test_id>`. |
| RF-04.4 | Pengelola dapat menghapus paket tes dari basis data melalui `DELETE /api/tests/<test_id>`. |

| Req.ID | Deskripsi |
| :--- | :--- |
| **RF-05** | **Super Admin dapat mengelola Kategori Nilai (`CategoryManagement.jsx`, `/api/categories`)** |
| RF-05.1 | Super Admin dapat melihat daftar seluruh kategori penilaian (`A+`, `B`, `C`, `D`) yang diurutkan berdasarkan batas nilai minimum menurun melalui `GET /api/categories`. |
| RF-05.2 | Super Admin dapat menambahkan aturan kategori nilai baru dengan mengisi nama kategori, kode predikat, skor minimum (`minScore`), skor maksimum (`maxScore`), dan status kelulusan (`Lulus`, `Lulus Bersyarat`, `Gagal`) melalui `POST /api/categories`. |
| RF-05.3 | Super Admin dapat memperbarui rentang nilai, kode, atau status kelulusan kategori nilai melalui `PUT /api/categories/<id>`. |
| RF-05.4 | Super Admin dapat menghapus kategori nilai yang tidak lagi berlaku melalui `DELETE /api/categories/<id>`. |

| Req.ID | Deskripsi |
| :--- | :--- |
| **RF-06** | **Super Admin dan Admin dapat memantau Hasil Tes, Dasbor Statistik, Audit Log, dan Pengaturan Sistem (`ResultManagement.jsx`, `SuperAdminDashboard.jsx`, `AdminDashboard.jsx`, `AuditLog.jsx`, `SystemSettings.jsx`, `SuperAdminProfile.jsx`)** |
| RF-06.1 | Admin dan Super Admin dapat melihat ringkasan statistik sistem (jumlah admin, peserta, bank soal, tes aktif, tes selesai, dan dalam proses), tren kelulusan 6 bulan terakhir, serta daftar aktivitas terbaru pada dasbor melalui `GET /api/dashboard/superadmin` dan `GET /api/dashboard/admin`. |
| RF-06.2 | Admin dan Super Admin dapat melihat rekap hasil ujian seluruh peserta dengan filter pencarian nama/NIK, status, dan kategori (`GET /api/results`) serta meninjau detail hasil beserta rincian jawaban per butir soal dan profil dimensi Big Five melalui `GET /api/results/<id>` dan `GET /api/answers/participant/<id>`. |
| RF-06.3 | Super Admin dapat memantau maksimal 100 catatan jejak aktivitas sistem terbaru (`audit_logs`) beserta filter kata kunci (`user_name`, `action`, `ip_address`), modul, dan tipe log melalui `GET /api/audit-logs`. |
| RF-06.4 | Super Admin dapat memperbarui pengaturan sistem global (`companyName`, `logoUrl`, `twoFactor`, `passwordPolicy`, `timezone`, `dateFormat`) melalui `GET/PUT /api/settings`, serta mengelola profil dan mengubah kata sandi akun melalui `GET/PUT /api/auth/profile`. |

| Req.ID | Deskripsi |
| :--- | :--- |
| **RF-07** | **Pengguna (Pelamar, Admin, dan Super Admin) dapat melakukan Autentikasi dan Registrasi (`ParticipantLogin.jsx`, `ParticipantForm.jsx`, `AdminLogin.jsx`, `SuperAdminLogin.jsx`)** |
| RF-07.1 | Pelamar baru dapat melakukan registrasi melalui formulir pendaftaran dengan mengisi Nama Lengkap sesuai KTP, NIK 16 digit, Alamat Email, No. WhatsApp/HP, Pendidikan Terakhir, dan Modul Tes Pilihan (dengan `position` otomatis `'Departemen Cutting'`) melalui `POST /api/participants/register`. |
| RF-07.2 | Pelamar terdaftar dapat masuk ke Portal Pelamar menggunakan NIK 16 digit (serta verifikasi opsional email atau PIN/password) melalui `POST /api/participants/login`. |
| RF-07.3 | Admin dan Super Admin dapat masuk ke portal manajemen masing-masing menggunakan alamat email dan kata sandi dengan validasi role (`'Admin'` / `'Super Admin'`), status akun `'Aktif'`, dan penerbitan JWT HS256 melalui `POST /api/auth/login`. |

| Req.ID | Deskripsi |
| :--- | :--- |
| **RF-08** | **Pelamar dapat mengakses Dasbor, Pusat Ujian, Profil, dan Instruksi Tes (`ParticipantDashboard.jsx`, `ParticipantTestCenter.jsx`, `ParticipantProfile.jsx`, `InstructionPage.jsx`)** |
| RF-08.1 | Pelamar dapat melihat ringkasan progres seleksi pribadi dan daftar paket tes aktif beserta status pengerjaan masing-masing (`Tersedia`, `Sedang Proses`, `Selesai`) pada halaman Dasbor dan Pusat Ujian melalui `GET /api/participants/<id>/summary`. |
| RF-08.2 | Pelamar dapat melihat dan memperbarui data identitas diri (nama, alamat email, nomor telepon, pendidikan terakhir) pada halaman Profil Saya melalui `GET/PUT /api/participants/<id>`. |
| RF-08.3 | Pelamar dapat membaca halaman instruksi pelaksanaan, informasi modul tes, jumlah soal, serta batas durasi pengerjaan sebelum memulai ujian melalui `GET /api/tests/<test_id>` dan `GET /api/tests/active`. |

| Req.ID | Deskripsi |
| :--- | :--- |
| **RF-09** | **Pelamar dapat mengerjakan Ujian Online dan melihat Laporan Hasil Evaluasi (`TestPage.jsx`, `ResultPage.jsx`, `ParticipantResult.jsx`)** |
| RF-09.1 | Pelamar dapat mengerjakan soal pilihan ganda teks maupun soal bergambar (pelat titik warna Ishihara pada `TEST-BW`) dengan pengacakan soal (jika aktif), navigasi nomor soal, dan penghitung waktu mundur otomatis yang mengumpulkan jawaban secara otomatis saat waktu habis melalui `GET /api/tests/<test_id>/questions`. |
| RF-09.2 | Sistem melakukan penilaian otomatis saat pelamar mengumpulkan jawaban (`POST /api/results/submit`): menghitung skor `(jumlah_benar / total_soal) * 100` dan status kelulusan terhadap `passing_score` + `score_categories` untuk `TEST-PEN`/`TEST-BW`, serta mengonversi pilihan skala Likert (`A=1` s/d `E=5`) ke skor dan interpretasi 5 dimensi *Big Five* untuk `TEST-PSI`, lalu menyimpannya ke `participant_answers` dan `test_results`. |
| RF-09.3 | Pelamar dapat langsung melihat halaman hasil tes setelah submit, mencakup skor akhir, status kelulusan atau grafik profil 5 dimensi kepribadian psikotes, serta mencetak laporan hasil ujian (`/participant/result`, `/participant/results`). |

| Req.ID | Deskripsi |
| :--- | :--- |
| **RF-10** | **Pelamar dan Admin HRD dapat menggunakan Modul Lembar Kerja CamScanner / Stella (`TesDasar.jsx`, `TesPenalaran.jsx`, `AdminDashboard.jsx`, `backend/main.py`)** |
| RF-10.1 | Pelamar dapat mengisi tabel identitas kertas ujian (`tanggal`, `nama`, `pabrik`) dan mengerjakan Lembar 1 Tes Dasar bilingual Indonesia–Mandarin (hitungan dasar, terjemahan Mandarin–Inggris, dan 5 soal cerita) dengan penilaian otomatis skala 100 melalui `POST /api/submit-tes1`. |
| RF-10.2 | Pelamar dapat mengerjakan Lembar 2 berupa 36 soal gambar matriks pola (`/assets/penalaran/soal_1.png` s/d `soal_36.png`) dengan *countdown timer* 30 menit, fitur batal pilih jawaban (kosong), serta penilaian berbobot (`+2.5` untuk no. 1–32, `+5.0` untuk no. 33–36, `-2.5` jika salah, `0` jika kosong, kelulusan minimal `80`) melalui `POST /api/submit-tes2`. |
| RF-10.3 | Admin HRD dapat masuk ke panel HRD menggunakan kata sandi `hrd2026`, memantau statistik dan tabel rekapitulasi peserta dengan fitur pencarian (`GET /api/peserta`), serta mengunduh laporan ke format Microsoft Excel `Rekap_Seleksi_Karyawan.xlsx` melalui `GET /api/export-excel`. |

---

## 4. Non Functional Requirements

Kebutuhan non-fungsional sistem yang disusun berdasarkan mekanisme dan konfigurasi nyata di dalam kode sumber disajikan pada tabel berikut:

| Req.ID | Atribut Software | Deskripsi |
| :--- | :--- | :--- |
| **NFR-01** | Kinerja (*Performance*) | Sistem harus mampu memproses permintaan data peserta, paket tes, soal ujian, dan hasil evaluasi melalui REST API Flask dan FastAPI dengan waktu respons rata-rata di bawah 2 detik pada koneksi jaringan yang stabil, serta membatasi kueri audit log maksimal 100 baris terbaru (`limit(100)`) di `backend/routes/audit_logs.py`. |
| **NFR-02** | Kinerja (*Performance*) | Halaman manajemen data Admin dan Super Admin harus memuat daftar peserta, bank soal, dan hasil tes secara asinkron tanpa menyebabkan pembekuan (*freeze*) pada antarmuka React, didukung *connection pooling* SQLAlchemy (`pool_recycle: 280`, `pool_pre_ping: True`) pada `backend/config.py`. |
| **NFR-03** | Kinerja (*Performance*) | Pemuatan aset citra ujian (pelat Ishihara `/static/ishihara/` dan 36 gambar matriks pola `/assets/penalaran/` dengan atribut `loading="lazy"` pada `TesPenalaran.jsx`) harus berjalan mulus tanpa menghambat jalannya *countdown timer* ujian kandidat. |
| **NFR-04** | Keamanan (*Security*) | Seluruh kata sandi admin (`admins`) serta kata sandi/PIN opsional pelamar (`participants`) wajib disimpan di basis data dalam bentuk terenkripsi satu arah (*hashed*) menggunakan `werkzeug.security.generate_password_hash` dan diverifikasi dengan `check_password_hash`, bukan dalam bentuk teks biasa (*plain text*). |
| **NFR-05** | Keamanan (*Security*) | Autentikasi menerbitkan token JWT berstandar RFC 7519 `HS256` dengan masa berlaku 24 jam (`86400` detik) melalui `backend/security.py`, rute antarmuka memeriksa status login di `sessionStorage`, dan endpoint soal ujian pelamar wajib menyembunyikan `correct_answer` serta `explanation` menggunakan `Question.to_dict(include_answer=False)`. |
| **NFR-06** | Keamanan (*Security*) | Komunikasi data antara Front-End React dan Back-End Flask/FastAPI harus menggunakan protokol HTTP/HTTPS dengan pembatasan domain asal melalui `CORS_ORIGINS`, serta merekam aktivitas login dan perubahan data beserta `ip_address` pemanggil ke tabel `audit_logs`. |
| **NFR-07** | Kebergunaan (*Usability*) | Antarmuka aplikasi harus dirancang dengan kontras warna, tipografi yang jelas, kartu ringkasan progres, serta indikator *countdown timer* (termasuk peringatan visual saat waktu tersisa di bawah 5 menit) agar mudah digunakan oleh pelamar Departemen Cutting maupun staf HRD. |
| **NFR-08** | Kebergunaan (*Usability*) | Setiap aksi kritikal seperti penghapusan data permanen (admin, peserta, soal, tes, kategori), pengumpulan akhir ujian pada `TesPenalaran.jsx`, serta tindakan keluar sesi (*logout*) wajib menyertakan dialog konfirmasi eksplisit untuk mencegah kesalahan operasional. |
| **NFR-09** | Kompatibilitas (*Compatibility*) | Aplikasi web harus dapat diakses dan berfungsi penuh pada peramban web modern utama (Google Chrome, Mozilla Firefox, Microsoft Edge, dan Safari versi terbaru sesuai konfigurasi `browserslist` pada `frontend/package.json`). |
| **NFR-10** | Kompatibilitas (*Compatibility*) | Tampilan antarmuka harus bersifat responsif pada berbagai ukuran layar (desktop maupun perangkat seluler), mendukung tata letak cetak (`@media print`) untuk bukti hasil ujian, serta kompatibel dengan basis data MySQL/MariaDB, PostgreSQL, dan SQLite via konfigurasi `DATABASE_URL`. |
| **NFR-11** | Keandalan (*Reliability*) | Sistem harus dilengkapi mekanisme penanganan kesalahan (*error handling*) terpusat pada `frontend/src/services/api.js` untuk menampilkan pesan kesalahan informatif jika server gagal merespons, mekanisme *auto-submit* saat waktu tes habis, serta *fallback* otomatis pada `TestPage.jsx` jika gambar pelat Ishihara dari server API gagal dimuat. |
| **NFR-12** | Ketersediaan (*Availability*) | Sistem dirancang untuk dapat beroperasi secara terus-menerus 24/7 pada lingkungan produksi (menggunakan `gunicorn` WSGI di `backend/wsgi.py` dan aturan SPA rewrite `vercel.json` / `_redirects` di `frontend/`) agar kandidat maupun tim HRD dapat mengakses portal seleksi kapan saja. |


---

## 5. Perancangan Perilaku Sistem

### 5.1 Use Case Diagram & Spesifikasi Use Case

#### 5.1.1 Use Case Diagram
Diagram Use Case berikut menggambarkan seluruh interaksi aktor (`Super Admin`, `Admin`, `Participant / Pelamar`, dan `Admin HRD CamScanner`) terhadap fitur-fitur utama pada sistem:

```mermaid
flowchart LR
    SA["Actor: Super Admin"]
    A["Actor: Admin"]
    P["Actor: Participant (Pelamar)"]
    HRD["Actor: Admin HRD (FastAPI)"]

    subgraph System["Sistem Paperless Seleksi Pelamar (Departemen Cutting)"]
        UC01(["UC-01: Mengelola Akun Admin"])
        UC02(["UC-02: Mengelola Data Peserta"])
        UC03(["UC-03: Mengelola Bank Soal"])
        UC04(["UC-04: Mengelola Paket Tes"])
        UC05(["UC-05: Mengelola Kategori Nilai"])
        UC06(["UC-06: Memantau Dasbor, Hasil, Audit & Settings"])
        UC07(["UC-07: Autentikasi & Registrasi"])
        UC08(["UC-08: Dasbor, Pusat Ujian, Profil & Instruksi"])
        UC09(["UC-09: Mengerjakan Ujian & Lihat Hasil"])
        UC10(["UC-10: Lembar Kerja CamScanner & Export Excel"])
    end

    SA --> UC01
    SA --> UC02
    SA --> UC03
    SA --> UC04
    SA --> UC05
    SA --> UC06
    SA --> UC07

    A --> UC01
    A --> UC02
    A --> UC03
    A --> UC04
    A --> UC06
    A --> UC07

    P --> UC07
    P --> UC08
    P --> UC09
    P --> UC10

    HRD --> UC10
```

#### 5.1.2 Tabel Spesifikasi Use Case

##### UC-01: Mengelola Akun Admin
| Atribut | Keterangan |
| :--- | :--- |
| **Use Case ID** | `UC-01` |
| **No Requirement (RF)** | `RF-01` (`RF-01.1`, `RF-01.2`, `RF-01.3`, `RF-01.4`) |
| **Use Case Name** | Mengelola Akun Admin |
| **Description** | Super Admin dan Admin dapat melihat daftar akun pengelola, menambah akun Admin/Super Admin baru, memperbarui data/role, mengubah status aktif/nonaktif, dan menghapus akun admin. |
| **Primary Actor** | Super Admin, Admin |
| **Stakeholder and Interest** | 1. Super Admin: Mengatur hak akses dan keamanan pengelola sistem.<br>2. Admin: Mengakses daftar pengelola operasional HRD. |
| **Precondition** | 1. Pengguna telah login ke portal `/superadmin/login` atau `/admin/login`.<br>2. Pengguna membuka menu "Kelola Admin" (`/superadmin/admin` atau `/admin/management`). |
| **Basic Path** | 1. Sistem mengambil daftar admin dari server (`GET /api/admins`).<br>2. Pengguna menekan tombol tambah admin dan mengisi form (`name`, `email`, `password`, `role`, `status`, `phone`).<br>3. Sistem mengirim data ke server (`POST /api/admins`).<br>4. Server memvalidasi keunikan email, melakukan hash password dengan `set_password()`, menyimpan ke tabel `admins`, dan mencatat `audit_logs`.<br>5. Sistem menampilkan pesan `"Admin berhasil ditambahkan."` dan memperbarui tabel daftar admin. |
| **Alternate Path** | **A. Ubah Status Aktif/Nonaktif:** Pengguna klik toggle status -> sistem mengirim `PATCH /api/admins/<id>/status` -> status berubah `Aktif`/`Nonaktif`.<br>**B. Hapus Admin:** Pengguna klik hapus -> konfirmasi -> sistem mengirim `DELETE /api/admins/<id>` -> record dihapus dan dicatat di `audit_logs`. |
| **Postcondition** | Data akun admin baru tersimpan, diperbarui, atau terhapus permanen pada tabel `admins` serta tercatat di `audit_logs`. |
| **Exception Path** | 1. **Input Wajib Kosong:** `name`, `email`, atau `password` kosong -> Server mengembalikan `400` dengan pesan `"Nama, email, dan password wajib diisi."`.<br>2. **Email Duplikat:** Email sudah ada di tabel `admins` -> Server mengembalikan `400` dengan pesan `"Email sudah terdaftar."`.<br>3. **Admin Tidak Ditemukan:** ID tidak ada saat update/delete -> Server mengembalikan `404` dengan pesan `"Admin tidak ditemukan."`. |
| **Reference** | `frontend/src/pages/superadmin/AdminManagement.jsx`, `frontend/src/pages/admin/AdminManagement.jsx`, `backend/routes/admins.py` |

##### UC-02: Mengelola Data Peserta (Pelamar)
| Atribut | Keterangan |
| :--- | :--- |
| **Use Case ID** | `UC-02` |
| **No Requirement (RF)** | `RF-02` (`RF-02.1`, `RF-02.2`, `RF-02.3`, `RF-02.4`) |
| **Use Case Name** | Mengelola Data Peserta |
| **Description** | Admin dan Super Admin dapat memantau daftar pelamar, menambahkan peserta secara manual, menyunting biodata/status, dan menghapus data peserta beserta riwayat tesnya. |
| **Primary Actor** | Super Admin, Admin |
| **Stakeholder and Interest** | 1. Admin/Super Admin: Memastikan data kandidat valid dan terhubung ke paket tes aktif.<br>2. Participant: Data pribadinya dikelola dengan akurat. |
| **Precondition** | 1. Admin/Super Admin telah login.<br>2. Pengguna mengakses menu "Kelola Peserta" (`/superadmin/participant` atau `/admin/participant`). |
| **Basic Path** | 1. Sistem memuat daftar pelamar (`GET /api/participants`) dengan dukungan parameter `search` dan `status`.<br>2. Admin menekan tambah peserta dan mengisi `name`, `nik`, `email`, `phone`, `position` (default `Departemen Cutting`), `education`, `status`.<br>3. Sistem mengirim request `POST /api/participants`.<br>4. Server memeriksa keunikan `nik`, menugaskan `test_id` ke tes berstatus `'Aktif'`, menyimpan ke `participants`, dan mencatat ke `audit_logs`.<br>5. Sistem mengembalikan status `201` dengan pesan `"Peserta berhasil didaftarkan."`. |
| **Alternate Path** | **A. Update Peserta:** Admin menyunting data kandidat -> `PUT /api/participants/<id>` -> data terupdate.<br>**B. Hapus Peserta:** Admin klik hapus -> konfirmasi -> `DELETE /api/participants/<id>` -> record peserta, `participant_answers`, dan `test_results` terhapus *cascade*. |
| **Postcondition** | Data kandidat tersimpan, diperbarui, atau terhapus dari tabel `participants`. |
| **Exception Path** | 1. **Kolom Wajib Kosong:** `name`, `nik`, atau `email` kosong -> Server mengembalikan `400` `"Nama, NIK, dan Email wajib diisi."`.<br>2. **NIK Sudah Terdaftar:** NIK duplikat -> Server mengembalikan `400` `"Peserta dengan NIK <nik> sudah terdaftar."`.<br>3. **Peserta Tidak Ditemukan:** ID tidak valid -> Server mengembalikan `404` `"Peserta tidak ditemukan."`. |
| **Reference** | `frontend/src/pages/superadmin/ParticipantManagement.jsx`, `frontend/src/pages/admin/AdminParticipantManagement.jsx`, `backend/routes/participants.py` |

##### UC-03: Mengelola Bank Soal
| Atribut | Keterangan |
| :--- | :--- |
| **Use Case ID** | `UC-03` |
| **No Requirement (RF)** | `RF-03` (`RF-03.1`, `RF-03.2`, `RF-03.3`, `RF-03.4`) |
| **Use Case Name** | Mengelola Bank Soal |
| **Description** | Admin dan Super Admin dapat meninjau daftar soal beserta kunci jawaban, menambah soal baru (teks maupun gambar), menyunting soal, dan menghapus soal. |
| **Primary Actor** | Super Admin, Admin |
| **Stakeholder and Interest** | 1. Admin/Super Admin: Menyediakan butir soal seleksi yang valid dan akurat.<br>2. Participant: Mengerjakan soal seleksi yang bebas dari kesalahan kunci jawaban. |
| **Precondition** | 1. Admin/Super Admin telah login.<br>2. Pengguna mengakses menu "Bank Soal" (`/superadmin/questions`, `/admin/questions`, `/admin/questions/form`). |
| **Basic Path** | 1. Sistem mengambil daftar soal (`GET /api/questions`) dengan `include_answer=True`.<br>2. Admin mengisi form soal (`question`, `category`, `level`, `status`, `optionA`–`optionE`, `correctAnswer`, `explanation`, `testId`, `imageUrl`).<br>3. Sistem mengirim data ke `POST /api/questions`.<br>4. Server membentuk `question_code` otomatis (`#1001+`), menyimpan ke tabel `questions`, dan menulis log ke `audit_logs`.<br>5. Sistem mengembalikan `201` dengan pesan `"Soal berhasil disimpan ke bank soal."`. |
| **Alternate Path** | **A. Edit Soal:** Admin mengubah atribut soal -> `PUT /api/questions/<id>` -> server menyimpan perubahan.<br>**B. Hapus Soal:** Admin klik hapus -> `DELETE /api/questions/<id>` -> soal dihapus permanen. |
| **Postcondition** | Butir soal baru tersimpan, diperbarui, atau terhapus dari tabel `questions`. |
| **Exception Path** | 1. **Pertanyaan atau Opsi A–D Kosong:** Server mengembalikan `400` `"Pertanyaan dan pilihan A-D wajib diisi."`.<br>2. **Soal Tidak Ditemukan:** ID tidak ada -> Server mengembalikan `404` `"Soal tidak ditemukan."`. |
| **Reference** | `QuestionBank.jsx`, `AdminQuestionBank.jsx`, `AdminQuestionForm.jsx`, `backend/routes/questions.py` |

##### UC-04: Mengelola Paket Tes
| Atribut | Keterangan |
| :--- | :--- |
| **Use Case ID** | `UC-04` |
| **No Requirement (RF)** | `RF-04` (`RF-04.1`, `RF-04.2`, `RF-04.3`, `RF-04.4`) |
| **Use Case Name** | Mengelola Paket Tes |
| **Description** | Admin dan Super Admin dapat membuat paket tes baru, mengatur durasi, jumlah soal, status aktif/draft, serta opsi pengacakan soal dan jawaban. |
| **Primary Actor** | Super Admin, Admin |
| **Stakeholder and Interest** | 1. Admin/Super Admin: Mengatur jadwal/paket asesmen yang aktif bagi kandidat.<br>2. Participant: Mendapatkan paket soal sesuai durasi dan konfigurasi yang ditentukan. |
| **Precondition** | Pengguna telah login sebagai Admin/Super Admin dan membuka menu "Pengelolaan Tes" (`/superadmin/tests` atau `/admin/tests`). |
| **Basic Path** | 1. Sistem memuat daftar tes (`GET /api/tests`).<br>2. Pengguna mengisi form paket tes (`name`, `questionCount`, `duration`, `status`, `randomQuestion`, `randomOption`).<br>3. Sistem mengirim `POST /api/tests`.<br>4. Server membuat ID otomatis `TS-2026-XXX`, menyimpan ke tabel `tests`, dan mencatat `audit_logs`.<br>5. Sistem mengembalikan `201` `"Tes berhasil dibuat."`. |
| **Alternate Path** | **A. Edit Tes:** Mengubah durasi, status, atau pengacakan via `PUT /api/tests/<test_id>`.<br>**B. Hapus Tes:** Menghapus paket tes via `DELETE /api/tests/<test_id>`. |
| **Postcondition** | Paket tes tersedia di database `tests` untuk dipilih dan dikerjakan pelamar. |
| **Exception Path** | 1. **Nama Tes Kosong:** Server mengembalikan `400` `"Nama tes wajib diisi."`.<br>2. **Tes Tidak Ditemukan:** Server mengembalikan `404` `"Tes tidak ditemukan."`. |
| **Reference** | `superadmin/TestManagement.jsx`, `admin/TestManagement.jsx`, `backend/routes/test_settings.py` |

##### UC-05: Mengelola Kategori Nilai
| Atribut | Keterangan |
| :--- | :--- |
| **Use Case ID** | `UC-05` |
| **No Requirement (RF)** | `RF-05` (`RF-05.1`, `RF-05.2`, `RF-05.3`, `RF-05.4`) |
| **Use Case Name** | Mengelola Kategori Nilai |
| **Description** | Super Admin dapat mengatur rentang skor (`minScore`–`maxScore`), kode predikat (`A+`, `B`, `C`, `D`), dan status kelulusan pada tabel `score_categories`. |
| **Primary Actor** | Super Admin |
| **Stakeholder and Interest** | 1. Super Admin: Menetapkan standar predikat penilaian perusahaan.<br>2. Sistem Penilaian: Menggunakan rentang ini saat menilai `TEST-PEN` dan `TEST-BW`. |
| **Precondition** | Super Admin telah login dan membuka menu `/superadmin/categories`. |
| **Basic Path** | 1. Sistem mengambil daftar kategori diurutkan `min_score` menurun (`GET /api/categories`).<br>2. Super Admin mengisi form (`name`, `code`, `minScore`, `maxScore`, `status`).<br>3. Sistem mengirim `POST /api/categories`.<br>4. Server menyimpan ke `score_categories` dan mencatat `audit_logs`.<br>5. Sistem mengembalikan `201` `"Kategori nilai berhasil ditambahkan."`. |
| **Alternate Path** | **A. Update Kategori:** `PUT /api/categories/<cat_id>`.<br>**B. Hapus Kategori:** `DELETE /api/categories/<cat_id>`. |
| **Postcondition** | Aturan kategori nilai tersimpan/diperbarui dan langsung aktif untuk penilaian tes berikutnya. |
| **Exception Path** | 1. **Kolom Tidak Lengkap:** Server mengembalikan `400` `"Semua kolom kategori wajib diisi."`.<br>2. **Kategori Tidak Ditemukan:** Server mengembalikan `404` `"Kategori tidak ditemukan."`. |
| **Reference** | `frontend/src/pages/superadmin/CategoryManagement.jsx`, `backend/routes/categories.py` |

##### UC-06: Memantau Dasbor, Hasil Tes, Audit Log, dan Pengaturan Sistem
| Atribut | Keterangan |
| :--- | :--- |
| **Use Case ID** | `UC-06` |
| **No Requirement (RF)** | `RF-06` (`RF-06.1`, `RF-06.2`, `RF-06.3`, `RF-06.4`) |
| **Use Case Name** | Memantau Dasbor, Hasil Tes, Audit Log, dan Pengaturan Sistem |
| **Description** | Super Admin dan Admin memantau statistik platform dan hasil tes peserta; Super Admin juga dapat meninjau `audit_logs`, mengelola `system_settings`, dan memperbarui profil/sandi. |
| **Primary Actor** | Super Admin, Admin |
| **Stakeholder and Interest** | Manajemen HRD & Super Admin: Memantau performa rekrutmen, integritas aktivitas pengguna, dan kebijakan keamanan. |
| **Precondition** | Pengguna telah login ke portal `/superadmin` atau `/admin`. |
| **Basic Path** | 1. Sistem memuat statistik dasbor (`GET /api/dashboard/superadmin` atau `GET /api/dashboard/admin`).<br>2. Pengguna membuka Hasil Tes (`GET /api/results`) dan mengklik detail hasil (`GET /api/results/<result_id>`) untuk melihat skor serta jawaban tiap soal.<br>3. Super Admin membuka Audit Log (`GET /api/audit-logs`) untuk memantau 100 aktivitas terakhir.<br>4. Super Admin membuka Pengaturan Sistem (`GET /api/settings`) dan memperbarui konfigurasi (`PUT /api/settings`). |
| **Alternate Path** | **A. Ubah Profil & Sandi Super Admin:** Membuka `/superadmin/profile` -> `PUT /api/auth/profile` -> jika password diganti (min 8 karakter), sistem logout otomatis. |
| **Postcondition** | Pengelola memperoleh informasi analitik terbaru, dan perubahan pengaturan tersimpan di `system_settings` serta `audit_logs`. |
| **Exception Path** | 1. **Hasil Tes Tidak Ditemukan:** `GET /api/results/<id>` mengembalikan `404` `"Hasil tes tidak ditemukan."`.<br>2. **Password Baru Kurang dari 8 Karakter:** Validasi UI di `SuperAdminProfile.jsx` menolak dan menampilkan alert `"Kata sandi baru minimal 8 karakter."`. |
| **Reference** | `SuperAdminDashboard.jsx`, `AdminDashboard.jsx`, `ResultManagement.jsx`, `AuditLog.jsx`, `SystemSettings.jsx`, `SuperAdminProfile.jsx`, `backend/routes/dashboard.py`, `results.py`, `audit_logs.py`, `settings.py`, `auth.py` |

##### UC-07: Autentikasi dan Registrasi Pengguna
| Atribut | Keterangan |
| :--- | :--- |
| **Use Case ID** | `UC-07` |
| **No Requirement (RF)** | `RF-07` (`RF-07.1`, `RF-07.2`, `RF-07.3`) |
| **Use Case Name** | Autentikasi dan Registrasi Pengguna |
| **Description** | Pelamar melakukan registrasi baru atau login berbasis NIK 16 digit; Admin dan Super Admin melakukan login berbasis email dan kata sandi. |
| **Primary Actor** | Participant (Pelamar), Admin, Super Admin |
| **Stakeholder and Interest** | Seluruh pengguna sistem membutuhkan akses portal yang sesuai dengan hak aksesnya. |
| **Precondition** | Pengguna berada pada halaman login (`/participant/login`, `/admin/login`, atau `/superadmin/login`). |
| **Basic Path** | 1. **Registrasi Pelamar:** Pelamar mengisi Nama, NIK (16 digit), Email, No. HP, Pendidikan, dan Modul Tes -> klik Daftar -> `POST /api/participants/register` (`position` otomatis `'Departemen Cutting'`).<br>2. Server menyimpan data ke `participants`, menerbitkan JWT (`role='Participant'`), dan mencatat `audit_logs`.<br>3. Front-End menyimpan sesi ke `sessionStorage` dan mengarahkan ke `/participant/dashboard`. |
| **Alternate Path** | **A. Login Pelamar (NIK):** Mengisi NIK (+ email opsional) -> `POST /api/participants/login` -> masuk ke `/participant/dashboard`.<br>**B. Login Admin / Super Admin:** Mengisi email & password -> `POST /api/auth/login` -> verifikasi hash & role -> masuk ke `/admin/dashboard` atau `/superadmin/dashboard`. |
| **Postcondition** | Pengguna terautentikasi dengan token JWT dan data sesi tersimpan di `sessionStorage`. |
| **Exception Path** | 1. **NIK Bukan 16 Digit:** Validasi FE di `ParticipantLogin.jsx` menampilkan `"NIK harus berupa 16 digit angka sesuai KTP."`.<br>2. **NIK Belum Terdaftar:** `POST /api/participants/login` mengembalikan `404` `"Peserta dengan NIK <nik> belum terdaftar."`.<br>3. **Email/Password Admin Salah:** `POST /api/auth/login` mencatat log gagal ke `audit_logs` dan mengembalikan `401` `"Email atau password salah."`.<br>4. **Role Tidak Sesuai / Nonaktif:** Mengembalikan `403`. |
| **Reference** | `ParticipantLogin.jsx`, `ParticipantForm.jsx`, `AdminLogin.jsx`, `SuperAdminLogin.jsx`, `backend/routes/participants.py`, `backend/routes/auth.py` |

##### UC-08: Mengakses Dasbor, Pusat Ujian, Profil, dan Instruksi Tes (Pelamar)
| Atribut | Keterangan |
| :--- | :--- |
| **Use Case ID** | `UC-08` |
| **No Requirement (RF)** | `RF-08` (`RF-08.1`, `RF-08.2`, `RF-08.3`) |
| **Use Case Name** | Mengakses Dasbor, Pusat Ujian, Profil, dan Instruksi Tes |
| **Description** | Pelamar memantau progres seleksi, memilih paket tes aktif, memperbarui profil pribadi, dan membaca instruksi sebelum memulai ujian. |
| **Primary Actor** | Participant (Pelamar) |
| **Stakeholder and Interest** | Pelamar ingin mengetahui modul tes yang tersedia, tata tertib pengerjaan, dan memperbarui kontak pribadinya. |
| **Precondition** | Pelamar telah login/registrasi dan memiliki `currentParticipant` di `sessionStorage`. |
| **Basic Path** | 1. `ParticipantLayout.jsx` memvalidasi `currentParticipant` di `sessionStorage`.<br>2. Dasbor & Pusat Ujian memanggil `GET /api/participants/<id>/summary` untuk menampilkan daftar tes aktif dan statusnya.<br>3. Pelamar memilih tes -> `selectedTestId` disimpan -> diarahkan ke `/participant/instruction`.<br>4. `InstructionPage.jsx` memanggil `GET /api/tests/<testId>` untuk menampilkan nama tes, jumlah soal, dan durasi. |
| **Alternate Path** | **A. Update Profil Pelamar:** Pelamar membuka `/participant/profile` -> mengubah nama, email, no. HP, atau pendidikan -> `PUT /api/participants/<id>` -> data `sessionStorage` ikut diperbarui. |
| **Postcondition** | Pelamar siap memulai ujian pada `/participant/test` atau data profil terbarui di tabel `participants`. |
| **Exception Path** | 1. **Belum Login:** `ParticipantLayout.jsx` otomatis mengarahkan kembali ke `/participant/login`.<br>2. **Gagal Memuat Tes:** Sistem menangkap error di `console.error` dan menggunakan fallback `/api/tests/active`. |
| **Reference** | `ParticipantLayout.jsx`, `ParticipantDashboard.jsx`, `ParticipantTestCenter.jsx`, `ParticipantProfile.jsx`, `InstructionPage.jsx` |

##### UC-09: Mengerjakan Ujian Online dan Melihat Hasil Evaluasi Otomatis
| Atribut | Keterangan |
| :--- | :--- |
| **Use Case ID** | `UC-09` |
| **No Requirement (RF)** | `RF-09` (`RF-09.1`, `RF-09.2`, `RF-09.3`) |
| **Use Case Name** | Mengerjakan Ujian Online dan Melihat Hasil Evaluasi Otomatis |
| **Description** | Pelamar mengerjakan soal pilihan ganda (Penalaran, Psikotes Big Five, atau Buta Warna Ishihara) dalam batas timer dan menerima hasil penilaian otomatis. |
| **Primary Actor** | Participant (Pelamar) |
| **Stakeholder and Interest** | 1. Pelamar: Mengerjakan soal dengan lancar dan melihat hasil skor atau profil kepribadian.<br>2. HRD: Memperoleh hasil penilaian objektif secara otomatis. |
| **Precondition** | Pelamar berada di `/participant/test` setelah melewati halaman instruksi. |
| **Basic Path** | 1. `TestPage.jsx` mengambil soal tanpa kunci jawaban (`GET /api/tests/<testId>/questions`).<br>2. Sistem menjalankan *countdown timer* berdasarkan durasi tes.<br>3. Pelamar memilih opsi (`A`–`E`) untuk tiap soal (termasuk soal bergambar Ishihara).<br>4. Pelamar menekan submit (atau timer mencapai `00:00` memicu auto-submit) -> `POST /api/results/submit`.<br>5. Back-End menghitung skor (`TEST-PSI`: Likert Big Five 5 dimensi; `TEST-PEN`/`TEST-BW`: persentase benar vs `passing_score` & `score_categories`), menyimpan ke `participant_answers`, `test_results`, `participants`, dan `audit_logs`.<br>6. Sistem menyimpan hasil ke `sessionStorage` dan mengarahkan ke `/participant/result`. |
| **Alternate Path** | **A. Lihat Riwayat Hasil:** Pelamar membuka `/participant/results` (`ParticipantResult.jsx`) untuk melihat ulang skor dan rincian dimensi. |
| **Postcondition** | Status pelamar menjadi `'Selesai'`, jawaban dan skor tersimpan permanen di database, dan hasil tampil di `ResultPage.jsx`. |
| **Exception Path** | 1. **Soal Kosong:** Jika bank soal tes kosong, tampil alert `"Belum ada bank soal aktif pada sistem untuk tes ini."`.<br>2. **Gambar Ishihara Gagal Dimuat:** Handler `onError` di `TestPage.jsx` otomatis mengalihkan sumber gambar ke `/static/ishihara/<filename>`.<br>3. **Gagal Submit:** Alert `"Terjadi kesalahan saat mengumpulkan tes. Silakan coba lagi."`. |
| **Reference** | `TestPage.jsx`, `ResultPage.jsx`, `ParticipantResult.jsx`, `backend/routes/results.py`, `backend/routes/test_settings.py` |

##### UC-10: Modul Lembar Kerja CamScanner / Stella & Ekspor Excel
| Atribut | Keterangan |
| :--- | :--- |
| **Use Case ID** | `UC-10` |
| **No Requirement (RF)** | `RF-10` (`RF-10.1`, `RF-10.2`, `RF-10.3`) |
| **Use Case Name** | Lembar Kerja CamScanner / Stella & Ekspor Excel |
| **Description** | Pelamar mengerjakan Lembar 1 (Tes Dasar bilingual) dan Lembar 2 (36 soal gambar penalaran matriks), sedangkan Admin HRD memantau rekap dan mengekspor file `.xlsx`. |
| **Primary Actor** | Participant (Pelamar), Admin HRD |
| **Stakeholder and Interest** | Tim HRD Departemen Cutting ingin mereplikasi format ujian kertas Stella secara digital dan mengekspor laporan Excel. |
| **Precondition** | Aplikasi Vite (`App.jsx`) dan FastAPI (`backend/main.py`) berjalan. |
| **Basic Path** | 1. Pelamar mengisi identitas (`tanggal`, `nama`, `pabrik`) dan jawaban Lembar 1 pada `TesDasar.jsx` -> `POST /api/submit-tes1` -> skor 0–100 disimpan ke tabel `peserta` di `ujian_seleksi.db`.<br>2. Pelamar lanjut ke `TesPenalaran.jsx`, mengerjakan 36 soal gambar (`/assets/penalaran/soal_1.png`–`soal_36.png`) dalam waktu 30 menit -> `POST /api/submit-tes2` -> skor (`+2.5`/`+5.0`/`-2.5`/`0`) & status (`LULUS` $\ge 80$) disimpan.<br>3. Sistem menampilkan ringkasan hasil yang dapat dicetak. |
| **Alternate Path** | **A. Portal Admin HRD & Ekspor Excel:** Admin HRD membuka tab "Portal Admin HRD", memasukkan password `hrd2026`, melihat tabel `GET /api/peserta`, dan mengunduh `Rekap_Seleksi_Karyawan.xlsx` (`GET /api/export-excel`). |
| **Postcondition** | Skor Tes 1 & Tes 2 tersimpan di SQLite `ujian_seleksi.db` dan file `.xlsx` dapat diunduh. |
| **Exception Path** | 1. **Nama Pelamar Kosong di Lembar 1:** Tampil pesan `"Mohon isi Nama Lengkap pelamar pada tabel identitas di atas."`.<br>2. **Password HRD Salah:** `AdminDashboard.jsx` menampilkan `"Password salah! Silakan masukkan password HRD yang benar."`.<br>3. **Waktu 30 Menit Habis:** `TesPenalaran.jsx` memicu `handleAutoSubmit()`. |
| **Reference** | `frontend/src/App.jsx`, `TesDasar.jsx`, `TesPenalaran.jsx`, `AdminDashboard.jsx`, `backend/main.py` |

---

### 5.2 Alur Sistem (Activity Diagram / Swimlane)

Diagram berikut menggambarkan alur aktivitas keseluruhan sistem lintas peran beserta pembagian *swimlane* (`Pengguna/Admin`, `Sistem`, dan `Database`) untuk proses-proses utama:

#### 5.2.0 Alur Keseluruhan Sistem
```mermaid
flowchart TD
    Start(["Mulai"]) --> Portal{"Pilih Portal"}
    Portal -- "Pelamar (/participant/login)" --> AuthP["Registrasi / Login NIK"]
    Portal -- "Admin (/admin/login)" --> AuthA["Login Email & Password (Admin)"]
    Portal -- "Super Admin (/superadmin/login)" --> AuthSA["Login Email & Password (Super Admin)"]

    AuthP --> DashP["Dasbor Pelamar & Pusat Ujian"]
    DashP --> Instr["Halaman Instruksi Tes"]
    Instr --> Ujian["Kerjakan Soal Berwaktu (TEST-PEN / TEST-PSI / TEST-BW)"]
    Ujian --> Submit["Submit Jawaban -> Auto-Scoring Server"]
    Submit --> HasilP["Halaman Hasil Tes & Cetak"]

    AuthA --> DashA["Dasbor Admin -> Kelola Peserta, Soal, Tes & Lihat Hasil"]
    AuthSA --> DashSA["Dasbor Super Admin -> Kelola Admin, Peserta, Soal, Tes, Kategori, Hasil, Audit Log & Settings"]
```

#### 5.2.1 Registrasi Pelamar (`ParticipantLogin.jsx` / `ParticipantForm.jsx`)
```mermaid
flowchart LR
    subgraph Pengguna["Pelamar"]
        U1["Buka Halaman Registrasi"]
        U2["Isi Nama, NIK 16 Digit, Email, HP, Pendidikan, Tes"]
        U3["Klik Daftar"]
    end
    subgraph Sistem["Sistem (FE + Flask API)"]
        S1["Tampilkan Form Registrasi (Posisi: Departemen Cutting)"]
        S2{"Validasi Format 16 Digit NIK & Field Wajib"}
        S3["Kirim POST /api/participants/register & Terbitkan JWT"]
        S4["Arahkan ke Dasbor / Halaman Hasil"]
    end
    subgraph Database["Database (paperless_db)"]
        D1["Cek NIK & Simpan ke Tabel participants + audit_logs"]
    end

    U1 --> S1 --> U2 --> U3 --> S2
    S2 -- "Tidak Valid" --> U2
    S2 -- "Valid" --> S3 --> D1 --> S4
```

#### 5.2.2 Login Pelamar, Admin, dan Super Admin
```mermaid
flowchart LR
    subgraph Pengguna["Pengguna (Pelamar / Admin / Super Admin)"]
        U1["Buka Halaman Login Portal"]
        U2["Input Kredensial (NIK atau Email & Password)"]
    end
    subgraph Sistem["Sistem (Auth & Participants API)"]
        S1["Tampilkan Form Login"]
        S2["Validasi Input & Verifikasi Hash / Role / Status"]
        S3{"Kredensial Valid?"}
        S4["Terbitkan JWT HS256 & Simpan Sesi ke sessionStorage"]
        S5["Tampilkan Pesan Error Login"]
    end
    subgraph Database["Database (paperless_db)"]
        D1["Query admins / participants & Catat audit_logs"]
    end

    U1 --> S1 --> U2 --> S2 --> D1 --> S3
    S3 -- "Ya" --> S4
    S3 -- "Tidak" --> S5 --> U2
```

#### 5.2.3 Dasbor Pelamar & Pusat Ujian
```mermaid
flowchart LR
    subgraph Pengguna["Pelamar"]
        U1["Buka Dasbor / Pusat Ujian"]
        U2["Pilih Paket Tes & Klik Mulai"]
    end
    subgraph Sistem["Sistem (ParticipantDashboard & TestCenter)"]
        S1["Validasi sessionStorage & Panggil GET /api/participants/:id/summary"]
        S2["Render Daftar Paket Tes Aktif & Status Pengerjaan"]
        S3["Simpan selectedTestId & Arahkan ke /participant/instruction"]
    end
    subgraph Database["Database (paperless_db)"]
        D1["Query participants, tests, & test_results"]
    end

    U1 --> S1 --> D1 --> S2 --> U2 --> S3
```

#### 5.2.4 Pelaksanaan Ujian & Penilaian Otomatis (`TestPage.jsx` -> `results.py`)
```mermaid
flowchart LR
    subgraph Pengguna["Pelamar"]
        U1["Klik Mulai Tes di Halaman Instruksi"]
        U2["Pilih Jawaban Opsi A-E"]
        U3["Klik Submit / Timer Habis"]
    end
    subgraph Sistem["Sistem (TestPage & results_bp)"]
        S1["Ambil Soal tanpa correctAnswer & Jalankan Timer"]
        S2["Kirim POST /api/results/submit"]
        S3["Hitung Skor (Likert Big Five atau Skor % vs passing_score)"]
        S4["Tampilkan Halaman ResultPage"]
    end
    subgraph Database["Database (paperless_db)"]
        D1["Query questions"]
        D2["Simpan participant_answers, test_results, update participants & audit_logs"]
    end

    U1 --> S1 --> D1
    U2 --> U3 --> S2 --> S3 --> D2 --> S4
```

#### 5.2.5 Manajemen Profil Pelamar (`ParticipantProfile.jsx`)
```mermaid
flowchart LR
    subgraph Pengguna["Pelamar"]
        U1["Buka Halaman Profil Saya"]
        U2["Ubah Nama, Email, No HP, Pendidikan & Simpan"]
    end
    subgraph Sistem["Sistem (ParticipantProfile & participants_bp)"]
        S1["Ambil Data Fresh GET /api/participants/:id"]
        S2["Kirim PUT /api/participants/:id & Update sessionStorage"]
    end
    subgraph Database["Database (paperless_db)"]
        D1["Select & Update Baris di Tabel participants"]
    end

    U1 --> S1 --> D1 --> U2 --> S2 --> D1
```

#### 5.2.6 Dasbor Admin & Super Admin (`AdminDashboard.jsx` / `SuperAdminDashboard.jsx`)
```mermaid
flowchart LR
    subgraph Pengguna["Admin / Super Admin"]
        U1["Buka Halaman Dasbor"]
    end
    subgraph Sistem["Sistem (dashboard_bp)"]
        S1["Panggil GET /api/dashboard/admin atau /superadmin"]
        S2["Render Kartu Statistik, Tren 6 Bulan & Aktivitas Terbaru"]
    end
    subgraph Database["Database (paperless_db)"]
        D1["Agregasi Count admins, participants, questions, tests, test_results & audit_logs"]
    end

    U1 --> S1 --> D1 --> S2
```

#### 5.2.7 Manajemen Bank Soal (`QuestionBank.jsx` / `AdminQuestionBank.jsx`)
```mermaid
flowchart LR
    subgraph Pengguna["Admin / Super Admin"]
        U1["Buka Menu Bank Soal"]
        U2["Tambah / Edit / Hapus Soal"]
    end
    subgraph Sistem["Sistem (questions_bp)"]
        S1["Panggil GET /api/questions"]
        S2["Validasi & Kirim POST / PUT / DELETE /api/questions"]
        S3["Perbarui Tabel Daftar Soal"]
    end
    subgraph Database["Database (paperless_db)"]
        D1["Insert / Update / Delete Tabel questions & audit_logs"]
    end

    U1 --> S1 --> D1 --> U2 --> S2 --> D1 --> S3
```

#### 5.2.8 Manajemen Paket Tes & Kategori Nilai (`TestManagement.jsx` & `CategoryManagement.jsx`)
```mermaid
flowchart LR
    subgraph Pengguna["Admin / Super Admin"]
        U1["Buka Menu Pengelolaan Tes / Kategori Nilai"]
        U2["Tambah / Edit / Hapus Paket Tes atau Kategori"]
    end
    subgraph Sistem["Sistem (tests_bp & categories_bp)"]
        S1["Ambil Data GET /api/tests atau /api/categories"]
        S2["Proses POST / PUT / DELETE & Generate ID TS-2026-XXX"]
    end
    subgraph Database["Database (paperless_db)"]
        D1["Simpan Perubahan ke Tabel tests / score_categories & audit_logs"]
    end

    U1 --> S1 --> D1 --> U2 --> S2 --> D1
```

#### 5.2.9 Manajemen Admin & Peserta (`AdminManagement.jsx` & `ParticipantManagement.jsx`)
```mermaid
flowchart LR
    subgraph Pengguna["Admin / Super Admin"]
        U1["Buka Menu Kelola Admin / Kelola Peserta"]
        U2["Tambah / Edit / Toggle Status / Hapus Data"]
    end
    subgraph Sistem["Sistem (admins_bp & participants_bp)"]
        S1["Ambil Daftar GET /api/admins atau /api/participants"]
        S2["Validasi Email/NIK Unik & Hash Password (jika Admin)"]
        S3["Perbarui Daftar Tabel di UI"]
    end
    subgraph Database["Database (paperless_db)"]
        D1["Mutasi Tabel admins / participants & Catat audit_logs"]
    end

    U1 --> S1 --> D1 --> U2 --> S2 --> D1 --> S3
```

#### 5.2.10 Pengaturan Sistem, Audit Log, & Ekspor Excel CamScanner
```mermaid
flowchart LR
    subgraph Pengguna["Super Admin / Admin HRD"]
        U1["Buka Audit Log / System Settings / Portal HRD Excel"]
        U2["Filter Log / Simpan Settings / Klik Download Excel"]
    end
    subgraph Sistem["Sistem (audit_bp, settings_bp, main.py)"]
        S1["Proses Query Log (limit 100) / Update Settings / Generate Excel Pandas"]
        S2["Tampilkan Data atau Unduh Rekap_Seleksi_Karyawan.xlsx"]
    end
    subgraph Database["Database (paperless_db / ujian_seleksi.db)"]
        D1["Query audit_logs, system_settings, atau peserta"]
    end

    U1 --> U2 --> S1 --> D1 --> S2
```

---

### 5.3 Arsitektur Sistem

Sistem dibangun dengan arsitektur **Client–Server Terpisah (Decoupled Architecture)** di mana Front-End (React.js) bertindak sebagai penyaji antarmuka pengguna (*Single Page Application*) yang berkomunikasi secara asinkron melalui protokol HTTP/HTTPS dengan format pertukaran data **JSON** menuju Back-End REST API (Python Flask & FastAPI).

```mermaid
flowchart LR
    Browser["Client Browser (Desktop / Mobile)"]
    ReactCRA["Frontend Portal Utama (React CRA - App.js)"]
    ReactVite["Frontend Lembar Kerja (React Vite - App.jsx)"]
    API_JS["Central HTTP Client (services/api.js) - Bearer JWT + X-Admin-Id"]
    FlaskAPI["Backend Flask REST API (app.py / wsgi.py) - 11 Blueprints"]
    FastAPI["Backend FastAPI Service (main.py)"]
    SQLA["ORM SQLAlchemy + PyMySQL"]
    MySQL[("Database MySQL: paperless_db")]
    SQLite[("Database SQLite: ujian_seleksi.db")]

    Browser --> ReactCRA
    Browser --> ReactVite
    ReactCRA --> API_JS
    API_JS -- "HTTP/JSON (CORS)" --> FlaskAPI
    ReactVite -- "HTTP/JSON (CORS)" --> FastAPI
    FlaskAPI --> SQLA --> MySQL
    FastAPI --> SQLite
```

**Alur Pertukaran Data:**
1. Pengguna berinteraksi pada komponen React (`src/pages/` atau `TesDasar.jsx`/`TesPenalaran.jsx`).
2. Permintaan pada portal utama dikirim melalui fungsi pembungkus `request()` di `frontend/src/services/api.js` yang otomatis menyematkan header `Content-Type: application/json`, `Authorization: Bearer <token>` (jika tersedia di `sessionStorage`), dan `X-Admin-Id`.
3. Server Flask (`app.py`) memvalidasi origin melalui `flask-cors` (`CORS_ORIGINS`), meneruskan permintaan ke *Blueprint* terkait (`routes/*.py`), menjalankan logika bisnis serta ORM SQLAlchemy (`models.py`), dan memanipulasi tabel di MySQL (`paperless_db`).
4. Server mengembalikan respons JSON beserta kode status HTTP (`200`, `201`, `400`, `401`, `403`, `404`), yang kemudian dirender ulang secara dinamis oleh React.

---

### 5.4 Class Diagram & Perancangan Data

#### 5.4.1 Controller Class Diagram
Pada sisi Back-End Flask (`backend/routes/`) dan FastAPI (`backend/main.py`), pengendali (*Controller*) diorganisasikan ke dalam modul Blueprint berikut:

```mermaid
classDiagram
    class AuthController {
        +login() Response
        +profile() Response
    }
    class AdminController {
        +get_admins() Response
        +create_admin() Response
        +update_admin(admin_id) Response
        +toggle_status(admin_id) Response
        +delete_admin(admin_id) Response
    }
    class ParticipantController {
        +get_participants() Response
        +get_participant(participant_id) Response
        +create_participant() Response
        +register_participant() Response
        +login_participant() Response
        +get_participant_summary(participant_id) Response
        +update_participant(participant_id) Response
        +delete_participant(participant_id) Response
    }
    class QuestionController {
        +get_questions() Response
        +get_question(question_id) Response
        +create_question() Response
        +update_question(question_id) Response
        +delete_question(question_id) Response
    }
    class TestController {
        +get_tests() Response
        +get_test(test_id) Response
        +get_active_test() Response
        +get_test_questions(test_id) Response
        +get_active_questions() Response
        +create_test() Response
        +update_test(test_id) Response
        +delete_test(test_id) Response
    }
    class CategoryController {
        +get_categories() Response
        +create_category() Response
        +update_category(cat_id) Response
        +delete_category(cat_id) Response
    }
    class ResultController {
        +get_results() Response
        +get_result_detail(result_id) Response
        +submit_test() Response
        +get_participant_answers(participant_id) Response
    }
    class SystemOpsController {
        +get_superadmin_stats() Response
        +get_admin_stats() Response
        +get_logs() Response
        +get_settings() Response
        +update_settings() Response
    }
    class CamScannerFastAPIController {
        +submit_tes1() dict
        +submit_tes2() dict
        +get_peserta() list
        +export_excel() Response
    }
```

##### Spesifikasi Controller (`CD-01` s.d. `CD-09`)

| AuthController (`backend/routes/auth.py`) | | |
| :--- | :--- | :--- |
| **ID** | `CD-01` | |
| **Deskripsi** | Mengelola autentikasi Admin/Super Admin, penerbitan token JWT `HS256`, serta pembaruan profil dan sandi admin. | |
| **No.** | **Nama Method** | **Req. ID** | **Deskripsi** |
| 1 | `login()` | `RF-07.3` | Memverifikasi `email`, hash `password`, `status == 'Aktif'`, dan `role`, mencatat log ke `audit_logs`, lalu mengembalikan `token` JWT. |
| 2 | `profile()` | `RF-06.4` | Menangani `GET` dan `PUT` profil admin berdasarkan header `X-Admin-Id` atau query `admin_id` termasuk update password. |

| AdminController (`backend/routes/admins.py`) | | |
| :--- | :--- | :--- |
| **ID** | `CD-02` | |
| **Deskripsi** | Mengelola operasi CRUD dan status akun pada tabel `admins`. | |
| **No.** | **Nama Method** | **Req. ID** | **Deskripsi** |
| 1 | `get_admins()` | `RF-01.1` | Mengambil daftar akun admin dengan filter `search`, `status`, dan `role`. |
| 2 | `create_admin()` | `RF-01.2` | Membuat akun Admin/Super Admin baru dengan hashing password dan validasi email unik. |
| 3 | `update_admin(admin_id)` | `RF-01.3` | Memperbarui nama, email, password, role, status, dan telepon admin. |
| 4 | `toggle_status(admin_id)` | `RF-01.4` | Mengubah status admin antara `'Aktif'` dan `'Nonaktif'`. |
| 5 | `delete_admin(admin_id)` | `RF-01.4` | Menghapus akun admin secara permanen dan mencatat ke `audit_logs`. |

| ParticipantController (`backend/routes/participants.py`) | | |
| :--- | :--- | :--- |
| **ID** | `CD-03` | |
| **Deskripsi** | Menangani registrasi publik, login berbasis NIK, ringkasan asesmen pelamar, serta CRUD peserta oleh admin. | |
| **No.** | **Nama Method** | **Req. ID** | **Deskripsi** |
| 1 | `get_participants()` | `RF-02.1` | Mengambil daftar pelamar dengan filter `search` dan `status`. |
| 2 | `get_participant(participant_id)` | `RF-02.3`, `RF-08.2` | Mengambil detail biodata pelamar beserta objek `result` jika tersedia. |
| 3 | `create_participant()` | `RF-02.2` | Menambahkan pelamar baru oleh Admin dengan validasi NIK unik. |
| 4 | `register_participant()` | `RF-07.1` | Pendaftaran publik pelamar baru (default `position='Departemen Cutting'`), menerbitkan JWT `Participant`. |
| 5 | `login_participant()` | `RF-07.2` | Login pelamar menggunakan `nik` (+ verifikasi opsional `email`/`password`). |
| 6 | `get_participant_summary(participant_id)` | `RF-08.1` | Mengambil daftar tes aktif, status tiap tes bagi pelamar, hasil tes, dan statistik ringkas. |
| 7 | `update_participant(participant_id)` | `RF-02.3`, `RF-08.2` | Memperbarui data pelamar pada tabel `participants`. |
| 8 | `delete_participant(participant_id)` | `RF-02.4` | Menghapus data pelamar secara *cascade* beserta jawaban dan hasilnya. |

| QuestionController (`backend/routes/questions.py`) | | |
| :--- | :--- | :--- |
| **ID** | `CD-04` | |
| **Deskripsi** | Mengelola operasi CRUD bank soal teks dan soal bergambar (`image_url`) pada tabel `questions`. | |
| **No.** | **Nama Method** | **Req. ID** | **Deskripsi** |
| 1 | `get_questions()` | `RF-03.1` | Mengambil daftar soal lengkap (`include_answer=True`) dengan filter `search`, `category`, `status`, `test_id`. |
| 2 | `get_question(question_id)` | `RF-03.1` | Mengambil detail satu butir soal berdasarkan ID. |
| 3 | `create_question()` | `RF-03.2` | Menyimpan soal baru dengan kode `#1001+` dan validasi pertanyaan serta opsi A–D. |
| 4 | `update_question(question_id)` | `RF-03.3` | Memperbarui teks soal, kategori, level, opsi A–E, kunci jawaban, pembahasan, dan `image_url`. |
| 5 | `delete_question(question_id)` | `RF-03.4` | Menghapus butir soal dari bank soal dan mencatat di `audit_logs`. |

| TestController (`backend/routes/test_settings.py`) | | |
| :--- | :--- | :--- |
| **ID** | `CD-05` | |
| **Deskripsi** | Mengelola paket tes (`tests`) dan penyajian soal ujian kepada pelamar tanpa kunci jawaban. | |
| **No.** | **Nama Method** | **Req. ID** | **Deskripsi** |
| 1 | `get_tests()` | `RF-04.1` | Mengambil daftar seluruh paket tes dengan filter pencarian dan status. |
| 2 | `get_test(test_id)` | `RF-08.3` | Mengambil detail paket tes tertentu berdasarkan `test_id`. |
| 3 | `get_active_test()` | `RF-08.3` | Mengambil satu paket tes yang sedang berstatus aktif. |
| 4 | `get_test_questions(test_id)` | `RF-09.1` | Mengambil soal aktif per `test_id`, mengacak soal jika `random_question=True`, dan menyembunyikan kunci jawaban (`include_answer=False`). |
| 5 | `get_active_questions()` | `RF-09.1` | Mengambil soal untuk tes aktif atau parameter `?test_id=`. |
| 6 | `create_test()` | `RF-04.2` | Membuat paket tes baru dengan ID `TS-2026-XXX`. |
| 7 | `update_test(test_id)` | `RF-04.3` | Memperbarui durasi, jumlah soal, status, dan opsi pengacakan paket tes. |
| 8 | `delete_test(test_id)` | `RF-04.4` | Menghapus paket tes dan mencatat ke `audit_logs`. |

| CategoryController (`backend/routes/categories.py`) | | |
| :--- | :--- | :--- |
| **ID** | `CD-06` | |
| **Deskripsi** | Mengelola aturan kategori nilai dan status kelulusan pada tabel `score_categories`. | |
| **No.** | **Nama Method** | **Req. ID** | **Deskripsi** |
| 1 | `get_categories()` | `RF-05.1` | Mengambil seluruh kategori nilai terurut dari `min_score` tertinggi. |
| 2 | `create_category()` | `RF-05.2` | Menambahkan kategori nilai baru ke tabel `score_categories`. |
| 3 | `update_category(cat_id)` | `RF-05.3` | Memperbarui nama, kode, rentang skor, atau status kategori nilai. |
| 4 | `delete_category(cat_id)` | `RF-05.4` | Menghapus kategori nilai dan mencatatnya di `audit_logs`. |

| ResultController (`backend/routes/results.py` & `answers.py`) | | |
| :--- | :--- | :--- |
| **ID** | `CD-07` | |
| **Deskripsi** | Melakukan penilaian otomatis jawaban peserta (Big Five Likert maupun skor persentase) serta menyajikan detail hasil. | |
| **No.** | **Nama Method** | **Req. ID** | **Deskripsi** |
| 1 | `get_results()` | `RF-06.2` | Mengambil rekapitulasi hasil tes (`TestResult` join `Participant`) dengan filter. |
| 2 | `get_result_detail(result_id)` | `RF-06.2` | Mengambil detail hasil tes, profil peserta, dimensi psikotes, dan riwayat jawaban per soal. |
| 3 | `submit_test()` | `RF-09.2` | Menilai jawaban `TEST-PSI` (5 dimensi Big Five) atau `TEST-PEN`/`TEST-BW` (`passing_score` & `score_categories`), lalu menyimpan ke `participant_answers`, `test_results`, dan `participants`. |
| 4 | `get_participant_answers(participant_id)` | `RF-06.2` | Mengambil seluruh detail jawaban seorang peserta beserta metadata soal (`answers.py`). |

| SystemOpsController (`dashboard.py`, `audit_logs.py`, `settings.py`) | | |
| :--- | :--- | :--- |
| **ID** | `CD-08` | |
| **Deskripsi** | Menyajikan agregasi statistik dasbor, riwayat jejak audit, dan pengaturan konfigurasi sistem global. | |
| **No.** | **Nama Method** | **Req. ID** | **Deskripsi** |
| 1 | `get_superadmin_stats()` | `RF-06.1` | Menghitung statistik total admin, kandidat, soal, tes aktif, tren 6 bulan, dan 5 log terkini. |
| 2 | `get_admin_stats()` | `RF-06.1` | Menghitung statistik peserta, tes selesai/proses, 3 tes terkini, dan 4 log terkini. |
| 3 | `get_logs()` | `RF-06.3` | Mengambil maksimal 100 catatan `audit_logs` terbaru dengan filter. |
| 4 | `get_settings()` & `update_settings()` | `RF-06.4` | Membaca dan memperbarui konfigurasi pada tabel `system_settings`. |

| CamScannerFastAPIController (`backend/main.py`) | | |
| :--- | :--- | :--- |
| **ID** | `CD-09` | |
| **Deskripsi** | Mengelola penilaian Lembar 1 (Tes Dasar) dan Lembar 2 (36 soal pola matriks) serta ekspor rekap Excel pada SQLite `ujian_seleksi.db`. | |
| **No.** | **Nama Method** | **Req. ID** | **Deskripsi** |
| 1 | `submit_tes1()` | `RF-10.1` | Menilai jawaban Lembar 1 (Bagian I 20 poin, Bagian II 30 poin, Bagian III 50 poin) dan menyimpan ke tabel `peserta`. |
| 2 | `submit_tes2()` | `RF-10.2` | Menilai 36 soal matriks dengan bobot `+2.5`/`+5.0`/penalti `-2.5` dan menetapkan status `LULUS`/`TIDAK LULUS` (`>= 80`). |
| 3 | `get_peserta()` | `RF-10.3` | Mengambil daftar rekap peserta dari tabel `peserta` diurutkan terbaru. |
| 4 | `export_excel()` | `RF-10.3` | Menghasilkan file `Rekap_Seleksi_Karyawan.xlsx` dengan Pandas & OpenPyXL. |

---

#### 5.4.2 Model Class Diagram
Diagram berikut memodelkan kelas entitas SQLAlchemy di `backend/models.py` (dan model `Peserta` di `backend/main.py`):

```mermaid
classDiagram
    class Admin {
        +int id
        +string name
        +string email
        +string password_hash
        +string role
        +string status
        +string phone
        +string avatar
        +datetime created_at
        +datetime updated_at
        +set_password(password)
        +check_password(password) bool
        +get_initials() string
        +to_dict() dict
    }

    class Test {
        +string id
        +string name
        +string category_name
        +int question_count
        +int duration
        +string status
        +bool random_question
        +bool random_option
        +int passing_score
        +text description
        +datetime created_at
        +datetime updated_at
        +to_dict() dict
    }

    class Question {
        +int id
        +string question_code
        +string test_id
        +string category
        +string level
        +text question
        +string image_url
        +text option_a
        +text option_b
        +text option_c
        +text option_d
        +text option_e
        +string correct_answer
        +text explanation
        +string status
        +datetime created_at
        +datetime updated_at
        +to_dict(include_answer) dict
    }

    class Participant {
        +int id
        +string nik
        +string name
        +string email
        +string password_hash
        +string phone
        +string position
        +string education
        +string status
        +string test_id
        +int score
        +string category
        +string test_status
        +datetime created_at
        +datetime updated_at
        +set_password(password)
        +check_password(password) bool
        +get_initials() string
        +to_dict() dict
    }

    class TestResult {
        +int id
        +int participant_id
        +string test_id
        +int total_questions
        +int correct_answers
        +int wrong_answers
        +int score
        +string category
        +string status
        +string duration_spent
        +text dimension_scores
        +datetime started_at
        +datetime completed_at
        +to_dict() dict
    }

    class ParticipantAnswer {
        +int id
        +int participant_id
        +int question_id
        +string selected_option
        +bool is_correct
        +datetime answered_at
        +to_dict() dict
    }

    class ScoreCategory {
        +int id
        +string name
        +string code
        +int min_score
        +int max_score
        +string status
        +to_dict() dict
    }

    class AuditLog {
        +int id
        +string user_name
        +text action
        +string module
        +string log_type
        +string ip_address
        +string status
        +datetime created_at
        +to_dict() dict
    }

    class SystemSetting {
        +int id
        +string company_name
        +string logo_url
        +bool two_factor
        +bool min_password_length
        +bool combination_password
        +bool rotation_password
        +string timezone
        +string date_format
        +datetime updated_at
        +to_dict() dict
    }

    class Peserta {
        +int id
        +string tanggal
        +string nama
        +string pabrik
        +float skor_tes1
        +float skor_tes2
        +string status_tes2
        +datetime created_at
    }

    Test "1" --> "*" Question : questions
    Test "1" --> "*" Participant : participants
    Test "1" --> "*" TestResult : results
    Participant "1" --> "1" TestResult : result
    Participant "1" --> "*" ParticipantAnswer : answers
    Question "1" --> "*" ParticipantAnswer : question
```

##### Spesifikasi Model (`MD-01` s.d. `MD-10`)

| ID | `MD-01` | | | |
| :--- | :--- | :--- | :--- | :--- |
| **NamaModel** | `Admin` (`__tablename__ = 'admins'`) | | | |
| **Deskripsi** | Entitas penyimpan akun pengelola sistem (`Super Admin` dan `Admin`). | | | |
| **No.** | **Nama_Atribut** | **Tipe** | **Deskripsi** | **Nama_Method** |
| 1 | `id` | Integer | *Primary Key* unik admin. | `set_password()` |
| 2 | `name` | String(150) | Nama lengkap admin. | `check_password()` |
| 3 | `email` | String(150) | Email unik untuk login (`unique=True`). | `get_initials()` |
| 4 | `password_hash` | String(255) | Kata sandi terenkripsi hash. | `to_dict()` |
| 5 | `role` | String(50) | Peran (`'Super Admin'` / `'Admin'`). | |
| 6 | `status` | String(50) | Status akun (`'Aktif'` / `'Nonaktif'`). | |
| 7 | `phone`, `avatar` | String | Nomor telepon dan path avatar opsional. | |
| 8 | `created_at`, `updated_at` | DateTime | Timestamp pembuatan dan pembaruan. | |

| ID | `MD-02` | | | |
| :--- | :--- | :--- | :--- | :--- |
| **NamaModel** | `Test` (`__tablename__ = 'tests'`) | | | |
| **Deskripsi** | Entitas master paket tes seleksi (`TEST-PEN`, `TEST-PSI`, `TEST-BW`, `TS-2026-XXX`). | | | |
| **No.** | **Nama_Atribut** | **Tipe** | **Deskripsi** | **Nama_Method** |
| 1 | `id` | String(50) | *Primary Key* kode paket tes. | `to_dict()` |
| 2 | `name` | String(200) | Nama paket tes. | |
| 3 | `category_name` | String(100) | Kategori tes (Penalaran, Psikotes, Kesehatan). | |
| 4 | `question_count` | Integer | Target jumlah soal per sesi. | |
| 5 | `duration` | Integer | Batas durasi pengerjaan (menit). | |
| 6 | `status` | String(50) | Status (`'Aktif'`, `'active'`, `'Draft'`, `'Arsip'`). | |
| 7 | `random_question`, `random_option` | Boolean | Flag pengacakan urutan soal dan opsi. | |
| 8 | `passing_score` | Integer | Nilai ambang batas kelulusan. | |
| 9 | `description`, `created_at`, `updated_at` | Text, DateTime | Deskripsi tes dan timestamp. | |

| ID | `MD-03` | | | |
| :--- | :--- | :--- | :--- | :--- |
| **NamaModel** | `Question` (`__tablename__ = 'questions'`) | | | |
| **Deskripsi** | Entitas bank soal untuk seluruh paket tes (mendukung teks dan gambar `image_url`). | | | |
| **No.** | **Nama_Atribut** | **Tipe** | **Deskripsi** | **Nama_Method** |
| 1 | `id` | Integer | *Primary Key* butir soal. | `to_dict(include_answer)` |
| 2 | `question_code` | String(50) | Kode soal (misal `#1024`, `PSI-01`). | |
| 3 | `test_id` | String(50) | *Foreign Key* ke `tests.id` (`SET NULL`). | |
| 4 | `category`, `level`, `status` | String | Kategori/dimensi Big Five, tingkat kesulitan, dan status soal. | |
| 5 | `question`, `image_url` | Text, String(255) | Teks pertanyaan dan URL gambar (pelat Ishihara). | |
| 6 | `option_a` .. `option_e` | Text | Pilihan jawaban A sampai E (`option_e` opsional). | |
| 7 | `correct_answer`, `explanation` | String(10), Text | Kunci jawaban (`'A'`–`'E'`) dan pembahasan soal. | |
| 8 | `created_at`, `updated_at` | DateTime | Timestamp pembuatan dan pembaruan. | |

| ID | `MD-04` | | | |
| :--- | :--- | :--- | :--- | :--- |
| **NamaModel** | `Participant` (`__tablename__ = 'participants'`) | | | |
| **Deskripsi** | Entitas kandidat pelamar kerja (penempatan `Departemen Cutting`). | | | |
| **No.** | **Nama_Atribut** | **Tipe** | **Deskripsi** | **Nama_Method** |
| 1 | `id` | Integer | *Primary Key* peserta. | `set_password()` |
| 2 | `nik` | String(30) | Nomor Induk Kependudukan unik (`unique=True`). | `check_password()` |
| 3 | `name`, `email`, `phone` | String | Nama lengkap, email, dan nomor WhatsApp/HP. | `get_initials()` |
| 4 | `password_hash` | String(255) | Hash PIN/password opsional pelamar. | `to_dict()` |
| 5 | `position`, `education` | String(100) | Departemen penempatan dan pendidikan terakhir. | |
| 6 | `status`, `test_id` | String(50) | Status pengerjaan (`Belum Mulai`/`Sedang Proses`/`Selesai`) dan FK `tests.id`. | |
| 7 | `score`, `category`, `test_status` | Integer, String | Skor akhir, predikat kategori, dan status kelulusan. | |
| 8 | `created_at`, `updated_at` | DateTime | Timestamp pendaftaran dan pembaruan. | |

| ID | `MD-05` | | | |
| :--- | :--- | :--- | :--- | :--- |
| **NamaModel** | `TestResult` (`__tablename__ = 'test_results'`) | | | |
| **Deskripsi** | Entitas ringkasan hasil ujian per peserta, termasuk profil JSON Big Five (`dimension_scores`). | | | |
| **No.** | **Nama_Atribut** | **Tipe** | **Deskripsi** | **Nama_Method** |
| 1 | `id` | Integer | *Primary Key* hasil tes. | `to_dict()` |
| 2 | `participant_id` | Integer | *Foreign Key* ke `participants.id` (`CASCADE`). | |
| 3 | `test_id` | String(50) | *Foreign Key* ke `tests.id` (`SET NULL`). | |
| 4 | `total_questions`, `correct_answers`, `wrong_answers` | Integer | Jumlah total soal, jawaban benar, dan salah. | |
| 5 | `score`, `category`, `status` | Integer, String(50) | Skor akhir (0–100), kategori nilai, dan status (`Lulus`/`Tidak Lulus`). | |
| 6 | `duration_spent`, `dimension_scores` | String(50), Text | Durasi pengerjaan dan JSON skor 5 dimensi Big Five. | |
| 7 | `started_at`, `completed_at` | DateTime | Waktu mulai dan selesai ujian. | |

| ID | `MD-06` | | | |
| :--- | :--- | :--- | :--- | :--- |
| **NamaModel** | `ParticipantAnswer` (`__tablename__ = 'participant_answers'`) | | | |
| **Deskripsi** | Entitas detail jawaban peserta untuk setiap butir soal yang dikerjakan. | | | |
| **No.** | **Nama_Atribut** | **Tipe** | **Deskripsi** | **Nama_Method** |
| 1 | `id` | Integer | *Primary Key* jawaban peserta. | `to_dict()` |
| 2 | `participant_id` | Integer | *Foreign Key* ke `participants.id` (`CASCADE`). | |
| 3 | `question_id` | Integer | *Foreign Key* ke `questions.id` (`CASCADE`). | |
| 4 | `selected_option`, `is_correct` | String(10), Boolean | Opsi pilihan peserta dan status kebenaran jawaban. | |
| 5 | `answered_at` | DateTime | Timestamp waktu pengumpulan jawaban. | |

| ID | `MD-07` s.d. `MD-10` | | | |
| :--- | :--- | :--- | :--- | :--- |
| **NamaModel** | `ScoreCategory` (`MD-07`), `AuditLog` (`MD-08`), `SystemSetting` (`MD-09`), `Peserta` (`MD-10` SQLite) | | | |
| **No.** | **Entitas** | **Atribut Kunci & Utama** | **Deskripsi** | **Method** |
| 1 | `ScoreCategory` (`score_categories`) | `id` (PK), `name`, `code`, `min_score`, `max_score`, `status` | Aturan rentang predikat nilai dan status kelulusan. | `to_dict()` |
| 2 | `AuditLog` (`audit_logs`) | `id` (PK), `user_name`, `action`, `module`, `log_type`, `ip_address`, `status`, `created_at` | Jejak audit aktivitas autentikasi dan perubahan data. | `to_dict()` |
| 3 | `SystemSetting` (`system_settings`) | `id` (PK), `company_name`, `logo_url`, `two_factor`, `min_password_length`, `combination_password`, `rotation_password`, `timezone`, `date_format` | Konfigurasi global portal dan kebijakan kata sandi. | `to_dict()` |
| 4 | `Peserta` (`peserta` di `ujian_seleksi.db`) | `id` (PK), `tanggal`, `nama`, `pabrik`, `skor_tes1`, `skor_tes2`, `status_tes2`, `created_at` | Entitas rekap nilai modul lembar kerja CamScanner (FastAPI). | - |

---

#### 5.4.3 Conceptual Data Model (CDM)
Model konseptual berikut menggambarkan entitas bisnis dan kardinalitas relasi antar entitas pada basis data utama `paperless_db`:

```mermaid
erDiagram
    tests ||--o{ questions : "berisi"
    tests ||--o{ participants : "diikuti_oleh"
    tests ||--o{ test_results : "menghasilkan"
    participants ||--|| test_results : "memperoleh"
    participants ||--o{ participant_answers : "mengisi"
    questions ||--o{ participant_answers : "dirujuk_pada"

    admins {
        int id
        string name
        string email
        string role
        string status
    }
    tests {
        string id
        string name
        string category_name
        int question_count
        int duration
        int passing_score
    }
    questions {
        int id
        string question_code
        string category
        string level
        text question
        string correct_answer
    }
    participants {
        int id
        string nik
        string name
        string position
        string status
        int score
    }
    test_results {
        int id
        int score
        string category
        string status
        text dimension_scores
    }
    participant_answers {
        int id
        string selected_option
        boolean is_correct
    }
    score_categories {
        int id
        string name
        string code
        int min_score
        int max_score
    }
    audit_logs {
        int id
        string user_name
        string module
        string log_type
        string status
    }
    system_settings {
        int id
        string company_name
        boolean two_factor
        string timezone
    }
```

#### 5.4.4 Physical Data Model (PDM)
Model fisik berikut merepresentasikan struktur tabel aktual beserta tipe data, `PK` (*Primary Key*), `FK` (*Foreign Key*), dan `UK` (*Unique Key*) sesuai definisi SQLAlchemy di `backend/models.py` (dan tabel `peserta` di `backend/main.py`):

```mermaid
erDiagram
    tests ||--o{ questions : "FK test_id"
    tests ||--o{ participants : "FK test_id"
    tests ||--o{ test_results : "FK test_id"
    participants ||--|| test_results : "FK participant_id"
    participants ||--o{ participant_answers : "FK participant_id"
    questions ||--o{ participant_answers : "FK question_id"

    admins {
        int id PK
        varchar_150 name
        varchar_150 email UK
        varchar_255 password_hash
        varchar_50 role
        varchar_50 status
        varchar_30 phone
        varchar_255 avatar
        datetime created_at
        datetime updated_at
    }

    tests {
        varchar_50 id PK
        varchar_200 name
        varchar_100 category_name
        int question_count
        int duration
        varchar_50 status
        boolean random_question
        boolean random_option
        int passing_score
        text description
        datetime created_at
        datetime updated_at
    }

    questions {
        int id PK
        varchar_50 question_code
        varchar_50 test_id FK
        varchar_100 category
        varchar_50 level
        text question
        varchar_255 image_url
        text option_a
        text option_b
        text option_c
        text option_d
        text option_e
        varchar_10 correct_answer
        text explanation
        varchar_50 status
        datetime created_at
        datetime updated_at
    }

    participants {
        int id PK
        varchar_30 nik UK
        varchar_150 name
        varchar_150 email
        varchar_255 password_hash
        varchar_30 phone
        varchar_100 position
        varchar_100 education
        varchar_50 status
        varchar_50 test_id FK
        int score
        varchar_50 category
        varchar_50 test_status
        datetime created_at
        datetime updated_at
    }

    test_results {
        int id PK
        int participant_id FK
        varchar_50 test_id FK
        int total_questions
        int correct_answers
        int wrong_answers
        int score
        varchar_50 category
        varchar_50 status
        varchar_50 duration_spent
        text dimension_scores
        datetime started_at
        datetime completed_at
    }

    participant_answers {
        int id PK
        int participant_id FK
        int question_id FK
        varchar_10 selected_option
        boolean is_correct
        datetime answered_at
    }

    score_categories {
        int id PK
        varchar_100 name
        varchar_20 code
        int min_score
        int max_score
        varchar_50 status
        datetime created_at
        datetime updated_at
    }

    audit_logs {
        int id PK
        varchar_150 user_name
        text action
        varchar_100 module
        varchar_100 log_type
        varchar_100 ip_address
        varchar_50 status
        datetime created_at
    }

    system_settings {
        int id PK
        varchar_200 company_name
        varchar_255 logo_url
        boolean two_factor
        boolean min_password_length
        boolean combination_password
        boolean rotation_password
        varchar_100 timezone
        varchar_50 date_format
        datetime updated_at
    }

    peserta {
        int id PK
        varchar_50 tanggal
        varchar_100 nama
        varchar_100 pabrik
        float skor_tes1
        float skor_tes2
        varchar_50 status_tes2
        datetime created_at
    }
```

---

### 5.5 Sequence Diagram

Sub-bab ini menyajikan *Sequence Diagram* untuk setiap *Use Case* (`SD-01` hingga `SD-10`) yang menggambarkan urutan interaksi antara aktor, komponen *View* (Front-End), *Controller* (Blueprint/Router Back-End), *Model* (SQLAlchemy/SQLite), dan *Database* beserta blok percabangan `alt` untuk validasi dan penanganan error.

#### 5.5.1 SD-01: Manajemen Akun Admin (`SD-01`)

| Atribut | Keterangan |
| :--- | :--- |
| **ID Sequence Diagram** | `SD-01` |
| **Nama Sequence Diagram** | Manajemen Akun Admin |
| **ID Use Case** | `UC-01` |
| **No. Requirement** | `RF-01` |
| **Nama Class** | `AdminManagement.jsx`, `admins_bp` (`admins.py`), `Admin`, `AuditLog` |
| **Deskripsi** | Menggambarkan alur Super Admin dalam melihat daftar admin, menambah akun admin baru, mengubah status aktif/nonaktif, dan menghapus akun admin beserta pencatatan log audit. |

```mermaid
sequenceDiagram
    actor SA as Super Admin
    participant View as AdminManagement.jsx
    participant Ctrl as admins_bp (admins.py)
    participant Model as Admin / AuditLog
    participant DB as Database

    SA->>View: Buka halaman Manajemen Admin
    View->>Ctrl: GET /api/admins
    Ctrl->>Model: Admin.query.all()
    Model->>DB: SELECT * FROM admins
    DB-->>Model: Daftar record admins
    Model-->>Ctrl: List objek Admin
    Ctrl-->>View: 200 OK (JSON daftar admin)
    View-->>SA: Tampilkan tabel akun admin

    SA->>View: Isi form tambah admin dan klik Simpan
    View->>Ctrl: POST /api/admins (nama, email, password, role)
    alt Input nama, email, atau password kosong
        Ctrl-->>View: 400 Bad Request ("Nama, email, dan password wajib diisi.")
        View-->>SA: Tampilkan pesan error validasi
    else Email sudah terdaftar
        Ctrl->>Model: Admin.query.filter_by(email=email).first()
        Model->>DB: SELECT * FROM admins WHERE email=?
        DB-->>Model: Record ditemukan
        Ctrl-->>View: 400 Bad Request ("Email sudah terdaftar.")
        View-->>SA: Tampilkan pesan email duplikat
    else Validasi berhasil
        Ctrl->>Model: Admin.set_password(password) & db.session.add(admin)
        Ctrl->>Model: db.session.add(AuditLog)
        Model->>DB: INSERT INTO admins & audit_logs
        DB-->>Model: Commit berhasil
        Ctrl-->>View: 201 Created (Data admin baru)
        View-->>SA: Perbarui daftar akun admin
    end

    SA->>View: Klik Toggle Status atau Hapus Admin
    View->>Ctrl: PATCH /api/admins/<id>/status atau DELETE /api/admins/<id>
    Ctrl->>Model: Admin.query.get_or_404(admin_id)
    Model->>DB: UPDATE admins / DELETE FROM admins & INSERT audit_logs
    DB-->>Model: Commit berhasil
    Ctrl-->>View: 200 OK
    View-->>SA: Tampilkan status/daftar terbaru
```

#### 5.5.2 SD-02: Manajemen Data Peserta (`SD-02`)

| Atribut | Keterangan |
| :--- | :--- |
| **ID Sequence Diagram** | `SD-02` |
| **Nama Sequence Diagram** | Manajemen Data Peserta |
| **ID Use Case** | `UC-02` |
| **No. Requirement** | `RF-02` |
| **Nama Class** | `ParticipantManagement.jsx`, `AdminParticipantManagement.jsx`, `participants_bp` (`participants.py`), `Participant`, `AuditLog` |
| **Deskripsi** | Menggambarkan alur Admin/Super Admin dalam mengelola data peserta (lihat, tambah, ubah, dan hapus peserta) dengan validasi keunikan NIK. |

```mermaid
sequenceDiagram
    actor ADM as Admin / Super Admin
    participant View as ParticipantManagement.jsx
    participant Ctrl as participants_bp (participants.py)
    participant Model as Participant / AuditLog
    participant DB as Database

    ADM->>View: Buka halaman Manajemen Peserta
    View->>Ctrl: GET /api/participants
    Ctrl->>Model: Participant.query.all()
    Model->>DB: SELECT * FROM participants
    DB-->>Model: Daftar peserta
    Ctrl-->>View: 200 OK (JSON peserta)
    View-->>ADM: Tampilkan tabel peserta

    ADM->>View: Tambah peserta baru (nama, nik, email, dll.)
    View->>Ctrl: POST /api/participants
    alt Kolom wajib kosong
        Ctrl-->>View: 400 Bad Request ("Nama, NIK, dan Email wajib diisi.")
        View-->>ADM: Tampilkan notifikasi error
    else NIK sudah terdaftar
        Ctrl->>Model: Participant.query.filter_by(nik=nik).first()
        Model->>DB: SELECT * FROM participants WHERE nik=?
        DB-->>Model: Data NIK ditemukan
        Ctrl-->>View: 400 Bad Request ("Peserta dengan NIK {nik} sudah terdaftar.")
        View-->>ADM: Tampilkan pesan NIK duplikat
    else Data valid
        Ctrl->>Model: Simpan Participant & AuditLog
        Model->>DB: INSERT INTO participants & audit_logs
        DB-->>Model: Commit berhasil
        Ctrl-->>View: 201 Created
        View-->>ADM: Perbarui tabel peserta
    end

    ADM->>View: Edit atau Hapus peserta
    View->>Ctrl: PUT /api/participants/<id> atau DELETE /api/participants/<id>
    Ctrl->>Model: Participant.query.get_or_404(participant_id)
    Model->>DB: UPDATE / DELETE FROM participants & INSERT audit_logs
    DB-->>Model: Commit berhasil
    Ctrl-->>View: 200 OK
    View-->>ADM: Tampilkan perubahan data
```

#### 5.5.3 SD-03: Manajemen Bank Soal (`SD-03`)

| Atribut | Keterangan |
| :--- | :--- |
| **ID Sequence Diagram** | `SD-03` |
| **Nama Sequence Diagram** | Manajemen Bank Soal |
| **ID Use Case** | `UC-03` |
| **No. Requirement** | `RF-03` |
| **Nama Class** | `QuestionBank.jsx`, `AdminQuestionBank.jsx`, `AdminQuestionForm.jsx`, `questions_bp` (`questions.py`), `Question`, `AuditLog` |
| **Deskripsi** | Menggambarkan alur pengelolaan soal ujian oleh Admin atau Super Admin, mulai dari membaca daftar soal, menambah soal pilihan ganda (A-D) maupun soal psikotes, hingga memperbarui dan menghapus soal. |

```mermaid
sequenceDiagram
    actor ADM as Admin / Super Admin
    participant View as QuestionBank.jsx / AdminQuestionForm.jsx
    participant Ctrl as questions_bp (questions.py)
    participant Model as Question / AuditLog
    participant DB as Database

    ADM->>View: Buka halaman Bank Soal
    View->>Ctrl: GET /api/questions
    Ctrl->>Model: Question.query.all()
    Model->>DB: SELECT * FROM questions
    DB-->>Model: Daftar soal
    Ctrl-->>View: 200 OK (JSON daftar soal)
    View-->>ADM: Tampilkan daftar soal

    ADM->>View: Isi form soal dan klik Simpan
    View->>Ctrl: POST /api/questions (test_id, question_text, options A-D, correct_answer)
    alt Pertanyaan atau pilihan A-D kosong
        Ctrl-->>View: 400 Bad Request ("Pertanyaan dan pilihan A-D wajib diisi.")
        View-->>ADM: Tampilkan pesan validasi form
    else Soal valid
        Ctrl->>Model: Simpan Question & AuditLog
        Model->>DB: INSERT INTO questions & audit_logs
        DB-->>Model: Commit berhasil
        Ctrl-->>View: 201 Created
        View-->>ADM: Tampilkan soal baru pada daftar
    end

    ADM->>View: Ubah atau Hapus soal
    View->>Ctrl: PUT /api/questions/<id> atau DELETE /api/questions/<id>
    Ctrl->>Model: Question.query.get_or_404(question_id)
    Model->>DB: UPDATE / DELETE FROM questions & INSERT audit_logs
    DB-->>Model: Commit berhasil
    Ctrl-->>View: 200 OK
    View-->>ADM: Perbarui tampilan bank soal
```

#### 5.5.4 SD-04: Pengaturan dan Manajemen Jenis Tes (`SD-04`)

| Atribut | Keterangan |
| :--- | :--- |
| **ID Sequence Diagram** | `SD-04` |
| **Nama Sequence Diagram** | Pengaturan dan Manajemen Jenis Tes |
| **ID Use Case** | `UC-04` |
| **No. Requirement** | `RF-04` |
| **Nama Class** | `TestManagement.jsx`, `tests_bp` (`test_settings.py`), `Test`, `AuditLog` |
| **Deskripsi** | Menggambarkan alur Admin/Super Admin dalam membuat sesi atau jenis tes baru dengan kode otomatis `TS-2026-XXX`, mengatur durasi, passing score, dan status aktif tes. |

```mermaid
sequenceDiagram
    actor ADM as Admin / Super Admin
    participant View as TestManagement.jsx
    participant Ctrl as tests_bp (test_settings.py)
    participant Model as Test / AuditLog
    participant DB as Database

    ADM->>View: Buka halaman Manajemen Tes
    View->>Ctrl: GET /api/tests
    Ctrl->>Model: Test.query.all()
    Model->>DB: SELECT * FROM tests
    DB-->>Model: Daftar jenis tes
    Ctrl-->>View: 200 OK
    View-->>ADM: Tampilkan daftar tes

    ADM->>View: Tambah jenis tes baru
    View->>Ctrl: POST /api/tests (name, duration_minutes, passing_score, dll.)
    alt Nama tes kosong
        Ctrl-->>View: 400 Bad Request ("Nama tes wajib diisi.")
        View-->>ADM: Tampilkan pesan error
    else Nama tes valid
        Ctrl->>Ctrl: Generate kode tes TS-2026-XXX
        Ctrl->>Model: Simpan Test & AuditLog
        Model->>DB: INSERT INTO tests & audit_logs
        DB-->>Model: Commit berhasil
        Ctrl-->>View: 201 Created
        View-->>ADM: Tampilkan tes baru di tabel
    end

    ADM->>View: Update atau Hapus tes
    View->>Ctrl: PUT /api/tests/<id> atau DELETE /api/tests/<id>
    Ctrl->>Model: Test.query.get_or_404(test_id)
    Model->>DB: UPDATE / DELETE FROM tests & INSERT audit_logs
    DB-->>Model: Commit berhasil
    Ctrl-->>View: 200 OK
    View-->>ADM: Perbarui daftar tes
```

#### 5.5.5 SD-05: Manajemen Kategori Penilaian (`SD-05`)

| Atribut | Keterangan |
| :--- | :--- |
| **ID Sequence Diagram** | `SD-05` |
| **Nama Sequence Diagram** | Manajemen Kategori Penilaian |
| **ID Use Case** | `UC-05` |
| **No. Requirement** | `RF-05` |
| **Nama Class** | `CategoryManagement.jsx`, `categories_bp` (`categories.py`), `ScoreCategory`, `AuditLog` |
| **Deskripsi** | Menggambarkan alur Super Admin/Admin dalam mengelola rentang nilai dan kategori penilaian kelulusan (`score_categories`). |

```mermaid
sequenceDiagram
    actor SA as Super Admin / Admin
    participant View as CategoryManagement.jsx
    participant Ctrl as categories_bp (categories.py)
    participant Model as ScoreCategory / AuditLog
    participant DB as Database

    SA->>View: Buka halaman Kategori Penilaian
    View->>Ctrl: GET /api/categories
    Ctrl->>Model: ScoreCategory.query.all()
    Model->>DB: SELECT * FROM score_categories
    DB-->>Model: Daftar kategori nilai
    Ctrl-->>View: 200 OK
    View-->>SA: Tampilkan tabel kategori nilai

    SA->>View: Tambah kategori nilai baru
    View->>Ctrl: POST /api/categories (name, min_score, max_score, status, color)
    alt Ada kolom wajib kategori kosong
        Ctrl-->>View: 400 Bad Request ("Semua kolom kategori wajib diisi.")
        View-->>SA: Tampilkan peringatan validasi
    else Data kategori lengkap
        Ctrl->>Model: Simpan ScoreCategory & AuditLog
        Model->>DB: INSERT INTO score_categories & audit_logs
        DB-->>Model: Commit berhasil
        Ctrl-->>View: 201 Created
        View-->>SA: Tampilkan kategori baru
    end

    SA->>View: Edit atau Hapus kategori
    View->>Ctrl: PUT /api/categories/<id> atau DELETE /api/categories/<id>
    Ctrl->>Model: ScoreCategory.query.get_or_404(cat_id)
    Model->>DB: UPDATE / DELETE FROM score_categories & INSERT audit_logs
    DB-->>Model: Commit berhasil
    Ctrl-->>View: 200 OK
    View-->>SA: Perbarui daftar kategori
```

#### 5.5.6 SD-06: Monitoring Dashboard, Hasil Tes, Audit Log, dan Pengaturan Sistem (`SD-06`)

| Atribut | Keterangan |
| :--- | :--- |
| **ID Sequence Diagram** | `SD-06` |
| **Nama Sequence Diagram** | Monitoring Dashboard, Hasil Tes, Audit Log, dan Pengaturan Sistem |
| **ID Use Case** | `UC-06` |
| **No. Requirement** | `RF-06` |
| **Nama Class** | `SuperAdminDashboard.jsx`, `AdminDashboard.jsx`, `ResultManagement.jsx`, `AuditLog.jsx`, `SystemSettings.jsx`, `dashboard_bp`, `results_bp`, `audit_bp`, `settings_bp` |
| **Deskripsi** | Menggambarkan alur pemantauan statistik dashboard oleh Super Admin dan Admin, pemeriksaan detail hasil ujian peserta, peninjauan log audit aktivitas, serta pembaruan pengaturan global sistem. |

```mermaid
sequenceDiagram
    actor ADM as Super Admin / Admin
    participant View as Dashboard / Result / AuditLog / Settings
    participant Ctrl as dashboard_bp / results_bp / audit_bp / settings_bp
    participant Model as TestResult / AuditLog / SystemSetting
    participant DB as Database

    ADM->>View: Buka Dashboard
    alt Role Super Admin
        View->>Ctrl: GET /api/dashboard/superadmin
        Ctrl->>Model: Query statistik global (Admin, Participant, TestResult, Test)
    else Role Admin
        View->>Ctrl: GET /api/dashboard/admin
        Ctrl->>Model: Query statistik operasional (Participant, TestResult, Question)
    end
    Model->>DB: SELECT agregasi statistik
    DB-->>Model: Hasil agregasi
    Ctrl-->>View: 200 OK (JSON statistik)
    View-->>ADM: Tampilkan kartu & grafik statistik

    ADM->>View: Buka Hasil Ujian / Detail Hasil
    View->>Ctrl: GET /api/results atau GET /api/results/<result_id>
    Ctrl->>Model: Query TestResult & ParticipantAnswer
    Model->>DB: SELECT * FROM test_results JOIN participant_answers
    DB-->>Model: Data hasil & rincian jawaban
    Ctrl-->>View: 200 OK
    View-->>ADM: Tampilkan hasil dan detail jawaban

    ADM->>View: Buka Log Audit / Pengaturan Sistem
    View->>Ctrl: GET /api/audit-logs atau GET/PUT /api/settings
    Ctrl->>Model: Query AuditLog atau Update SystemSetting
    Model->>DB: SELECT audit_logs / UPDATE system_settings
    DB-->>Model: Data atau konfirmasi commit
    Ctrl-->>View: 200 OK
    View-->>ADM: Tampilkan log audit atau simpan pengaturan
```

#### 5.5.7 SD-07: Autentikasi Multi-Role dan Registrasi Peserta (`SD-07`)

| Atribut | Keterangan |
| :--- | :--- |
| **ID Sequence Diagram** | `SD-07` |
| **Nama Sequence Diagram** | Autentikasi Multi-Role dan Registrasi Peserta |
| **ID Use Case** | `UC-07` |
| **No. Requirement** | `RF-07` |
| **Nama Class** | `ParticipantLogin.jsx`, `AdminLogin.jsx`, `SuperAdminLogin.jsx`, `participants_bp` (`participants.py`), `auth_bp` (`auth.py`), `Participant`, `Admin`, `AuditLog` |
| **Deskripsi** | Menggambarkan proses registrasi peserta baru, login peserta menggunakan NIK dan nama lengkap, serta login Admin dan Super Admin menggunakan email, password, dan verifikasi token JWT HS256. |

```mermaid
sequenceDiagram
    actor USR as Peserta / Admin / Super Admin
    participant View as ParticipantLogin / AdminLogin / SuperAdminLogin
    participant Ctrl as participants_bp / auth_bp
    participant Model as Participant / Admin / AuditLog
    participant DB as Database

    alt Registrasi Peserta Baru
        USR->>View: Isi form registrasi peserta
        View->>Ctrl: POST /api/participants/register
        Ctrl->>Model: Cek duplikasi NIK di Participant
        Model->>DB: SELECT * FROM participants WHERE nik=?
        alt NIK sudah terdaftar
            DB-->>Model: Record ditemukan
            Ctrl-->>View: 400 Bad Request
            View-->>USR: Tampilkan pesan NIK sudah digunakan
        else NIK belum ada
            Ctrl->>Model: Simpan Participant baru
            Model->>DB: INSERT INTO participants
            DB-->>Model: Commit berhasil
            Ctrl-->>View: 201 Created
            View-->>USR: Arahkan ke halaman login/dashboard peserta
        end
    else Login Peserta
        USR->>View: Masukkan NIK & Nama
        View->>Ctrl: POST /api/participants/login
        Ctrl->>Model: Cari Participant berdasarkan NIK
        Model->>DB: SELECT * FROM participants WHERE nik=?
        alt Peserta tidak ditemukan atau nama tidak cocok
            Ctrl-->>View: 401/404 Error
            View-->>USR: Tampilkan pesan login gagal
        else Cocok
            Ctrl-->>View: 200 OK (Data sesi peserta)
            View-->>USR: Masuk ke Dashboard Peserta
        end
    else Login Admin / Super Admin
        USR->>View: Masukkan email & password
        View->>Ctrl: POST /api/auth/login (email, password, expected_role)
        Ctrl->>Model: Admin.query.filter_by(email=email).first()
        Model->>DB: SELECT * FROM admins WHERE email=?
        alt Password salah (admin.check_password gagal)
            Ctrl-->>View: 401 Unauthorized
            View-->>USR: Tampilkan pesan kredensial salah
        else Status akun != 'Aktif'
            Ctrl-->>View: 403 Forbidden
            View-->>USR: Tampilkan pesan akun nonaktif
        else Role tidak sesuai expected_role
            Ctrl-->>View: 403 Forbidden
            View-->>USR: Tampilkan pesan akses role ditolak
        else Autentikasi berhasil
            Ctrl->>Ctrl: Generate token JWT HS256
            Ctrl->>Model: Catat AuditLog login berhasil
            Model->>DB: INSERT INTO audit_logs
            Ctrl-->>View: 200 OK (JWT token & profil admin)
            View-->>USR: Masuk ke Dashboard Admin / Super Admin
        end
    end
```

#### 5.5.8 SD-08: Portal Dashboard, Pusat Tes, dan Profil Peserta (`SD-08`)

| Atribut | Keterangan |
| :--- | :--- |
| **ID Sequence Diagram** | `SD-08` |
| **Nama Sequence Diagram** | Portal Dashboard, Pusat Tes, dan Profil Peserta |
| **ID Use Case** | `UC-08` |
| **No. Requirement** | `RF-08` |
| **Nama Class** | `ParticipantDashboard.jsx`, `ParticipantTestCenter.jsx`, `ParticipantProfile.jsx`, `InstructionPage.jsx`, `participants_bp`, `tests_bp`, `Participant`, `Test` |
| **Deskripsi** | Menggambarkan alur peserta dalam melihat ringkasan progres ujian pada dashboard, memilih paket tes yang tersedia, membaca instruksi sebelum memulai ujian, serta memperbarui data profil peserta. |

```mermaid
sequenceDiagram
    actor PST as Peserta
    participant View as ParticipantDashboard / TestCenter / Profile / InstructionPage
    participant Ctrl as participants_bp / tests_bp
    participant Model as Participant / Test
    participant DB as Database

    PST->>View: Buka Dashboard / Pusat Tes Peserta
    View->>Ctrl: GET /api/participants/<participant_id>/summary
    Ctrl->>Model: Query ringkasan status & riwayat tes peserta
    Model->>DB: SELECT participants & test_results
    DB-->>Model: Data ringkasan peserta
    Ctrl-->>View: 200 OK
    View-->>PST: Tampilkan progres dan daftar paket tes

    PST->>View: Pilih tes dan buka halaman instruksi
    View->>Ctrl: GET /api/tests/<test_id>
    Ctrl->>Model: Test.query.get_or_404(test_id)
    Model->>DB: SELECT * FROM tests WHERE id=?
    DB-->>Model: Detail instruksi & durasi tes
    Ctrl-->>View: 200 OK
    View-->>PST: Tampilkan instruksi dan tombol Mulai Ujian

    PST->>View: Ubah dan simpan Profil Peserta
    View->>Ctrl: PUT /api/participants/<participant_id>
    alt Input tidak valid
        Ctrl-->>View: 400 Bad Request
        View-->>PST: Tampilkan pesan error validasi
    else Valid
        Ctrl->>Model: Update field Participant
        Model->>DB: UPDATE participants SET ... WHERE id=?
        DB-->>Model: Commit berhasil
        Ctrl-->>View: 200 OK
        View-->>PST: Tampilkan notifikasi profil diperbarui
    end
```

#### 5.5.9 SD-09: Pelaksanaan Ujian dan Penilaian Otomatis (`SD-09`)

| Atribut | Keterangan |
| :--- | :--- |
| **ID Sequence Diagram** | `SD-09` |
| **Nama Sequence Diagram** | Pelaksanaan Ujian dan Penilaian Otomatis |
| **ID Use Case** | `UC-09` |
| **No. Requirement** | `RF-09` |
| **Nama Class** | `TestPage.jsx`, `ResultPage.jsx`, `tests_bp` (`test_settings.py`), `results_bp` (`results.py`), `Question`, `ParticipantAnswer`, `TestResult`, `Participant`, `ScoreCategory`, `AuditLog` |
| **Deskripsi** | Menggambarkan alur peserta dalam mengambil soal ujian tanpa kunci jawaban (`include_answer=False`), mengirimkan jawaban, hingga proses penilaian otomatis di Back-End (Big Five Likert untuk `TEST-PSI` maupun persentase nilai vs `passing_score` dan `score_categories` untuk `TEST-PEN`/`TEST-BW`). |

```mermaid
sequenceDiagram
    actor PST as Peserta
    participant View as TestPage.jsx / ResultPage.jsx
    participant Ctrl as tests_bp / results_bp
    participant Model as Question / TestResult / ParticipantAnswer / Participant / AuditLog
    participant DB as Database

    PST->>View: Mulai pengerjaan ujian
    View->>Ctrl: GET /api/tests/<test_id>/questions
    Ctrl->>Model: Question.query.filter_by(test_id=test_id) (include_answer=False)
    Model->>DB: SELECT * FROM questions WHERE test_id=?
    DB-->>Model: Daftar soal tanpa kunci jawaban
    Ctrl-->>View: 200 OK (Soal ujian)
    View-->>PST: Tampilkan soal dan timer ujian

    PST->>View: Selesaikan dan kirim jawaban ujian
    View->>Ctrl: POST /api/results/submit (participant_id, test_id, answers)
    alt Data participant_id atau test_id tidak valid
        Ctrl-->>View: 400/404 Error
        View-->>PST: Tampilkan pesan gagal kirim jawaban
    else Payload valid
        alt Kode tes adalah TEST-PSI
            Ctrl->>Ctrl: Hitung skor dimensi Big Five Likert
        else Kode tes adalah TEST-PEN atau TEST-BW
            Ctrl->>Ctrl: Hitung persentase benar vs passing_score & score_categories
        end
        Ctrl->>Model: Simpan ParticipantAnswer & TestResult
        Ctrl->>Model: Update status Participant & catat AuditLog
        Model->>DB: INSERT participant_answers, test_results, audit_logs & UPDATE participants
        DB-->>Model: Commit berhasil
        Ctrl-->>View: 201 Created (Skor, status kelulusan, detail hasil)
        View-->>PST: Arahkan ke ResultPage.jsx dan tampilkan hasil
    end
```

#### 5.5.10 SD-10: Alur Seleksi Legacy FastAPI dan Ekspor Excel (`SD-10`)

| Atribut | Keterangan |
| :--- | :--- |
| **ID Sequence Diagram** | `SD-10` |
| **Nama Sequence Diagram** | Alur Seleksi Legacy FastAPI dan Ekspor Excel |
| **ID Use Case** | `UC-10` |
| **No. Requirement** | `RF-10` |
| **Nama Class** | `TesDasar.jsx`, `TesPenalaran.jsx`, `AdminDashboard.jsx` (Vite), `main.py` (FastAPI), `Peserta` (`ujian_seleksi.db`) |
| **Deskripsi** | Menggambarkan alur aplikasi legacy berbasis FastAPI dan SQLite `ujian_seleksi.db` untuk pengiriman Tes 1 (`submit_tes1`), Tes 2 (`submit_tes2` dengan ambang batas kelulusan `>= 80`), pengambilan data peserta, serta ekspor laporan ke format Excel. |

```mermaid
sequenceDiagram
    actor USR as Peserta / Admin (Vite)
    participant View as TesDasar.jsx / TesPenalaran.jsx / AdminDashboard.jsx
    participant Ctrl as main.py (FastAPI)
    participant Model as Peserta (SQLAlchemy)
    participant DB as ujian_seleksi.db (SQLite)

    USR->>View: Submit jawaban Tes 1 (Tes Dasar)
    View->>Ctrl: POST /api/submit-tes1
    Ctrl->>Model: Simpan data & skor Tes 1 ke Peserta
    Model->>DB: INSERT/UPDATE tabel peserta
    DB-->>Model: Commit berhasil
    Ctrl-->>View: 200 OK
    View-->>USR: Lanjut ke tahap Tes 2

    USR->>View: Submit jawaban Tes 2 (Tes Penalaran)
    View->>Ctrl: POST /api/submit-tes2
    Ctrl->>Ctrl: Evaluasi skor (status = LULUS jika skor >= 80)
    Ctrl->>Model: Update nilai Tes 2 & status kelulusan Peserta
    Model->>DB: UPDATE tabel peserta
    DB-->>Model: Commit berhasil
    Ctrl-->>View: 200 OK (Skor & status kelulusan)
    View-->>USR: Tampilkan hasil seleksi

    USR->>View: Lihat rekap peserta atau klik Ekspor Excel
    alt Lihat Daftar Peserta
        View->>Ctrl: GET /api/peserta
        Ctrl->>Model: Query seluruh record Peserta
        Model->>DB: SELECT * FROM peserta
        DB-->>Model: Daftar peserta
        Ctrl-->>View: 200 OK (JSON peserta)
    else Ekspor Excel
        View->>Ctrl: GET /api/export-excel
        Ctrl->>Model: Query seluruh record Peserta
        Model->>DB: SELECT * FROM peserta
        DB-->>Model: Daftar peserta
        Ctrl->>Ctrl: Generate file Excel dari data peserta
        Ctrl-->>View: 200 OK (File .xlsx stream)
        View-->>USR: Unduh file laporan Excel
    end
```

---

## 6. Kebutuhan Antarmuka Eksternal

Bab ini menjelaskan spesifikasi antarmuka eksternal yang dibutuhkan oleh **Sistem Paperless Berbasis Web** agar dapat berinteraksi secara optimal dengan pengguna akhir, perangkat keras, perangkat lunak pendukung, serta protokol komunikasi jaringan berdasarkan konfigurasi nyata di dalam kode sumber.

### 6.1 User Interfaces

Antarmuka pengguna (*Frontend*) dibangun sebagai *Single Page Application* (SPA) berbasis **React.js** (`frontend/src/App.js` dengan `react-router-dom`) dan modul lembar kerja Vite (`frontend/src/App.jsx`). Seluruh layar dibagi ke dalam tiga kelompok akses berikut:

#### 6.1.1 Halaman Publik / Autentikasi

| No | Nama Halaman | URL Route & File Komponen | Komponen UI Utama | Placeholder Tangkapan Layar |
| :-: | :--- | :--- | :--- | :--- |
| 1 | **Redirect Halaman Utama** | `/` (`App.js`) | Komponen `<Navigate to="/participant/login" replace />` untuk mengarahkan pengunjung langsung ke portal login pelamar. | `[SCREENSHOT: Redirect Halaman Utama - /]` |
| 2 | **Login & Registrasi Pelamar** | `/participant/login` (`ParticipantLogin.jsx`) | Kartu login dual-tab (Masuk dengan NIK + Email/Password dan Daftar Pelamar Baru), input NIK 16 digit, input Email, input PIN/Password, tombol submit, dan tautan navigasi. | `[SCREENSHOT: Login Pelamar - /participant/login]` |
| 3 | **Formulir Registrasi Pelamar** | `/participant/register` (`ParticipantForm.jsx`) | Formulir biodata lengkap pelamar (Nama, NIK 16 digit, Email, No. HP/WhatsApp, Pendidikan, PIN/Password opsional, penempatan tetap `Departemen Cutting`), serta tombol simpan dan lanjut instruksi. | `[SCREENSHOT: Formulir Registrasi Pelamar - /participant/register]` |
| 4 | **Login Admin HRD** | `/admin/login` (`AdminLogin.jsx`) | Kartu formulir autentikasi Admin berisi input `email`, input `password`, tombol tampil/sembunyikan kata sandi, indikator loading, dan alert error kredensial. | `[SCREENSHOT: Login Admin HRD - /admin/login]` |
| 5 | **Login Super Admin** | `/superadmin/login` (`SuperAdminLogin.jsx`) | Kartu formulir autentikasi khusus Super Admin berisi input `email`, input `password`, validasi role `'Super Admin'`, dan pesan error otorisasi. | `[SCREENSHOT: Login Super Admin - /superadmin/login]` |

#### 6.1.2 Halaman User Terautentikasi (Portal Pelamar & Lembar Ujian)

| No | Nama Halaman | URL Route & File Komponen | Komponen UI Utama | Placeholder Tangkapan Layar |
| :-: | :--- | :--- | :--- | :--- |
| 1 | **Dasbor Pelamar** | `/participant/dashboard` (`ParticipantDashboard.jsx` dalam `ParticipantLayout.jsx`) | Sidebar navigasi portal pelamar, kartu sambutan identitas pelamar, ringkasan status progres ujian, dan pintasan ke Pusat Ujian. | `[SCREENSHOT: Dasbor Pelamar - /participant/dashboard]` |
| 2 | **Pusat Ujian Pelamar** | `/participant/tests` (`ParticipantTestCenter.jsx`) | Daftar kartu paket tes aktif (`TEST-PEN`, `TEST-PSI`, `TEST-BW`), badge status pengerjaan, durasi, passing score, dan tombol Mulai/Lanjutkan Ujian. | `[SCREENSHOT: Pusat Ujian Pelamar - /participant/tests]` |
| 3 | **Hasil & Evaluasi Pelamar** | `/participant/results` (`ParticipantResult.jsx`) | Tabel dan kartu riwayat skor seluruh tes yang telah diselesaikan pelamar beserta status kelulusan (`Lulus` / `Tidak Lulus` / profil kepribadian). | `[SCREENSHOT: Riwayat Hasil Pelamar - /participant/results]` |
| 4 | **Profil Pelamar** | `/participant/profile` (`ParticipantProfile.jsx`) | Formulir pembaruan data diri pelamar (Nama, Email, No. HP, Pendidikan, Password/PIN) dengan tombol Simpan Perubahan dan notifikasi sukses/gagal. | `[SCREENSHOT: Profil Pelamar - /participant/profile]` |
| 5 | **Halaman Instruksi Ujian** | `/participant/instruction` (`InstructionPage.jsx`) | Ringkasan tata tertib pengerjaan tes, informasi jumlah soal, batas waktu pengerjaan, dan tombol Konfirmasi Mulai Tes. | `[SCREENSHOT: Instruksi Ujian - /participant/instruction]` |
| 6 | **Halaman Pengerjaan Ujian** | `/participant/test` (`TestPage.jsx`) | Header timer hitung mundur otomatis, panel nomor navigasi soal, area teks soal dan gambar pelat Ishihara (`/static/ishihara/`), pilihan jawaban A–D/Likert A–E, dan tombol Kumpulkan Jawaban. | `[SCREENSHOT: Halaman Pengerjaan Ujian - /participant/test]` |
| 7 | **Halaman Hasil Ujian** | `/participant/result` (`ResultPage.jsx`) | Kartu skor akhir, badge kategori nilai/kelulusan, grafik/rincian 5 dimensi *Big Five* (khusus `TEST-PSI`), dan tombol kembali ke Dasbor Pelamar. | `[SCREENSHOT: Hasil Ujian - /participant/result]` |
| 8 | **Lembar Kerja Tes Dasar & Tes Penalaran (Vite)** | Mode `"ujian"` (`App.jsx` -> `TesDasar.jsx` & `TesPenalaran.jsx`) | Formulir identitas pelamar bilingual Indonesia–Mandarin (`Stella Cutting`), lembar tes dasar (step 1), lembar 36 soal matriks gambar pola (`/assets/penalaran/`, step 2), dan ringkasan hasil akhir (step 3). | `[SCREENSHOT: Lembar Kerja Seleksi Vite - / (viewMode: ujian)]` |

#### 6.1.3 Halaman Admin & Super Admin

| No | Nama Halaman | URL Route & File Komponen | Komponen UI Utama | Placeholder Tangkapan Layar |
| :-: | :--- | :--- | :--- | :--- |
| 1 | **Dasbor Admin HRD** | `/admin/dashboard` (`AdminDashboard.jsx` dalam `AdminLayout.jsx`) | Sidebar menu Admin, kartu metrik ringkas (total peserta, jumlah soal, hasil tes terbaru), dan daftar aktivitas terkini. | `[SCREENSHOT: Dasbor Admin HRD - /admin/dashboard]` |
| 2 | **Kelola Peserta (Admin)** | `/admin/participant` (`AdminParticipantManagement.jsx`) | Kolom pencarian, tabel daftar pelamar, modal tambah/edit peserta, dan tombol hapus data peserta. | `[SCREENSHOT: Kelola Peserta Admin - /admin/participant]` |
| 3 | **Manajemen Admin (Portal Admin)** | `/admin/management` (`AdminManagement.jsx`) | Tabel daftar akun pengelola operasional dan kontrol status tampilan admin. | `[SCREENSHOT: Manajemen Admin - /admin/management]` |
| 4 | **Bank Soal (Admin)** | `/admin/questions` (`AdminQuestionBank.jsx`) | Filter berdasarkan paket tes/kategori, tabel daftar soal, tombol Tambah Soal, Edit, dan Hapus Soal. | `[SCREENSHOT: Bank Soal Admin - /admin/questions]` |
| 5 | **Form Tambah/Edit Soal (Admin)** | `/admin/questions/form` (`AdminQuestionForm.jsx`) | Formulir input teks soal, pilihan A–D (atau E), kunci jawaban, pembahasan, dan unggah/path gambar soal. | `[SCREENSHOT: Form Soal Admin - /admin/questions/form]` |
| 6 | **Pengelolaan Tes (Admin)** | `/admin/tests` (`admin/TestManagement.jsx`) | Tabel paket tes (`TEST-PEN`, `TEST-PSI`, `TEST-BW`, `TS-2026-XXX`), form pengaturan durasi, passing score, dan toggle status aktif. | `[SCREENSHOT: Pengelolaan Tes Admin - /admin/tests]` |
| 7 | **Hasil Tes (Admin)** | `/admin/results` (`admin/ResultManagement.jsx`) | Filter paket tes dan status kelulusan, tabel nilai peserta, dan modal rincian jawaban per butir soal. | `[SCREENSHOT: Hasil Tes Admin - /admin/results]` |
| 8 | **Dasbor Super Admin** | `/superadmin/dashboard` (`SuperAdminDashboard.jsx` dalam `SuperAdminLayout.jsx`) | Sidebar lengkap Super Admin, kartu statistik global (Admin, Peserta, Paket Tes, Hasil Ujian), dan ringkasan sistem. | `[SCREENSHOT: Dasbor Super Admin - /superadmin/dashboard]` |
| 9 | **Kelola Admin (Super Admin)** | `/superadmin/admin` (`superadmin/AdminManagement.jsx`) | Tabel akun Admin/Super Admin, modal tambah/ubah admin, tombol toggle status `Aktif`/`Nonaktif`, dan tombol hapus admin. | `[SCREENSHOT: Kelola Admin Super Admin - /superadmin/admin]` |
| 10 | **Kelola Peserta (Super Admin)** | `/superadmin/participant` (`ParticipantManagement.jsx`) | Tabel lengkap data pelamar, pencarian NIK/Nama, modal tambah/edit peserta, dan tombol hapus. | `[SCREENSHOT: Kelola Peserta Super Admin - /superadmin/participant]` |
| 11 | **Bank Soal (Super Admin)** | `/superadmin/questions` (`QuestionBank.jsx`) | Pencarian dan filter soal per tes, tabel bank soal, serta modal CRUD soal ujian. | `[SCREENSHOT: Bank Soal Super Admin - /superadmin/questions]` |
| 12 | **Pengelolaan Tes (Super Admin)** | `/superadmin/tests` (`superadmin/TestManagement.jsx`) | Tabel manajemen paket tes, modal buat tes baru dengan generator kode `TS-2026-XXX`, edit durasi/passing score, dan hapus tes. | `[SCREENSHOT: Pengelolaan Tes Super Admin - /superadmin/tests]` |
| 13 | **Kategori Nilai** | `/superadmin/categories` (`CategoryManagement.jsx`) | Tabel rentang nilai (`min_score`–`max_score`), label status kelulusan, badge warna kategori, dan modal CRUD kategori. | `[SCREENSHOT: Kategori Nilai - /superadmin/categories]` |
| 14 | **Hasil Tes (Super Admin)** | `/superadmin/results` (`superadmin/ResultManagement.jsx`) | Rekap seluruh hasil tes peserta, filter status/tes, dan modal detail jawaban peserta. | `[SCREENSHOT: Hasil Tes Super Admin - /superadmin/results]` |
| 15 | **Audit Log** | `/superadmin/audit-log` (`AuditLog.jsx`) | Tabel riwayat aktivitas sistem (aktor, aksi, target, waktu, IP/detail) secara kronologis terbaru. | `[SCREENSHOT: Audit Log - /superadmin/audit-log]` |
| 16 | **Profil Super Admin** | `/superadmin/profile` (`SuperAdminProfile.jsx`) | Formulir informasi profil akun Super Admin yang sedang login dan pembaruan nama/email/password. | `[SCREENSHOT: Profil Super Admin - /superadmin/profile]` |
| 17 | **Pengaturan Sistem** | `/superadmin/settings` (`SystemSettings.jsx`) | Formulir konfigurasi global aplikasi (`system_settings`) seperti nama sistem, aturan ujian, dan parameter operasional lainnya. | `[SCREENSHOT: Pengaturan Sistem - /superadmin/settings]` |
| 18 | **Dasbor Admin Lembar Kerja (Vite)** | Mode `"admin"` (`App.jsx` -> `AdminDashboard.jsx`) | Tabel rekap nilai Tes 1 dan Tes 2 peserta dari `ujian_seleksi.db` serta tombol **Export Excel** (`.xlsx`). | `[SCREENSHOT: Dasbor Admin Vite - / (viewMode: admin)]` |

---

### 6.2 Hardware Interface

Berikut spesifikasi perangkat keras minimal yang dibutuhkan untuk menjalankan sistem secara stabil pada lingkungan produksi maupun lokal:

| Sisi Sistem | Komponen | Spesifikasi Minimal |
| :--- | :--- | :--- |
| **Klien (Desktop / Laptop)** | Prosesor | Dual-Core 1.6 GHz atau lebih tinggi |
| | RAM | Minimal 2 GB (disarankan 4 GB) |
| | Layar | Resolusi minimal 1280 × 720 piksel (mendukung tampilan gambar pelat Ishihara dan matriks pola dengan jelas) |
| | Jaringan | Koneksi internet/LAN stabil minimal 1 Mbps |
| **Klien (Mobile / Tablet)** | Perangkat | Smartphone/Tablet Android atau iOS modern dengan layar minimal 5.5 inci |
| | RAM | Minimal 2 GB |
| **Server (Backend & Database)** | Prosesor | 1 vCPU (disarankan 2 vCPU untuk eksekusi bersamaan saat ujian serentak) |
| | RAM | Minimal 1 GB (disarankan 2 GB untuk menjalankan Gunicorn/Flask + MySQL) |
| | Penyimpanan | Minimal 5 GB SSD untuk kode aplikasi, aset gambar statis (`ishihara/`, `penalaran/`), direktori `uploads/`, dan basis data |

---

### 6.3 Software Interface

Sistem berinteraksi dengan komponen perangkat lunak dan pustaka berikut sesuai berkas `frontend/package.json`, `backend/requirements.txt`, `backend/config.py`, dan `backend/main.py`:

| Komponen | Perangkat Lunak / Library & Versi | Peran & Keterhubungan |
| :--- | :--- | :--- |
| **Web Browser Klien** | Google Chrome, Mozilla Firefox, Microsoft Edge, atau Safari versi terbaru | Menjalankan aplikasi SPA React (`react` `^19.2.8`, `react-dom` `^19.2.8`, `react-router-dom` `^7.18.2`) dengan dukungan Fetch API dan `sessionStorage`. |
| **Build Tool & Bundler FE** | `react-scripts` `5.0.1` (CRA) dan `vite` `^8.4.0` (`@vitejs/plugin-react` `^6.3.0`) | Mengkompilasi dan menyajikan antarmuka React untuk portal utama maupun modul lembar kerja ujian. |
| **Runtime & Framework BE** | Python 3.x dengan **Flask** (`>=3.0.0`), **Werkzeug** (`>=3.0.0`), **Gunicorn** (`>=21.2.0`), serta **FastAPI** + `uvicorn` + `pandas` | Menyediakan REST API portal utama (`backend/app.py`) dan layanan seleksi lembar kerja + ekspor Excel (`backend/main.py`). |
| **ORM & Driver Database** | **Flask-SQLAlchemy** (`>=3.1.1`), **SQLAlchemy**, dan **PyMySQL** (`>=1.1.0`) | Memetakan model Python ke tabel relasional serta mengelola koneksi pool (`pool_recycle: 280`, `pool_pre_ping: True`). |
| **Database Management System** | **MySQL / MariaDB** (`paperless_db` dengan `utf8mb4`) dan **SQLite** (`ujian_seleksi.db`) | Menyimpan data master, akun admin, peserta, soal, jawaban, hasil tes, kategori nilai, pengaturan sistem, dan log audit. |
| **Keamanan & Utilitas BE** | `Flask-Cors` (`>=4.0.0`), `python-dotenv` (`>=1.0.0`), `cryptography` (`>=41.0.0`), `Pillow` (`>=10.0.0`) | Mengatur kebijakan CORS, memuat variabel `.env`, enkripsi/hashing, serta pemrosesan gambar soal. |
| **Layanan Eksternal Pihak Ketiga** | Tidak ada (*Self-Contained*) | Aplikasi tidak bergantung pada API pihak ketiga (peta, *payment gateway*, atau penyimpanan cloud eksternal); seluruh aset gambar (`backend/static/ishihara/`, `frontend/public/assets/penalaran/`) dan berkas unggahan (`uploads/`) dilayani langsung oleh server lokal/aplikasi. |

---

### 6.4 Communication Interface

Komunikasi data antara Front-End, Back-End, dan Database menggunakan spesifikasi protokol berikut:

1. **Protokol Transportasi:** Menggunakan **HTTP** pada lingkungan pengembangan lokal dan **HTTPS** (TLS) pada lingkungan produksi.
2. **Format Pertukaran Data:**
   - Komunikasi API standar menggunakan **JSON** dengan header `Content-Type: application/json`.
   - Endpoint ekspor laporan FastAPI (`/api/export-excel`) mengembalikan aliran biner file spreadsheet Excel (`.xlsx`).
   - Pengambilan aset gambar soal dan pelat buta warna menggunakan permintaan HTTP `GET` statis (`/static/ishihara/<filename>`).
3. **Header Autentikasi & Otorisasi:**
   - Pada `frontend/src/services/api.js`, setiap permintaan menyertakan header `Authorization: Bearer <token>` (diambil dari `sessionStorage`) dan `X-Admin-Id: <id>` apabila pengguna yang masuk memiliki data sesi admin pada `sessionStorage.getItem('currentUser')`.
   - Token JWT pada Back-End ditandatangani menggunakan algoritma **HMAC-SHA256 (`HS256`)** berbasis `SECRET_KEY`.
4. **Pengaturan CORS:**
   - Dikonfigurasi melalui `flask-cors` pada `backend/app.py` (berbasis variabel `CORS_ORIGINS` di `.env`) yang mengizinkan metode `GET`, `POST`, `PUT`, `PATCH`, `DELETE`, `OPTIONS` dan header `Content-Type`, `Authorization`, `X-Admin-Id`.
   - Pada modul FastAPI (`backend/main.py`), CORS diatur melalui `CORSMiddleware`.
5. **Port Jaringan Default:**
   - Front-End React (CRA): Port `3000` (`http://localhost:3000`).
   - Front-End Vite: Port `5173` (`http://localhost:5173`).
   - Back-End Flask: Port `5000` (`http://localhost:5000`, dapat diubah via env `PORT`).
   - Back-End FastAPI: Port `8000` (`http://localhost:8000`).
   - Database MySQL: Port `3306` (`localhost:3306`).

---

## 7. Pengujian Sistem (Testing)

Bab ini mendokumentasikan skenario pengujian perangkat lunak untuk memverifikasi bahwa seluruh fungsi, validasi input, penanganan error, dan algoritma bisnis pada **Sistem Paperless Berbasis Web** berjalan sesuai dengan spesifikasi kode sumber.

### 7.1 Pengujian Fungsional (Black-Box Testing)

Pengujian *Black-Box* dilakukan pada antarmuka Front-End dan endpoint Back-End dengan menguji skenario positif (sukses) maupun skenario negatif (input kosong, format salah, duplikasi data, dan penolakan hak akses).

| No. | Test Scenario | Test Case | Test Step | Hasil yang Diharapkan | Status | Bukti Gambar |
| :-: | :--- | :--- | :--- | :--- | :-: | :--- |
| 1 | Login Admin / Super Admin | Login berhasil dengan kredensial valid dan role sesuai (`POST /api/auth/login`) | 1. Buka `/admin/login` atau `/superadmin/login`.<br>2. Isi `email` dan `password` yang valid.<br>3. Klik tombol Masuk. | Sistem mengembalikan HTTP `200 OK` dengan pesan `"Login berhasil."`, token JWT `HS256`, mencatat `AuditLog`, dan mengarahkan ke Dashboard. | Pass | `[SCREENSHOT: Login Admin/SuperAdmin Sukses]` |
| 2 | Login Admin / Super Admin | Input `email` atau `password` kosong (Negatif) | 1. Buka halaman login admin.<br>2. Kosongkan salah satu atau kedua field.<br>3. Klik tombol Masuk. | Sistem mengembalikan HTTP `400 Bad Request` dengan pesan `"Email dan password harus diisi."` dan login ditolak. | Pass | `[SCREENSHOT: Error Email/Password Kosong]` |
| 3 | Login Admin / Super Admin | Email atau password salah (Negatif) | 1. Masukkan `email` yang tidak terdaftar atau `password` yang salah.<br>2. Klik tombol Masuk. | Sistem mengembalikan HTTP `401 Unauthorized` dengan pesan `"Email atau password salah."`. | Pass | `[SCREENSHOT: Error Kredensial Salah]` |
| 4 | Login Admin / Super Admin | Akun berstatus `Nonaktif` (Negatif) | 1. Masukkan kredensial akun admin dengan `status != 'Aktif'`.<br>2. Klik tombol Masuk. | Sistem mengembalikan HTTP `403 Forbidden` dengan pesan `"Akun Anda sedang dinonaktifkan. Hubungi Super Admin."`. | Pass | `[SCREENSHOT: Error Akun Nonaktif]` |
| 5 | Login Admin / Super Admin | Login ke portal yang tidak sesuai role (Negatif) | 1. Gunakan akun `Admin` untuk login pada `/superadmin/login` (`expected_role='Super Admin'`).<br>2. Klik tombol Masuk. | Sistem mengembalikan HTTP `403 Forbidden` dengan pesan `"Akun ini tidak memiliki hak akses sebagai Super Admin."`. | Pass | `[SCREENSHOT: Error Role Tidak Sesuai]` |
| 6 | Registrasi Pelamar Baru | Registrasi berhasil dengan data lengkap (`POST /api/participants/register`) | 1. Buka `/participant/register` atau tab Daftar di `/participant/login`.<br>2. Isi Nama, NIK 16 digit, Email, dan No. HP/WhatsApp.<br>3. Klik Daftar. | Sistem menyimpan peserta dengan posisi `'Departemen Cutting'`, mengembalikan HTTP `201 Created` dengan pesan `"Pendaftaran berhasil. Silakan membaca instruksi tes."`. | Pass | `[SCREENSHOT: Registrasi Pelamar Sukses]` |
| 7 | Registrasi Pelamar Baru | Kolom wajib registrasi kosong (Negatif) | 1. Buka form registrasi pelamar.<br>2. Kosongkan Nama, NIK, Email, atau No. HP/WhatsApp.<br>3. Klik Daftar. | Sistem mengembalikan HTTP `400 Bad Request` dengan pesan `"Nama, NIK, Email, dan No. HP/WhatsApp wajib diisi."`. | Pass | `[SCREENSHOT: Error Registrasi Kolom Kosong]` |
| 8 | Login Pelamar | Login pelamar berhasil (`POST /api/participants/login`) | 1. Buka `/participant/login`.<br>2. Masukkan NIK 16 digit, Email yang sesuai, dan PIN/Password (jika diset).<br>3. Klik Masuk. | Sistem mengembalikan HTTP `200 OK` dengan pesan `"Login pelamar berhasil."` dan mengarahkan ke `/participant/dashboard`. | Pass | `[SCREENSHOT: Login Pelamar Sukses]` |
| 9 | Login Pelamar | NIK kosong atau belum terdaftar (Negatif) | 1. Kosongkan NIK atau isi NIK yang belum terdaftar.<br>2. Klik Masuk. | Jika kosong: HTTP `400` `"NIK wajib diisi."`. Jika belum ada: HTTP `404` `"Peserta dengan NIK {nik} belum terdaftar. Silakan lakukan registrasi terlebih dahulu."`. | Pass | `[SCREENSHOT: Error NIK Login Pelamar]` |
| 10 | Login Pelamar | Email tidak sesuai atau PIN/Password salah (Negatif) | 1. Isi NIK terdaftar dengan Email berbeda atau PIN salah.<br>2. Klik Masuk. | Email beda: HTTP `400` `"Alamat email tidak sesuai dengan data NIK terdaftar."`. PIN salah: HTTP `401` `"Password / PIN yang dimasukkan salah."`. | Pass | `[SCREENSHOT: Error Email/PIN Pelamar]` |
| 11 | Kelola Admin (Super Admin) | Tambah akun admin baru (`POST /api/admins`) | 1. Buka `/superadmin/admin`.<br>2. Klik Tambah Admin, isi nama, email, password, role.<br>3. Simpan. | Sistem mengembalikan HTTP `201 Created` dengan pesan `"Admin berhasil ditambahkan."` dan mencatat `AuditLog`. | Pass | `[SCREENSHOT: Tambah Admin Sukses]` |
| 12 | Kelola Admin (Super Admin) | Tambah admin dengan email duplikat atau field kosong (Negatif) | 1. Isi form tambah admin dengan email yang sudah ada atau field kosong.<br>2. Klik Simpan. | Field kosong: HTTP `400` `"Nama, email, dan password wajib diisi."`. Duplikat: HTTP `400` `"Email sudah terdaftar."`. | Pass | `[SCREENSHOT: Error Tambah Admin]` |
| 13 | Kelola Admin (Super Admin) | Toggle status admin (`PATCH /api/admins/<id>/status`) | 1. Buka `/superadmin/admin`.<br>2. Klik tombol ubah status pada salah satu baris admin. | Sistem mengubah status `Aktif`/`Nonaktif` dan mengembalikan HTTP `200 OK` dengan pesan `"Status admin berhasil diubah menjadi {status}."`. | Pass | `[SCREENSHOT: Toggle Status Admin]` |
| 14 | Kelola Peserta (Admin/SA) | Tambah peserta dengan NIK duplikat (Negatif) | 1. Buka `/superadmin/participant` atau `/admin/participant`.<br>2. Tambah peserta dengan NIK yang sudah terdaftar. | Sistem mengembalikan HTTP `400 Bad Request` dengan pesan `"Peserta dengan NIK {nik} sudah terdaftar."`. | Pass | `[SCREENSHOT: Error Duplikasi NIK Peserta]` |
| 15 | Manajemen Bank Soal | Tambah soal valid (`POST /api/questions`) | 1. Buka `/superadmin/questions` atau `/admin/questions/form`.<br>2. Isi pertanyaan, pilihan A–D, kunci jawaban, dan pilih paket tes.<br>3. Simpan. | Sistem mengembalikan HTTP `201 Created` dengan pesan `"Soal berhasil disimpan ke bank soal."` dan mencatat `AuditLog`. | Pass | `[SCREENSHOT: Tambah Soal Sukses]` |
| 16 | Manajemen Bank Soal | Tambah soal dengan pertanyaan atau pilihan A–D kosong (Negatif) | 1. Kosongkan teks pertanyaan atau salah satu pilihan A–D.<br>2. Klik Simpan. | Sistem mengembalikan HTTP `400 Bad Request` dengan pesan `"Pertanyaan dan pilihan A-D wajib diisi."`. | Pass | `[SCREENSHOT: Error Form Soal Kosong]` |
| 17 | Pengelolaan Paket Tes | Buat tes baru & validasi nama tes kosong (`POST /api/tests`) | 1. Buka `/superadmin/tests` atau `/admin/tests`.<br>2. Uji simpan dengan nama tes kosong (negatif), lalu isi nama tes valid (positif). | Nama kosong: HTTP `400` `"Nama tes wajib diisi."`. Valid: HTTP `201` `"Tes berhasil dibuat."` dengan kode otomatis `TS-2026-XXX`. | Pass | `[SCREENSHOT: Pengelolaan Paket Tes]` |
| 18 | Kategori Penilaian | Tambah kategori dengan kolom kosong vs lengkap (`POST /api/categories`) | 1. Buka `/superadmin/categories`.<br>2. Uji simpan dengan kolom kosong (negatif), lalu isi semua kolom wajib (positif). | Kosong: HTTP `400` `"Semua kolom kategori wajib diisi."`. Lengkap: HTTP `201` `"Kategori nilai berhasil ditambahkan."`. | Pass | `[SCREENSHOT: Kategori Penilaian]` |
| 19 | Pelaksanaan Ujian & Penilaian | Ambil soal ujian & submit jawaban (`POST /api/results/submit`) | 1. Buka `/participant/tests`, pilih tes, baca `/participant/instruction`, lalu mulai `/participant/test`.<br>2. Jawab soal dan klik Kumpulkan Jawaban. | Soal dimuat tanpa kunci jawaban. Saat submit, sistem mengembalikan HTTP `201 Created` dengan pesan `"Tes berhasil dikumpulkan dan dinilai."` dan menampilkan `/participant/result`. | Pass | `[SCREENSHOT: Pengumpulan & Hasil Ujian]` |
| 20 | Pengaturan Sistem & Audit Log | Simpan pengaturan sistem & pantau audit log (`PUT /api/settings`, `GET /api/audit-logs`) | 1. Buka `/superadmin/settings`, ubah konfigurasi lalu simpan.<br>2. Buka `/superadmin/audit-log`. | Sistem mengembalikan HTTP `200 OK` `"Pengaturan sistem berhasil disimpan."` dan aktivitas tercatat pada tabel Audit Log. | Pass | `[SCREENSHOT: Pengaturan Sistem & Audit Log]` |
| 21 | Modul Lembar Kerja Vite (FastAPI) | Submit Tes 1, Tes 2, dan Ekspor Excel (`/api/submit-tes1`, `/api/submit-tes2`, `/api/export-excel`) | 1. Isi form Tes Dasar dan submit.<br>2. Kerjakan 36 soal Tes Penalaran dan submit.<br>3. Masuk ke Admin Dashboard Vite dan klik Export Excel. | Skor Tes 1 & Tes 2 tersimpan di `ujian_seleksi.db`, status Tes 2 dihitung otomatis, dan file `.xlsx` berhasil diunduh. | Pass | `[SCREENSHOT: Ekspor Excel FastAPI]` |

---

### 7.2 Pengujian Logika / Algoritma

Tabel berikut merinci pengujian terhadap logika bisnis utama, keamanan, perhitungan skor, dan manajemen *state* yang diimplementasikan di dalam kode sumber:

| No | Algoritma / Logika yang Diuji | Skenario Pengujian | Input | Output yang Diharapkan | Hasil |
| :-: | :--- | :--- | :--- | :--- | :-: |
| 1 | **Autentikasi & Otorisasi Token JWT (`backend/security.py`, `auth.py`)** | Verifikasi password hash, status akun, kecocokan `expected_role`, dan pembuatan token JWT `HS256` | `email`, `password` valid, `status = 'Aktif'`, `expected_role = 'Super Admin'` | `admin.check_password()` bernilai `True`, token JWT `HS256` ditandatangani dengan `SECRET_KEY`, header `Authorization: Bearer <token>` dan `X-Admin-Id` valid untuk sesi Front-End. | Sesuai |
| 2 | **Validasi Keunikan NIK & Proteksi PIN Pelamar (`participants.py`)** | Pengecekan duplikasi NIK saat registrasi serta verifikasi PIN/Password opsional saat login | `nik` 16 digit yang sudah ada, atau login pelamar ber-PIN tanpa menyertakan PIN | Duplikasi ditolak HTTP `400` (`"Peserta dengan NIK {nik} sudah terdaftar."`); login akun ber-PIN tanpa PIN ditolak HTTP `401` (`"Akun ini dilindungi Password / PIN. Mohon masukkan PIN / Password Anda."`). | Sesuai |
| 3 | **Proteksi Kunci Jawaban Soal Ujian (`test_settings.py`)** | Pemanggilan endpoint pengambilan soal kandidat saat sesi ujian berlangsung | `GET /api/tests/<test_id>/questions` atau `GET /api/tests/active/questions` | Serializer memanggil `to_dict(include_answer=False)` sehingga properti `correct_answer` dan `explanation` tidak dikirim ke response JSON klien. | Sesuai |
| 4 | **Kalkulasi Nilai & Kelulusan Tes Penalaran / Buta Warna (`results.py`)** | Perhitungan persentase jawaban benar untuk `TEST-PEN` dan `TEST-BW` terhadap `passing_score` dan `score_categories` | Daftar jawaban `ParticipantAnswer` untuk `TEST-PEN` (`passing_score=70`) atau `TEST-BW` (`passing_score=80`) | Skor dihitung dalam persentase `(jumlah_benar / total_soal) * 100`, dibandingkan dengan `passing_score` serta dipetakan ke kategori rentang nilai pada `score_categories`, lalu disimpan ke `test_results`. | Sesuai |
| 5 | **Kalkulasi Skor Psikotes *Big Five* (`app.py`, `results.py`)** | Konversi jawaban skala Likert (`A=1` s/d `E=5`) pada 50 soal `TEST-PSI` menjadi skor 5 dimensi kepribadian | 50 jawaban Likert (`A`–`E`) yang terkelompok per 10 soal (`Extraversion`, `Agreeableness`, `Conscientiousness`, `Emotional Stability`, `Openness to Experience`) | Sistem menghitung akumulasi/rata-rata tiap dimensi dan menyimpannya ke kolom `dimension_scores` (JSON) pada tabel `test_results` untuk ditampilkan di `ResultPage.jsx`. | Sesuai |
| 6 | **Penilaian Kelulusan Legacy FastAPI (`main.py`)** | Evaluasi kelulusan tahap Tes 2 (Tes Penalaran 36 soal gambar) | Skor akhir Tes 2 (`skor_tes2 = 80.0` dan `skor_tes2 = 75.0`) | Jika `skor_tes2 >= 80`, kolom `status_tes2` bernilai `"LULUS"`; jika di bawah `80`, status tidak `"LULUS"` dan data tersimpan pada SQLite `ujian_seleksi.db`. | Sesuai |
| 7 | **Generator Kode Paket Tes Otomatis (`test_settings.py`)** | Pembuatan paket tes baru tanpa menentukan kode manual | `POST /api/tests` dengan `name = "Tes Logika Lanjutan"` | Sistem secara otomatis menghasilkan kode unik berformat `TS-2026-XXX` berdasarkan urutan jumlah/ID tes yang sudah ada. | Sesuai |
| 8 | **Pencarian, Filter Data, dan Manajemen State Timer Ujian (`TestPage.jsx`, `QuestionBank.jsx`, `App.jsx`)** | Filter daftar soal/hasil berdasarkan paket tes, navigasi nomor soal, serta timer hitung mundur | Pemilihan filter tes di Bank Soal, perpindahan antar nomor soal di `TestPage.jsx`, atau timer mencapai `00:00` | Daftar tabel tersaring sesuai kriteria; jawaban tiap nomor soal tersimpan dalam state lokal sebelum submit; saat waktu habis atau tombol kumpul ditekan, payload jawaban dikirim ke `/api/results/submit`. | Sesuai |
