import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { testApi } from '../../services/api';
import './Participant.css';

function InstructionPage() {
  const navigate = useNavigate();
  const [participant, setParticipant] = useState(null);
  const [testInfo, setTestInfo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = sessionStorage.getItem('currentParticipant');
    if (!stored) {
      navigate('/participant/register');
      return;
    }

    let parsedParticipant = null;
    try {
      parsedParticipant = JSON.parse(stored);
      setParticipant(parsedParticipant);
    } catch (e) {
      navigate('/participant/register');
      return;
    }

    const testId = sessionStorage.getItem('selectedTestId') || parsedParticipant?.testId || parsedParticipant?.test_id;

    const fetchTest = async () => {
      try {
        let test = null;
        if (testId) {
          test = await testApi.getTest(testId);
        }
        if (!test) {
          test = await testApi.getActiveTest();
        }
        setTestInfo(test);
      } catch (err) {
        console.error('Gagal mengambil data tes:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchTest();
  }, [navigate]);

  const handleStartTest = () => {
    navigate('/participant/test');
  };

  if (loading) {
    return (
      <div className="participant-container">
        <div className="participant-card-wrapper">
          <p>Memuat informasi tes...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="participant-container">
      <header className="participant-nav">
        <div className="participant-nav-brand">
          <span>📄</span>
          <span>Sistem Paperless Seleksi Pelamar</span>
        </div>
        <span className="participant-nav-badge">Petunjuk Pelaksanaan</span>
      </header>

      <main className="participant-card-wrapper">
        <div className="participant-card">
          <div className="participant-header">
            <h1>Instruksi & Tata Tertib Tes</h1>
            <p>Harap membaca seluruh instruksi dengan seksama sebelum memulai.</p>
          </div>

          <div className="instruction-box">
            <h3 style={{ marginBottom: '1rem', fontSize: '1.05rem', color: '#1e293b' }}>
              Informasi Kandidat
            </h3>
            <div className="instruction-info-grid">
              <div className="info-item">
                <span>Nama Peserta</span>
                <strong>{participant?.name || '-'}</strong>
              </div>
              <div className="info-item">
                <span>Modul Tes</span>
                <strong style={{ color: '#2563eb' }}>{testInfo?.name || 'Tes Seleksi'}</strong>
              </div>
              <div className="info-item">
                <span>Jumlah Soal</span>
                <strong>{testInfo?.questionCount || 0} Soal</strong>
              </div>
              <div className="info-item">
                <span>Durasi Waktu</span>
                <strong>{testInfo?.duration || 30} Menit</strong>
              </div>
            </div>

            <h3 style={{ marginBottom: '0.75rem', fontSize: '1.05rem', color: '#1e293b' }}>
              Tata Tertib & Petunjuk:
            </h3>
            <ol className="rule-list">
              <li>Tes ini terdiri dari soal pilihan ganda (Logika Analitik, Verbal, Numerik, dan Penalaran Visual).</li>
              <li>Waktu pengerjaan akan dihitung mundur secara otomatis begitu tombol <strong>Mulai Kerjakan Tes</strong> ditekan.</li>
              <li>Setiap soal hanya memiliki <strong>1 (satu) jawaban benar</strong>.</li>
              <li>Gunakan panel nomor soal di sisi kanan untuk berpindah ke nomor soal yang diinginkan.</li>
              <li>Jawaban akan otomatis tersimpan setiap kali Anda memilih opsi jawaban.</li>
              <li>Jika waktu habis, sistem akan secara otomatis mengumpulkan jawaban Anda.</li>
            </ol>
          </div>

          <div style={{ display: 'flex', gap: '1rem' }}>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => navigate('/participant/register')}
            >
              ← Kembali ke Form
            </button>
            <button
              type="button"
              className="btn-primary"
              style={{ flex: 1 }}
              onClick={handleStartTest}
            >
              Mulai Kerjakan Tes Sekarang →
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

export default InstructionPage;
