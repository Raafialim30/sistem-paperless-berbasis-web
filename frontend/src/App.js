import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// =====================================
// SUPER ADMIN
// =====================================
import SuperAdminLogin from "./pages/superadmin/SuperAdminLogin";
import SuperAdminLayout from "./components/SuperAdminLayout";

import SuperAdminDashboard from "./pages/superadmin/SuperAdminDashboard";
import SuperAdminAdminManagement from "./pages/superadmin/AdminManagement";
import ParticipantManagement from "./pages/superadmin/ParticipantManagement";
import QuestionBank from "./pages/superadmin/QuestionBank";
import TestManagement from "./pages/superadmin/TestManagement";
import CategoryManagement from "./pages/superadmin/CategoryManagement";
import ResultManagement from "./pages/superadmin/ResultManagement";
import AuditLog from "./pages/superadmin/AuditLog";
import SuperAdminProfile from "./pages/superadmin/SuperAdminProfile";
import SystemSettings from "./pages/superadmin/SystemSettings";

// =====================================
// ADMIN
// =====================================
import AdminLogin from "./pages/admin/AdminLogin";
import AdminLayout from "./components/AdminLayout";
import AdminQuestionBank from "./pages/admin/AdminQuestionBank";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminParticipantManagement from "./pages/admin/AdminParticipantManagement";
import AdminManagement from "./pages/admin/AdminManagement";
import AdminQuestionForm from "./pages/admin/AdminQuestionForm";
// Import file dari folder admin dengan nama variabel terpisah
import AdminTestManagement from "./pages/admin/TestManagement";
import AdminResultManagement from "./pages/admin/ResultManagement";

// =====================================
// PESERTA / PELAMAR
// =====================================
import ParticipantLayout from "./components/ParticipantLayout";
import ParticipantLogin from "./pages/participant/ParticipantLogin";
import ParticipantDashboard from "./pages/participant/ParticipantDashboard";
import ParticipantTestCenter from "./pages/participant/ParticipantTestCenter";
import ParticipantResult from "./pages/participant/ParticipantResult";
import ParticipantProfile from "./pages/participant/ParticipantProfile";
import ParticipantForm from "./pages/participant/ParticipantForm";
import InstructionPage from "./pages/participant/InstructionPage";
import TestPage from "./pages/participant/TestPage";
import ResultPage from "./pages/participant/ResultPage";


function App() {
  return (
    <Router>

      <Routes>

        {/* =====================================
            SUPER ADMIN LOGIN
        ====================================== */}

        <Route
          path="/superadmin/login"
          element={<SuperAdminLogin />}
        />


        {/* =====================================
            SUPER ADMIN LAYOUT
        ====================================== */}

        <Route
          path="/superadmin"
          element={<SuperAdminLayout />}
        >

          {/* Dashboard */}
          <Route
            path="dashboard"
            element={<SuperAdminDashboard />}
          />

          {/* Kelola Admin */}
          <Route
            path="admin"
            element={<SuperAdminAdminManagement />}
          />

          {/* Kelola Peserta */}
          <Route
            path="participant"
            element={<ParticipantManagement />}
          />

          {/* Bank Soal */}
          <Route
            path="questions"
            element={<QuestionBank />}
          />

          {/* Pengelolaan Tes */}
          <Route
            path="tests"
            element={<TestManagement />}
          />

          {/* Kategori Nilai */}
          <Route
            path="categories"
            element={<CategoryManagement />}
          />

          {/* Hasil Tes */}
          <Route
            path="results"
            element={<ResultManagement />}
          />

          {/* Audit Log */}
          <Route
            path="audit-log"
            element={<AuditLog />}
          />

          {/* Profil */}
          <Route
            path="profile"
            element={<SuperAdminProfile />}
          />

          {/* Pengaturan Sistem */}
          <Route
            path="settings"
            element={<SystemSettings />}
          />

        </Route>


        {/* =====================================
            ADMIN LOGIN
        ====================================== */}

        <Route
          path="/admin/login"
          element={<AdminLogin />}
        />


        {/* =====================================
            ADMIN LAYOUT
        ====================================== */}

        <Route
          path="/admin"
          element={<AdminLayout />}
        >

          {/* Dashboard Admin */}
          <Route
            path="dashboard"
            element={<AdminDashboard />}
          />

          {/* Kelola Peserta */}
          <Route
            path="participant"
            element={<AdminParticipantManagement />}
          />

          {/* Kelola Admin */}
          <Route
            path="management"
            element={<AdminManagement />}
          />

          {/* Daftar Soal */}
          <Route
            path="questions"
            element={<AdminQuestionBank />}
          />

          {/* Tambah Soal Admin */}
          <Route
            path="questions/form"
            element={<AdminQuestionForm />}
          />

          {/* Pengelolaan Tes Admin */}
          <Route
            path="tests"
            element={<AdminTestManagement />}
          />

          {/* Hasil Tes Admin */}
          <Route
            path="results"
            element={<AdminResultManagement />}
          />

        </Route>


        {/* =====================================
            PORTAL PELAMAR / KANDIDAT
        ====================================== */}

        {/* Login & Registrasi Pelamar */}
        <Route
          path="/participant/login"
          element={<ParticipantLogin />}
        />

        {/* Portal Pelamar dengan Layout & Sidebar */}
        <Route
          path="/participant"
          element={<ParticipantLayout />}
        >
          {/* Default redirect ke dashboard */}
          <Route
            index
            element={<Navigate to="dashboard" replace />}
          />

          {/* Dasbor Pelamar */}
          <Route
            path="dashboard"
            element={<ParticipantDashboard />}
          />

          {/* Pusat Ujian / Modul Tes */}
          <Route
            path="tests"
            element={<ParticipantTestCenter />}
          />

          {/* Hasil & Evaluasi */}
          <Route
            path="results"
            element={<ParticipantResult />}
          />

          {/* Profil Pelamar */}
          <Route
            path="profile"
            element={<ParticipantProfile />}
          />
        </Route>

        {/* Sesi Lembar Ujian Mandiri */}
        <Route
          path="/participant/register"
          element={<ParticipantForm />}
        />

        <Route
          path="/participant/instruction"
          element={<InstructionPage />}
        />

        <Route
          path="/participant/test"
          element={<TestPage />}
        />

        <Route
          path="/participant/result"
          element={<ResultPage />}
        />


        {/* =====================================
            DEFAULT: Mengarahkan langsung ke portal pelamar
        ====================================== */}

        <Route
          path="/"
          element={
            <Navigate
              to="/participant/login"
              replace
            />
          }
        />

      </Routes>

    </Router>
  );
}

export default App;