# Manual Book (Buku Panduan Pengguna) & Serah Terima Sistem
## Sistem Paperless Berbasis Web pada Pelaksanaan Tes Penalaran untuk Seleksi Pelamar (Departemen Cutting)

**Versi Dokumen:** 1.0  
**Tanggal Penyusunan:** 2 Desember 2026  
**Disusun oleh:** Raafi Muhammad Alim  
**Status:** Dokumen Panduan Pengguna & Serah Terima Akhir Magang (Berakhir 5 Desember 2026)

---

## Daftar Isi

- [1. Informasi Umum Aplikasi](#1-informasi-umum-aplikasi)
  - [1.1 Identitas & Deskripsi Aplikasi](#11-identitas--deskripsi-aplikasi)
  - [1.2 URL Akses Aplikasi](#12-url-akses-aplikasi)
  - [1.3 Kebutuhan Browser dan Perangkat](#13-kebutuhan-browser-dan-perangkat)
- [2. Panduan Memulai (Getting Started)](#2-panduan-memulai-getting-started)
  - [2.1 Langkah Mengakses Aplikasi](#21-langkah-mengakses-aplikasi)
  - [2.2 Cara Mendaftar Akun (Registrasi Pelamar)](#22-cara-mendaftar-akun-registrasi-pelamar)
  - [2.3 Cara Masuk (Login) Berdasarkan Role](#23-cara-masuk-login-berdasarkan-role)
  - [2.4 Pengenalan Tata Letak Antarmuka (Layout)](#24-pengenalan-tata-letak-antarmuka-layout)
- [3. Panduan Penggunaan Fitur (Step-by-Step)](#3-panduan-penggunaan-fitur-step-by-step)
  - [3.1 Panduan Pengguna Akhir (Pelamar / Participant)](#31-panduan-pengguna-akhir-pelamar--participant)
  - [3.2 Panduan Admin HRD (`Admin`)](#32-panduan-admin-hrd-admin)
  - [3.3 Panduan Super Admin (`Super Admin`)](#33-panduan-super-admin-super-admin)
  - [3.4 Panduan Modul Lembar Kerja Seleksi Vite & FastAPI](#34-panduan-modul-lembar-kerja-seleksi-vite--fastapi)
- [4. Penanganan Masalah & Pesan Error (Troubleshooting)](#4-penanganan-masalah--pesan-error-troubleshooting)
- [5. Lampiran Teknis Serah Terima (Handover Tim IT)](#5-lampiran-teknis-serah-terima-handover-tim-it)
  - [5.1 Struktur Direktori Proyek](#51-struktur-direktori-proyek)
  - [5.2 Cara Instalasi & Menjalankan di Lingkungan Lokal](#52-cara-instalasi--menjalankan-di-lingkungan-lokal)
  - [5.3 Daftar Environment Variables (`.env`)](#53-daftar-environment-variables-env)
  - [5.4 Informasi Deployment Hosting & Database Produksi](#54-informasi-deployment-hosting--database-produksi)

---

## 1. Informasi Umum Aplikasi

### 1.1 Identitas & Deskripsi Aplikasi
**Sistem Paperless Berbasis Web pada Pelaksanaan Tes Penalaran untuk Seleksi Pelamar (Departemen Cutting)** adalah platform digital berbasis web yang dirancang untuk menggantikan formulir pendaftaran kertas dan lembar ujian seleksi calon karyawan baru.

Sistem ini mencakup:
1. **Portal Pelamar (`Participant`):** Registrasi kandidat berbasis NIK 16 digit, login, dasbor progres, pusat ujian (*Tes Penalaran* `TEST-PEN`, *Tes Psikotes Big Five* `TEST-PSI`, dan *Tes Buta Warna Ishihara* `TEST-BW`), pengerjaan soal ber-timer otomatis, serta penayangan hasil evaluasi.
2. **Portal Admin HRD (`Admin`):** Pengelolaan data pelamar, bank soal, paket tes, serta pemantauan hasil dan rincian jawaban tes.
3. **Portal Super Admin (`Super Admin`):** Hak akses tertinggi untuk mengelola akun Admin/Super Admin, kategori rentang nilai, *Audit Log*, profil, serta pengaturan sistem global.
4. **Modul Lembar Kerja Seleksi Vite (`App.jsx` + FastAPI):** Modul tambahan untuk lembar kerja Tes Dasar bilingual Indonesia–Mandarin (`Stella Cutting`), Tes Penalaran 36 soal pola gambar, serta rekap dan ekspor laporan ke format Excel (`.xlsx`).

### 1.2 URL Akses Aplikasi

| Lingkungan | Portal / Layanan | URL Akses |
| :--- | :--- | :--- |
| **Produksi (Hosting)** | Aplikasi Utama (Semua Portal) | `[URL_HOSTING_PRODUKSI]` |
| | Portal Pelamar (Default `/`) | `[URL_HOSTING_PRODUKSI]/participant/login` |
| | Portal Admin HRD | `[URL_HOSTING_PRODUKSI]/admin/login` |
| | Portal Super Admin | `[URL_HOSTING_PRODUKSI]/superadmin/login` |
| **Lokal (Development)** | Front-End Utama (CRA) | `http://localhost:3000` |
| | Front-End Lembar Kerja (Vite) | `http://localhost:5173` |
| | Back-End REST API (Flask) | `http://localhost:5000/api` |
| | Back-End FastAPI (Modul Vite) | `http://localhost:8000` |

### 1.3 Kebutuhan Browser dan Perangkat
- **Browser yang Didukung:** Google Chrome, Mozilla Firefox, Microsoft Edge, atau Safari versi terbaru dengan JavaScript aktif.
- **Perangkat Klien (Pelamar & Admin):** Laptop/PC dengan prosesor Dual-Core 1.6 GHz+, RAM minimal 2 GB (disarankan 4 GB), resolusi layar minimal 1280 × 720 piksel agar gambar pelat Ishihara dan matriks pola terlihat jelas, serta koneksi internet yang stabil. Dapat pula diakses melalui *smartphone*/tablet layar minimal 5.5 inci.

---

## 2. Panduan Memulai (Getting Started)

### 2.1 Langkah Mengakses Aplikasi
1. Buka peramban (*browser*) pada perangkat Anda.
2. Ketik alamat `[URL_HOSTING_PRODUKSI]` pada bilah alamat, lalu tekan **Enter**.
3. Sistem secara otomatis akan mengarahkan pengunjung dari rute utama (`/`) ke halaman **Login Pelamar** (`/participant/login`).
4. Untuk pengelola sistem, buka rute khusus `/admin/login` (Admin HRD) atau `/superadmin/login` (Super Admin).

### 2.2 Cara Mendaftar Akun (Registrasi Pelamar)
Pendaftaran mandiri hanya tersedia bagi **Pelamar (`Participant`)**. Akun `Admin` dan `Super Admin` tidak memiliki halaman registrasi publik dan dibuat secara internal oleh `Super Admin` melalui menu **Kelola Admin**.

Pelamar dapat mendaftar melalui salah satu dari dua cara berikut:
- **Cara 1 (Melalui Tab Daftar pada `/participant/login`):** Klik tab **Daftar** pada halaman Login Pelamar, isi seluruh formulir wajib, lalu klik tombol **Daftar**.
- **Cara 2 (Melalui Halaman Formulir `/participant/register`):** Buka `/participant/register`, lengkapi biodata pelamar, lalu klik tombol simpan untuk langsung diarahkan ke halaman instruksi atau dasbor.

`[SCREENSHOT: Halaman Login dan Tab Registrasi Pelamar pada rute /participant/login]`

### 2.3 Cara Masuk (Login) Berdasarkan Role

| Role Pengguna | URL Login | Kredensial yang Digunakan | Keterangan |
| :--- | :--- | :--- | :--- |
| **Pelamar (`Participant`)** | `/participant/login` | **NIK (16 digit)**, **Email**, serta **Password / PIN** (wajib jika akun dilindungi PIN) | Diarahkan ke `/participant/dashboard` setelah login berhasil. |
| **Admin HRD (`Admin`)** | `/admin/login` | **Email** dan **Password** | Harus berstatus `Aktif` dan memiliki role `Admin`. Diarahkan ke `/admin/dashboard`. |
| **Super Admin (`Super Admin`)** | `/superadmin/login` | **Email** dan **Password** | Harus berstatus `Aktif` dan memiliki role `Super Admin`. Diarahkan ke `/superadmin/dashboard`. |

`[SCREENSHOT: Halaman Login Admin HRD (/admin/login) dan Login Super Admin (/superadmin/login)]`

### 2.4 Pengenalan Tata Letak Antarmuka (Layout)

Setiap *role* memiliki bilah navigasi (*Sidebar*) yang berbeda sesuai hak aksesnya:

1. **Tata Letak Portal Pelamar (`ParticipantLayout.jsx`):**
   - Sidebar kiri menampilkan menu: **Dasbor Pelamar** (`/participant/dashboard`), **Pusat Ujian / Tes** (`/participant/tests`), **Hasil & Evaluasi** (`/participant/results`), dan **Profil & Berkas** (`/participant/profile`).
2. **Tata Letak Portal Admin HRD (`AdminLayout.jsx`):**
   - Sidebar kiri menampilkan menu: **Dasbor** (`/admin/dashboard`), **Kelola Peserta** (`/admin/participant`), **Bank Soal** (`/admin/questions`), **Pengelolaan Tes** (`/admin/tests`), dan **Hasil Tes** (`/admin/results`).
3. **Tata Letak Portal Super Admin (`SuperAdminLayout.jsx`):**
   - Sidebar kiri menampilkan menu lengkap: **Dasbor** (`/superadmin/dashboard`), **Kelola Admin** (`/superadmin/admin`), **Kelola Peserta** (`/superadmin/participant`), **Bank Soal** (`/superadmin/questions`), **Pengelolaan Tes** (`/superadmin/tests`), **Kategori Nilai** (`/superadmin/categories`), **Hasil Tes** (`/superadmin/results`), **Audit Log** (`/superadmin/audit-log`), dan **Pengaturan Sistem** (`/superadmin/settings`), serta akses ke **Profil** (`/superadmin/profile`).

`[SCREENSHOT: Perbandingan tata letak Sidebar Pelamar, Admin HRD, dan Super Admin]`

---

## 3. Panduan Penggunaan Fitur (Step-by-Step)

### 3.1 Panduan Pengguna Akhir (Pelamar / Participant)

#### A. Registrasi & Pengisian Biodata (`/participant/register` atau `/participant/login`)
1. Buka halaman registrasi pelamar.
2. Lengkapi formulir sesuai tabel aturan berikut:

| Nama Kolom | Sifat | Aturan Validasi di Sistem |
| :--- | :---: | :--- |
| **Nama Lengkap** | Wajib | Tidak boleh kosong. |
| **NIK (Nomor Induk Kependudukan)** | Wajib | Harus tepat **16 digit angka** (`minLength`/`maxLength = 16`) dan belum terdaftar sebelumnya di sistem. |
| **Alamat Email** | Wajib | Format email valid dan tidak boleh kosong. |
| **No. HP / WhatsApp** | Wajib | Tidak boleh kosong (wajib pada registrasi publik). |
| **Pendidikan Terakhir** | Opsional / Terisi | Mengikuti pilihan/input pendidikan pelamar. |
| **Posisi / Departemen** | Otomatis | Ditetapkan otomatis oleh sistem menjadi **`Departemen Cutting`**. |
| **Password / PIN** | Opsional | Jika diisi, akun akan dilindungi PIN/Password saat login berikutnya. |

3. Klik tombol **Daftar**. Apabila NIK sudah terdaftar dan peserta sudah menyelesaikan tes sebelumnya, sistem akan mengarahkan langsung ke halaman hasil.

`[SCREENSHOT: Formulir Registrasi Pelamar dengan validasi NIK 16 digit]`

#### B. Dasbor Pelamar & Pusat Ujian (`/participant/dashboard` & `/participant/tests`)
1. Setelah masuk ke **Dasbor Pelamar**, periksa ringkasan status kelengkapan biodata dan progres tes Anda.
2. Klik menu **Pusat Ujian / Tes** pada sidebar untuk melihat daftar paket tes yang sedang aktif (seperti `TEST-PEN` Tes Penalaran, `TEST-PSI` Tes Psikotes, dan `TEST-BW` Tes Buta Warna).
3. Klik tombol **Mulai Tes** pada kartu tes yang ingin dikerjakan.

`[SCREENSHOT: Tampilan Pusat Ujian Pelamar (/participant/tests) menampilkan daftar paket tes]`

#### C. Membaca Instruksi & Mengerjakan Ujian (`/participant/instruction` -> `/participant/test`)
1. Pada halaman **Instruksi Ujian**, baca peraturan pengerjaan, jumlah soal, serta durasi waktu tes (misalnya 45 menit untuk `TEST-PEN`, 30 menit untuk `TEST-PSI`, dan 15 menit untuk `TEST-BW`).
2. Klik tombol **Mulai Mengerjakan** untuk masuk ke lembar ujian (`/participant/test`).
3. Di dalam halaman ujian:
   - Pantau **Timer Hitung Mundur** pada bagian atas layar.
   - Pilih jawaban **A–D** (untuk Tes Penalaran / Buta Warna) atau skala **A–E** (untuk Tes Psikotes *Big Five*).
   - Gunakan **Panel Navigasi Nomor Soal** untuk berpindah antar nomor soal secara cepat.
4. Setelah seluruh soal terjawab, klik tombol **Kumpulkan Jawaban** (atau sistem akan otomatis mengumpulkan ketika waktu habis).

`[SCREENSHOT: Halaman Lembar Ujian (/participant/test) dengan timer, soal gambar/teks, dan panel nomor soal]`

#### D. Melihat Hasil & Evaluasi (`/participant/result` & `/participant/results`)
1. Setelah menekan tombol kumpul, sistem otomatis menilai jawaban dan mengarahkan Anda ke halaman **Hasil Ujian** (`/participant/result`).
2. Anda dapat melihat skor akhir, status kelulusan (`Lulus`/`Tidak Lulus` berdasarkan *passing score*), serta rincian 5 dimensi kepribadian *Big Five* (khusus `TEST-PSI`).
3. Untuk melihat riwayat seluruh tes yang pernah diikuti, buka menu **Hasil & Evaluasi** (`/participant/results`).

`[SCREENSHOT: Halaman Hasil Ujian Pelamar (/participant/result) menampilkan skor dan status]`

#### E. Memperbarui Profil Pelamar (`/participant/profile`)
1. Buka menu **Profil & Berkas** (`/participant/profile`).
2. Ubah informasi **Nama**, **Email**, **No. HP**, **Pendidikan**, atau **PIN/Password** bila diperlukan.
3. Klik **Simpan Perubahan**.

`[SCREENSHOT: Halaman Profil Pelamar (/participant/profile)]`

---

### 3.2 Panduan Admin HRD (`Admin`)

#### A. Dasbor Admin (`/admin/dashboard`)
1. Masuk melalui `/admin/login`.
2. Pada halaman **Dasbor**, pantau ringkasan statistik jumlah peserta terdaftar, total soal pada bank soal, dan hasil ujian terbaru.

`[SCREENSHOT: Halaman Dasbor Admin HRD (/admin/dashboard)]`

#### B. Kelola Peserta (`/admin/participant`)
1. Buka menu **Kelola Peserta** untuk melihat tabel seluruh pelamar.
2. Gunakan kolom pencarian untuk mencari pelamar berdasarkan Nama atau NIK.
3. Klik **Tambah Peserta** untuk mendaftarkan pelamar secara manual, dengan aturan kolom:
   - **Nama Lengkap** (Wajib), **NIK** (Wajib, tepat 16 digit & unik), **Email** (Wajib), **No. HP / Pendidikan** (Opsional).
4. Gunakan tombol **Edit** untuk memperbarui data atau tombol **Hapus** untuk menghapus data peserta.

`[SCREENSHOT: Halaman Kelola Peserta Admin (/admin/participant)]`

#### C. Kelola Bank Soal (`/admin/questions` & `/admin/questions/form`)
1. Buka menu **Bank Soal** (`/admin/questions`) dan gunakan filter paket tes untuk melihat soal per kategori.
2. Klik **Tambah Soal** untuk membuka formulir `/admin/questions/form`, lalu isi kolom berikut:

| Nama Kolom | Sifat | Aturan Validasi di Sistem |
| :--- | :---: | :--- |
| **Paket Tes (`test_id`)** | Wajib | Pilih salah satu paket tes (misal `TEST-PEN`, `TEST-PSI`, `TEST-BW`). |
| **Teks Pertanyaan** | Wajib | Tidak boleh kosong (`"Pertanyaan wajib diisi."`). |
| **Pilihan Jawaban A, B, C, D** | Wajib | Keempat pilihan A–D wajib diisi (`"Pilihan jawaban A sampai D wajib diisi."`). |
| **Pilihan Jawaban E** | Opsional | Diisi khusus untuk soal skala Likert 5 tingkat (`TEST-PSI`). |
| **Kunci Jawaban & Pembahasan** | Opsional/Wajib | Menentukan kunci jawaban benar dan keterangan pembahasan. |

3. Klik **Simpan Soal** untuk menyimpan ke database.

`[SCREENSHOT: Halaman Bank Soal dan Formulir Tambah Soal (/admin/questions/form)]`

#### D. Pengelolaan Tes (`/admin/tests`)
1. Buka menu **Pengelolaan Tes** untuk melihat seluruh paket tes.
2. Untuk menambah atau mengubah tes, isi **Nama Tes** (Wajib, tidak boleh kosong), **Jumlah Soal** (Wajib `> 0`), **Durasi** (Wajib `> 0` menit), **Passing Score**, dan **Status**.
3. Jika kode tes tidak diisi saat membuat tes baru, sistem otomatis menghasilkan kode berformat `TS-2026-XXX`. Tersedia juga aksi untuk mengarsipkan tes.

`[SCREENSHOT: Halaman Pengelolaan Tes (/admin/tests)]`

#### E. Memantau Hasil Tes (`/admin/results`)
1. Buka menu **Hasil Tes** (`/admin/results`).
2. Saring data berdasarkan paket tes atau status kelulusan.
3. Klik **Detail** pada baris peserta untuk melihat rincian jawaban per nomor soal, atau klik **Ekspor** (jika data tersedia) untuk mengunduh laporan hasil.

`[SCREENSHOT: Halaman Hasil Tes dan Modal Detail Jawaban (/admin/results)]`

---

### 3.3 Panduan Super Admin (`Super Admin`)

Super Admin memiliki seluruh fitur yang dimiliki Admin HRD (Kelola Peserta, Bank Soal, Pengelolaan Tes, dan Hasil Tes), ditambah dengan modul eksklusif berikut:

#### A. Kelola Admin (`/superadmin/admin`)
1. Masuk melalui `/superadmin/login` lalu buka menu **Kelola Admin**.
2. Klik **Tambah Admin** dan isi kolom berikut:

| Nama Kolom | Sifat | Aturan Validasi di Sistem |
| :--- | :---: | :--- |
| **Nama Lengkap** | Wajib | Tidak boleh kosong (`"Nama lengkap wajib diisi."`). |
| **Alamat Email** | Wajib | Tidak boleh kosong dan belum terdaftar di tabel `admins`. |
| **Password** | Wajib (Admin Baru) | Minimal **8 karakter** (`"Password minimal 8 karakter."`). |
| **Konfirmasi Password** | Wajib (Admin Baru) | Harus sama persis dengan kolom Password. |
| **Role** | Wajib | Pilih `Admin` atau `Super Admin`. |

3. Gunakan tombol **Toggle Status** untuk mengaktifkan atau menonaktifkan akun `Admin` (`Aktif` / `Nonaktif`), atau tombol **Hapus**. *(Catatan sistem: Akun `Super Admin` tidak dapat dihapus atau diubah statusnya melalui halaman ini).*

`[SCREENSHOT: Halaman Kelola Admin Super Admin (/superadmin/admin)]`

#### B. Kategori Nilai (`/superadmin/categories`)
1. Buka menu **Kategori Nilai** (`/superadmin/categories`).
2. Klik **Tambah Kategori** lalu isi **Nama Kategori**, **Kode Kategori**, **Batas Bawah (`min_score`)**, **Batas Atas (`max_score`)**, **Status**, dan **Warna Badge**.
3. Aturan validasi: Seluruh kolom wajib diisi, nilai berada pada rentang **0 sampai 100**, dan **batas bawah harus lebih kecil dari batas atas**.

`[SCREENSHOT: Halaman Kategori Nilai (/superadmin/categories)]`

#### C. Audit Log (`/superadmin/audit-log`)
1. Buka menu **Audit Log** (`/superadmin/audit-log`) untuk memantau riwayat aktivitas sistem (login admin, penambahan/perubahan data peserta, soal, tes, kategori, dan pengumpulan hasil tes).
2. Gunakan fitur ekspor log bila data log tersedia.

`[SCREENSHOT: Halaman Audit Log (/superadmin/audit-log)]`

#### D. Pengaturan Sistem & Profil Super Admin (`/superadmin/settings` & `/superadmin/profile`)
1. Pada **Pengaturan Sistem**, atur parameter global sistem dan unggah logo perusahaan jika diperlukan. Aturan validasi unggahan logo:
   - **Format File:** Hanya **PNG, JPG, JPEG, atau SVG** (`"Format logo harus PNG, JPG, JPEG, atau SVG."`).
   - **Ukuran Maksimal Logo:** **2 MB** di sisi Front-End (`"Ukuran logo maksimal 2MB."`), sementara batas unggahan berkas global Back-End (`MAX_CONTENT_LENGTH`) adalah **16 MB**.
2. Pada **Profil Super Admin** (`/superadmin/profile`), Anda dapat memperbarui kata sandi dengan aturan minimal **8 karakter** dan kecocokan kolom konfirmasi kata sandi. Setelah kata sandi berhasil diubah, sistem otomatis melakukan logout demi keamanan.

`[SCREENSHOT: Halaman Pengaturan Sistem (/superadmin/settings) dan Profil Super Admin (/superadmin/profile)]`

---

### 3.4 Panduan Modul Lembar Kerja Seleksi Vite & FastAPI

Apabila tim HRD menjalankan modul lembar kerja Vite (`npm run dev` / `npm run build:vite` + `backend/main.py` FastAPI):
1. **Tahap 1 (`TesDasar.jsx`):** Pelamar mengisi identitas (`Nama`, `Tanggal`, `Pabrik`: default `Stella Cutting`) serta mengerjakan soal lembar dasar bilingual Indonesia–Mandarin, lalu klik simpan (`POST /api/submit-tes1`).
2. **Tahap 2 (`TesPenalaran.jsx`):** Pelamar mengerjakan 36 soal penalaran pola berbasis gambar (`/assets/penalaran/`), lalu klik kumpul (`POST /api/submit-tes2`). Sistem menetapkan status `"LULUS"` jika skor `>= 80`.
3. **Mode Admin (`AdminDashboard.jsx`):** Admin dapat melihat rekap nilai dari `ujian_seleksi.db` (`GET /api/peserta`) dan mengunduh rekap dalam format Excel melalui tombol **Export Excel** (`GET /api/export-excel`).

`[SCREENSHOT: Tampilan Lembar Kerja Vite (TesDasar, TesPenalaran, dan AdminDashboard Export Excel)]`

---

## 4. Penanganan Masalah & Pesan Error (Troubleshooting)

Tabel berikut berisi daftar pesan error atau peringatan aktual yang muncul pada Front-End maupun Back-End beserta penyebab dan solusi penanganannya:

| No. | Pesan Error / Alert di Sistem | Modul / Halaman | Penyebab | Solusi Bagi Pengguna / Admin |
| :-: | :--- | :--- | :--- | :--- |
| 1 | `"Email dan password harus diisi."` | Login Admin / Super Admin | Salah satu atau kedua kolom `email` dan `password` kosong saat tombol Masuk ditekan. | Pastikan kolom Email dan Password sudah terisi lengkap sebelum klik Masuk. |
| 2 | `"Email atau password salah."` | Login Admin / Super Admin | Email tidak ditemukan di tabel `admins` atau password tidak cocok dengan hash. | Periksa kembali ejaan email dan kata sandi. Hubungi Super Admin untuk reset kata sandi jika lupa. |
| 3 | `"Akun Anda sedang dinonaktifkan. Hubungi Super Admin."` | Login Admin / Super Admin | Kolom `status` akun pada database bernilai selain `'Aktif'`. | Minta **Super Admin** mengaktifkan kembali akun melalui menu **Kelola Admin**. |
| 4 | `"Akun ini tidak memiliki hak akses sebagai Admin."` / `"Akun ini tidak memiliki hak akses sebagai Super Admin."` | Login Admin / Super Admin | Pengguna login menggunakan URL portal yang tidak sesuai dengan `role` akunnya. | Pastikan login di `/admin/login` untuk role `Admin` atau `/superadmin/login` untuk role `Super Admin`. |
| 5 | `"Nomor Induk Kependudukan (NIK) wajib diisi."` / `"NIK wajib diisi."` | Login Pelamar | Kolom NIK dikosongkan saat mencoba masuk di `/participant/login`. | Masukkan 16 digit NIK KTP Anda pada kolom yang tersedia. |
| 6 | `"NIK harus berupa 16 digit angka sesuai KTP."` / `"NIK harus berupa 16 digit angka."` | Registrasi & Kelola Peserta | Jumlah karakter NIK kurang atau lebih dari 16 digit, atau mengandung huruf. | Masukkan tepat **16 digit angka** sesuai KTP tanpa spasi atau tanda baca. |
| 7 | `"Peserta dengan NIK {nik} belum terdaftar. Silakan lakukan registrasi terlebih dahulu."` | Login Pelamar | NIK yang dimasukkan belum ada di tabel `participants`. | Klik tab **Daftar** atau buka `/participant/register` untuk mendaftar terlebih dahulu. |
| 8 | `"Alamat email tidak sesuai dengan data NIK terdaftar."` | Login Pelamar | Email yang dimasukkan saat login berbeda dengan email saat registrasi NIK tersebut. | Masukkan alamat email yang sama persis seperti saat pendaftaran awal, atau minta Admin memeriksa data Anda. |
| 9 | `"Akun ini dilindungi Password / PIN. Mohon masukkan PIN / Password Anda."` atau `"Password / PIN yang dimasukkan salah."` | Login Pelamar | Akun peserta memiliki `password_hash`, tetapi kolom PIN kosong atau nilainya tidak cocok. | Masukkan Password / PIN yang benar sesuai yang Anda buat saat pendaftaran. |
| 10 | `"Peserta dengan NIK {nik} sudah terdaftar."` / `"NIK sudah digunakan peserta lain."` | Registrasi / Kelola Peserta | NIK sudah tersimpan pada baris peserta lain di database. | Gunakan fitur Login Pelamar jika sudah pernah mendaftar, atau periksa apakah terjadi kesalahan ketik NIK. |
| 11 | `"Nama, NIK, Email, dan No. HP/WhatsApp wajib diisi."` | Registrasi Pelamar | Ada kolom wajib yang belum diisi pada formulir pendaftaran publik. | Lengkapi seluruh kolom bertanda wajib (`*`) sebelum mengirim formulir. |
| 12 | `"Anda sudah menyelesaikan tes seleksi ini sebelumnya."` | Registrasi Pelamar | Pelamar dengan NIK tersebut tercatat sudah menyelesaikan tes seleksi sebelumnya. | Sistem mengarahkan ke halaman hasil. Hubungi HRD jika memerlukan penjadwalan ulang. |
| 13 | `"Email sudah terdaftar."` / `"Email sudah digunakan oleh akun lain."` | Kelola Admin (Super Admin) | Alamat email admin baru/edit sudah dipakai oleh akun admin lain. | Gunakan alamat email perusahaan yang berbeda dan belum terdaftar. |
| 14 | `"Password minimal 8 karakter."` & `"Password dan konfirmasi password tidak sama."` | Kelola Admin & Profil Super Admin | Panjang kata sandi `< 8` karakter atau kolom konfirmasi tidak identik. | Gunakan kombinasi kata sandi minimal 8 karakter dan pastikan kolom konfirmasi sama persis. |
| 15 | `"Super Admin tidak dapat dihapus melalui halaman ini."` / `"Status Super Admin tidak dapat diubah melalui halaman ini."` | Kelola Admin (Super Admin) | Perlindungan sistem agar akun tertinggi `Super Admin` tidak terhapus atau dinonaktifkan secara tidak sengaja. | Perubahan akun Super Admin hanya dapat dilakukan melalui Profil akun bersangkutan atau pemeliharaan database oleh Tim IT. |
| 16 | `"Pertanyaan dan pilihan A-D wajib diisi."` / `"Pertanyaan wajib diisi."` | Bank Soal (`/admin/questions/form`) | Teks soal atau salah satu opsi A, B, C, atau D masih kosong. | Isi teks pertanyaan dan keempat opsi jawaban A–D sebelum menyimpan soal. |
| 17 | `"Nama tes wajib diisi."` / `"Jumlah soal harus lebih dari 0."` / `"Durasi tes harus lebih dari 0 menit."` | Pengelolaan Tes | Kolom nama tes kosong, atau nilai jumlah soal / durasi bernilai `<= 0`. | Isi nama tes dan pastikan angka jumlah soal serta durasi bernilai positif (`> 0`). |
| 18 | `"Nilai harus berada pada rentang 0 sampai 100."` / `"Batas bawah harus lebih kecil dari batas atas."` | Kategori Nilai | Angka rentang nilai di luar `0–100` atau `min_score >= max_score`. | Masukkan nilai antara `0` s/d `100` dan pastikan batas bawah lebih kecil daripada batas atas. |
| 19 | `"Format logo harus PNG, JPG, JPEG, atau SVG."` / `"Ukuran logo maksimal 2MB."` | Pengaturan Sistem | File logo yang dipilih bukan format gambar yang diizinkan atau ukurannya melebihi 2 MB. | Konversi/kompres gambar logo ke format `.png`/`.jpg`/`.svg` dengan ukuran di bawah 2 MB. |
| 20 | `"Tidak ada data untuk diekspor."` / `"Tidak ada data audit log untuk diekspor."` | Hasil Tes / Audit Log | Tabel hasil atau log sedang kosong (atau filter menghasilkan 0 baris). | Reset filter pencarian atau pastikan sudah ada data sebelum menekan tombol Ekspor. |

---

## 5. Lampiran Teknis Serah Terima (Handover Tim IT)

Bagian ini disiapkan sebagai panduan teknis resmi bagi **Tim IT Perusahaan** untuk pemeliharaan, instalasi ulang, dan pengelolaan deployment setelah masa magang berakhir pada **5 Desember 2026**.

### 5.1 Struktur Direktori Proyek

```text
Sistem Paperless Berbasis Web/
├── backend/                        # Layanan REST API & Database (Python)
│   ├── routes/                     # Blueprint endpoint Flask (/api/*)
│   │   ├── __init__.py             # Registrasi seluruh blueprint
│   │   ├── admins.py               # CRUD & status akun Admin
│   │   ├── answers.py              # Rincian jawaban peserta
│   │   ├── audit_logs.py           # Riwayat log aktivitas sistem
│   │   ├── auth.py                 # Autentikasi JWT & profil Admin
│   │   ├── categories.py           # CRUD kategori rentang nilai
│   │   ├── dashboard.py            # Statistik dashboard Admin & Super Admin
│   │   ├── participants.py         # Registrasi, login & CRUD peserta
│   │   ├── questions.py            # CRUD bank soal
│   │   ├── results.py              # Pengumpulan & penilaian otomatis (Penalaran, Big Five, Ishihara)
│   │   ├── settings.py             # Pengaturan global sistem
│   │   └── test_settings.py        # CRUD paket tes & pengambilan soal ujian
│   ├── static/ishihara/            # Aset gambar pelat tes buta warna (PNG)
│   ├── app.py                      # Entry point & factory aplikasi Flask + auto-seeder
│   ├── config.py                   # Konfigurasi environment, DB pool, CORS & max upload 16MB
│   ├── main.py                     # Entry point FastAPI modul Vite (SQLite ujian_seleksi.db)
│   ├── models.py                   # 9 model tabel SQLAlchemy (paperless_db)
│   ├── security.py                 # Generator & verifikasi token JWT HS256
│   ├── seed.py & seed_dataset.py   # Data awal default paket tes & soal
│   ├── wsgi.py                     # Entry point WSGI untuk Gunicorn di produksi
│   ├── Procfile                    # Perintah start produksi (gunicorn wsgi:app)
│   ├── runtime.txt                 # Versi Python target (python-3.12.5)
│   ├── requirements.txt            # Daftar pustaka Python Back-End
│   └── .env.example                # Template variabel environment Back-End
├── frontend/                       # Antarmuka SPA (React.js)
│   ├── public/                     # Aset statis (termasuk /static/ishihara & /assets/penalaran)
│   ├── src/
│   │   ├── components/             # Layout & Sidebar (Participant, Admin, SuperAdmin)
│   │   ├── pages/
│   │   │   ├── participant/        # Portal & lembar ujian Pelamar
│   │   │   ├── admin/              # Portal Admin HRD
│   │   │   └── superadmin/         # Portal Super Admin
│   │   ├── services/api.js         # Klien HTTP terpusat (Authorization Bearer & X-Admin-Id)
│   │   ├── App.js                  # Routing utama Create React App
│   │   ├── App.jsx                 # Modul lembar kerja seleksi Vite
│   │   ├── TesDasar.jsx            # Lembar Tes 1 (Vite)
│   │   ├── TesPenalaran.jsx        # Lembar Tes 2 (Vite)
│   │   └── AdminDashboard.jsx      # Rekap & ekspor Excel (Vite)
│   ├── package.json                # Dependensi & script build CRA/Vite
│   └── .env.example                # Template variabel environment Front-End
├── uploads/                        # Direktori unggahan berkas lokal (maks 16 MB)
├── DOKUMEN_SRS.md                  # Dokumen Software Requirements Specification (IEEE 830)
└── MANUAL_BOOK.md                  # Dokumen Panduan Pengguna & Serah Terima IT
```

### 5.2 Cara Instalasi & Menjalankan di Lingkungan Lokal

#### A. Menyiapkan Database (Lokal XAMPP MySQL)
1. Buka **XAMPP Control Panel** dan jalankan modul **Apache** serta **MySQL** (port default `3306`).
2. Aplikasi Back-End Flask (`backend/app.py`) memiliki fungsi `ensure_database_exists()` yang otomatis membuat database `paperless_db` (`utf8mb4`), membuat seluruh tabel (`db.create_all()`), dan mengisi data awal (`seed_database()`) saat pertama kali dijalankan.

#### B. Menjalankan Back-End (Flask)
```powershell
cd "e:\Sistem Paperless Berbasis Web\backend"
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
copy .env.example .env
python app.py
```
Server Flask berjalan di `http://localhost:5000` (endpoint cek kesehatan: `GET /api/health`).

#### C. Menjalankan Front-End (Portal Utama React CRA)
```powershell
cd "e:\Sistem Paperless Berbasis Web\frontend"
npm install
copy .env.example .env
npm start
```
Pastikan pada `frontend/.env` nilai `REACT_APP_API_BASE_URL=http://localhost:5000/api` untuk pengembangan lokal. Aplikasi berjalan di `http://localhost:3000`.

#### D. Menjalankan Modul Opsional Vite + FastAPI
- **Back-End FastAPI:** `uvicorn main:app --reload --port 8000` di folder `backend/`.
- **Front-End Vite:** `npm run dev` di folder `frontend/` (berjalan di `http://localhost:5173`, menggunakan `VITE_API_BASE_URL=http://localhost:8000`).

### 5.3 Daftar Environment Variables (`.env`)

> **Penting:** Jangan pernah mengunggah (*commit*) file `.env` asli yang berisi kredensial produksi ke repositori GitHub. Gunakan `.env.example` sebagai acuan.

#### Variabel Back-End (`backend/.env.example`)

| Nama Variabel | Contoh / Nilai Default | Fungsi |
| :--- | :--- | :--- |
| `FLASK_APP` | `app.py` | Menentukan modul utama aplikasi Flask. |
| `FLASK_ENV` | `production` | Mode lingkungan eksekusi Flask. |
| `FLASK_DEBUG` | `0` | Menonaktifkan mode debug pada server produksi (`1` hanya untuk lokal). |
| `PORT` | `5000` | Port HTTP tempat server Flask/Gunicorn berjalan. |
| `SECRET_KEY` | String acak minimal 32 karakter | Kunci rahasia penandatanganan token JWT `HS256` dan sesi Flask. |
| `DATABASE_URL` | `mysql+pymysql://root:@localhost:3306/paperless_db?charset=utf8mb4` | URI koneksi database (mendukung MySQL Cloud, PostgreSQL, maupun SQLite). |
| `CORS_ORIGINS` | `https://nama-project-anda.vercel.app,http://localhost:3000,http://localhost:5173` | Daftar domain Front-End yang diizinkan mengakses REST API (pisahkan dengan koma). |
| `API_BASE_URL` | `https://api-paperless-anda.onrender.com` | URL publik Back-End yang digunakan seeder untuk membentuk `image_url` aset Ishihara. |

#### Variabel Front-End (`frontend/.env.example`)

| Nama Variabel | Contoh / Nilai Produksi | Fungsi |
| :--- | :--- | :--- |
| `REACT_APP_API_BASE_URL` | `https://url-backend-flask-anda.onrender.com/api` | URL dasar API Flask untuk aplikasi utama (Create React App). |
| `VITE_API_BASE_URL` | `https://url-backend-fastapi-anda.onrender.com` | URL dasar API FastAPI untuk modul lembar kerja Vite (`TesDasar`/`TesPenalaran`). |

### 5.4 Informasi Deployment Hosting & Database Produksi

Isi rincian di bawah ini sesuai akun hosting produksi perusahaan saat proses serah terima akhir:

| Komponen | Platform / Layanan | Lokasi / Konfigurasi Produksi |
| :--- | :--- | :--- |
| **Front-End Hosting** | Vercel / Netlify *(isi sesuai platform aktif)* | URL Produksi: `[URL_HOSTING_PRODUKSI]`<br>Build Command: `npm run build` (`react-scripts build`)<br>Output Directory: `build` |
| **Back-End Hosting** | Render / Railway / VPS *(isi sesuai platform aktif)* | URL API: `[URL_API_PRODUKSI]`<br>Start Command (`backend/Procfile`): `web: gunicorn wsgi:app --bind 0.0.0.0:$PORT --workers 2 --threads 4 --timeout 120`<br>Runtime (`backend/runtime.txt`): `python-3.12.5` |
| **Database Produksi** | Cloud MySQL (Railway/Aiven/TiDB/cPanel) atau PostgreSQL (Render/Supabase/Neon) | Nama DB: `paperless_db` (diset melalui `DATABASE_URL` pada environment variable Back-End) |
| **Kredensial & Akses** | Diserahkan terpisah secara aman kepada Tim IT | Akun repositori GitHub, dashboard hosting Front-End/Back-End, kredensial database produksi, dan akun `Super Admin` aktif. |
