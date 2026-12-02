import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { participantApi, testApi } from '../../services/api';
import './Participant.css';

function ParticipantForm() {
  const navigate = useNavigate();

  const [availableTests, setAvailableTests] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    nik: '',
    email: '',
    phone: '',
    position: 'Departemen Cutting',
    education: 'SMA / SMK Sederajat',
    testId: 'TEST-PEN',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchTests = async () => {
      try {
        const tests = await testApi.getTests();
        if (Array.isArray(tests) && tests.length > 0) {
          setAvailableTests(tests);
          const defaultTest = tests.find((t) => t.id === 'TEST-PEN') || tests[0];
          setFormData((prev) => ({
            ...prev,
            testId: defaultTest.id,
          }));
        }
      } catch (err) {
        console.error('Gagal memuat daftar tes:', err);
      }
    };
    fetchTests();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!formData.name.trim() || !formData.nik.trim() || !formData.email.trim() || !formData.phone.trim()) {
      setError('Semua kolom formulir wajib diisi dengan lengkap.');
      return;
    }

    if (!/^\d{16}$/.test(formData.nik.trim())) {
      setError('NIK harus berupa 16 digit angka.');
      return;
    }

    setLoading(true);

    try {
      const response = await participantApi.registerParticipant(formData);
      
      // Save participant data to session storage for the test session
      const savedParticipant = {
        ...(response.participant || {}),
        testId: formData.testId,
      };
      sessionStorage.setItem('currentParticipant', JSON.stringify(savedParticipant));
      sessionStorage.setItem('selectedTestId', formData.testId);
      
      if (response.already_completed) {
        alert('Anda tercatat telah menyelesaikan tes seleksi ini. Mengarahkan ke halaman hasil...');
        navigate('/participant/result');
      } else {
        navigate('/participant/instruction');
      }
    } catch (err) {
      console.error(err);
      setError(err.message || 'Gagal mendaftarkan peserta. Silakan coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="participant-container">
      <header className="participant-nav">
        <div className="participant-nav-brand">
          <span>📄</span>
          <span>Sistem Paperless Seleksi Pelamar</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <button
            type="button"
            className="btn-secondary"
            style={{ padding: "0.35rem 0.85rem", fontSize: "0.82rem", margin: 0 }}
            onClick={() => navigate("/participant/login")}
          >
            Sudah Terdaftar? Masuk ›
          </button>
          <span className="participant-nav-badge">Registrasi Peserta</span>
        </div>
      </header>

      <main className="participant-card-wrapper">
        <div className="participant-card">
          <div className="participant-header">
            <h1>Formulir Identitas Pelamar</h1>
            <p>Silakan isi data identitas Anda dengan benar sebelum memulai Tes Penalaran.</p>
          </div>

          {error && <div className="alert-box alert-danger">{error}</div>}

          <form onSubmit={handleSubmit} className="participant-form">
            <div className="form-group">
              <label htmlFor="name">Nama Lengkap Sesuai KTP *</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Contoh: Budi Santoso"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="nik">Nomor Induk Kependudukan (NIK - 16 Digit) *</label>
              <input
                id="nik"
                name="nik"
                type="text"
                maxLength={16}
                placeholder="Contoh: 3174123456789012"
                value={formData.nik}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Alamat Email Aktif *</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="nama@email.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone">Nomor Telepon / WhatsApp Aktif *</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="081234567890"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="education">Pendidikan Terakhir *</label>
              <select
                id="education"
                name="education"
                value={formData.education}
                onChange={handleChange}
              >
                <option value="SMA / SMK Sederajat">SMA / SMK Sederajat</option>
                <option value="D3">Diploma 3 (D3)</option>
                <option value="S1">Sarjana (S1)</option>
                <option value="S2">Magister (S2)</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="testId">Modul Tes yang Diikuti *</label>
              <select
                id="testId"
                name="testId"
                value={formData.testId}
                onChange={handleChange}
                style={{ fontWeight: '500' }}
              >
                {availableTests.length > 0 ? (
                  availableTests.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name} ({t.categoryName || t.category_name} - {t.questionCount} Soal, {t.duration} Menit)
                    </option>
                  ))
                ) : (
                  <>
                    <option value="TEST-PEN">Tes Penalaran (Penalaran - 30 Soal, 45 Menit)</option>
                    <option value="TEST-PSI">Tes Psikotes (Psikotes Big Five - 50 Soal, 30 Menit)</option>
                    <option value="TEST-BW">Tes Buta Warna (Kesehatan Ishihara - 14 Soal, 15 Menit)</option>
                  </>
                )}
              </select>
            </div>

            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Memproses Pendaftaran...' : 'Lanjut ke Instruksi Tes →'}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}

export default ParticipantForm;
