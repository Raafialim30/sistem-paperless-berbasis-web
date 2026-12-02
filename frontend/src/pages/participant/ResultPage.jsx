import React, { useEffect, useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { participantApi } from '../../services/api';
import './Participant.css';

function ResultPage() {
  const navigate = useNavigate();
  const [result, setResult] = useState(null);
  const [participant, setParticipant] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedRes = sessionStorage.getItem('testResult');
    const storedPart = sessionStorage.getItem('currentParticipant');

    let parsedPart = null;
    let parsedRes = null;

    if (storedPart) {
      try {
        parsedPart = JSON.parse(storedPart);
        setParticipant(parsedPart);
      } catch (e) {
        console.warn('Gagal parse data participant di session:', e);
      }
    }

    if (storedRes) {
      try {
        parsedRes = JSON.parse(storedRes);
        setResult(parsedRes);
      } catch (e) {
        console.warn('Gagal parse data testResult di session:', e);
      }
    }

    // Tarik summary dari backend jika participant ada tetapi result belum lengkap di session
    if (parsedPart && parsedPart.id && (!parsedRes || parsedRes.score === undefined || parsedRes.score === null)) {
      participantApi.getParticipantSummary(parsedPart.id)
        .then((sumData) => {
          if (sumData && sumData.result) {
            setResult(sumData.result);
            sessionStorage.setItem('testResult', JSON.stringify(sumData.result));
          }
          if (sumData && sumData.participant) {
            setParticipant(sumData.participant);
          }
        })
        .catch((err) => {
          console.warn('Catatan API getParticipantSummary:', err);
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  // Parsing data dimensi psikotes secara aman (mendukung format Objek maupun string JSON)
  const parsedDimensions = useMemo(() => {
    const raw = result?.dimensionScores;
    if (!raw) return null;
    if (typeof raw === 'object' && !Array.isArray(raw)) return raw;
    if (typeof raw === 'string') {
      try {
        const parsed = JSON.parse(raw);
        if (typeof parsed === 'object' && parsed !== null && !Array.isArray(parsed)) {
          return parsed;
        }
      } catch (e) {
        return null;
      }
    }
    return null;
  }, [result]);

  const isPsikotes = Boolean(
    parsedDimensions ||
    result?.testId === 'TEST-PSI' ||
    (result?.test && String(result.test).toLowerCase().includes('psikotes'))
  );

  const isPassed = result?.status === 'Lulus';

  const getLevelClass = (level) => {
    const lvl = String(level || '').toLowerCase();
    if (lvl.includes('sangat tinggi')) return 'level-sangat-tinggi';
    if (lvl.includes('tinggi')) return 'level-tinggi';
    if (lvl.includes('sedang')) return 'level-sedang';
    return 'level-rendah';
  };

  const getBarFillClass = (code) => {
    const c = String(code || '').toUpperCase();
    if (c === 'EXT') return 'bar-ext';
    if (c === 'AGR') return 'bar-agr';
    if (c === 'CON') return 'bar-con';
    if (c === 'EST') return 'bar-est';
    return 'bar-opn';
  };

  const handleLogout = () => {
    if (window.confirm('Apakah Anda ingin keluar dari sesi portal pelamar?')) {
      sessionStorage.removeItem('currentParticipant');
      sessionStorage.removeItem('testResult');
      sessionStorage.removeItem('selectedTestId');
      navigate('/participant/login');
    }
  };

  if (loading) {
    return (
      <div className="participant-container">
        <div className="participant-card-wrapper">
          <div className="participant-card" style={{ textAlign: 'center', padding: '2.5rem' }}>
            <p style={{ margin: 0, color: '#64748b', fontSize: '1rem' }}>
              Memuat lembar evaluasi hasil ujian...
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Tampilan cadangan jika belum ada data tes atau sesi belum ada
  if (!result && !participant) {
    return (
      <div className="participant-container">
        <header className="participant-nav">
          <div className="participant-nav-brand">
            <span>📄</span>
            <span>Sistem Paperless Seleksi Pelamar</span>
          </div>
        </header>

        <main className="participant-card-wrapper">
          <div className="participant-card" style={{ textAlign: 'center', maxWidth: '520px' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📋</div>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.5rem' }}>
              Belum Ada Data Hasil Ujian
            </h2>
            <p style={{ color: '#64748b', fontSize: '0.95rem', lineHeight: 1.5, marginBottom: '1.75rem' }}>
              Anda belum memiliki sesi ujian aktif atau hasil tes yang tersimpan di browser ini. Silakan buka modul tes yang tersedia untuk memulai asesmen.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Link to="/participant/tests" className="btn-primary" style={{ textDecoration: 'none' }}>
                Buka Pusat Ujian / Tes Seleksi →
              </Link>
              <Link to="/participant/login" className="btn-result-action secondary" style={{ textDecoration: 'none', justifyContent: 'center' }}>
                Halaman Masuk Pelamar
              </Link>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="participant-container">
      {/* NAVBAR */}
      <header className="participant-nav">
        <div className="participant-nav-brand">
          <span>📄</span>
          <span>Sistem Paperless Seleksi Pelamar</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span className="participant-nav-badge">Laporan Resmi Hasil Tes</span>
          <button
            type="button"
            className="btn-result-action secondary"
            style={{ padding: '0.4rem 0.85rem', fontSize: '0.82rem' }}
            onClick={() => window.print()}
          >
            🖨 Cetak / PDF
          </button>
        </div>
      </header>

      {/* CONTENT */}
      <main className="participant-card-wrapper">
        <div className="participant-card result-card-large">
          
          {/* HEADER SELESAI */}
          <div className="participant-header" style={{ marginBottom: '1.5rem' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: '#ecfdf5', color: '#059669', padding: '0.35rem 0.9rem', borderRadius: '9999px', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.75rem' }}>
              ✓ Pengerjaan Ujian Telah Selesai
            </div>
            <h1>Hasil Penilaian Assessment Online</h1>
            <p style={{ margin: 0 }}>
              Modul: <strong>{result?.test || 'Tes Seleksi Pelamar'}</strong> &bull; Kandidat: <strong>{participant?.name || result?.name || '-'}</strong>
            </p>
          </div>

          {/* HERO SCORE & STATUS BOX */}
          <div className="result-hero-box">
            <div className="result-hero-main">
              <div className={`result-score-circle ${isPsikotes ? 'psikotes' : (isPassed ? 'passed' : 'failed')}`}>
                <span className="result-score-val">{result ? result.score : 0}</span>
                <span className="result-score-label">
                  {isPsikotes ? 'Skor Indeks' : 'Skor Akhir'}
                </span>
              </div>

              <div>
                <span className={`result-badge ${isPsikotes ? 'psikotes' : (isPassed ? 'passed' : 'failed')}`}>
                  {isPsikotes ? '✓ Profil Kepribadian Terpetakan' : `Status: ${result?.status || 'Selesai'}`}
                </span>
                <h2 style={{ margin: '0.35rem 0', fontSize: '1.4rem', color: '#0f172a', fontWeight: 800 }}>
                  {result?.test || 'Tes Seleksi'}
                </h2>
                <p style={{ margin: 0, fontSize: '0.92rem', color: '#475569' }}>
                  Kategori Evaluasi: <strong>{result?.category || 'Terekam'}</strong> &bull; Durasi: <strong>{result?.duration || '15m 00s'}</strong>
                </p>
              </div>
            </div>

            <div style={{ textAlign: 'right' }}>
              <span style={{ fontSize: '0.8rem', color: '#64748b', display: 'block', textTransform: 'uppercase', fontWeight: 700 }}>
                Tanggal Pelaksanaan
              </span>
              <strong style={{ fontSize: '1rem', color: '#1e293b' }}>
                {result?.date || new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
              </strong>
            </div>
          </div>

          {/* STATS ROW (OBJECTIVE TEST) */}
          {!isPsikotes && (
            <div className="result-stats-row">
              <div className="result-stat-card">
                <span className="result-stat-label">Total Butir Soal</span>
                <span className="result-stat-num">{result?.totalQuestions || 0} Soal</span>
              </div>
              <div className="result-stat-card">
                <span className="result-stat-label">Jawaban Benar</span>
                <span className="result-stat-num correct">{result?.correctAnswers ?? 0}</span>
              </div>
              <div className="result-stat-card">
                <span className="result-stat-label">Jawaban Salah</span>
                <span className="result-stat-num wrong">{result?.wrongAnswers ?? 0}</span>
              </div>
              <div className="result-stat-card">
                <span className="result-stat-label">Ambang Kelulusan</span>
                <span className="result-stat-num" style={{ color: '#2563eb' }}>
                  {result?.testId === 'TEST-BW' ? '80 Poin' : '70 Poin'}
                </span>
              </div>
            </div>
          )}

          {/* PSYCHOMETRIC BIG FIVE DIMENSIONS */}
          {isPsikotes && parsedDimensions && (
            <section className="psychometric-section">
              <div className="psychometric-header">
                <div className="psychometric-title">
                  <h3>Pemetaan 5 Dimensi Kepribadian (Big Five Personality)</h3>
                  <p>Distribusi skor kecenderungan karakter kerja berdasarkan respon skala Likert (1-5):</p>
                </div>
                {result?.category && (
                  <span className="dominant-trait-pill">
                    ⭐ {result.category}
                  </span>
                )}
              </div>

              <div className="dimensions-grid">
                {Object.entries(parsedDimensions).map(([key, dim]) => {
                  if (!dim || typeof dim !== 'object') return null;
                  const code = dim.code || key.substring(0, 3).toUpperCase();
                  const name = dim.name || key;
                  const level = dim.level || 'Sedang';
                  const trait = dim.trait || key;
                  const avg = dim.average !== undefined ? dim.average : '-';
                  const pct = Number(dim.percentage) || 0;
                  const desc = dim.description || '';

                  return (
                    <div key={key} className="dimension-card">
                      <div className="dimension-card-top">
                        <div className="dimension-name-area">
                          <span className="dim-code-badge">{code}</span>
                          <strong>{name}</strong>
                        </div>
                        <span className={`dim-level-badge ${getLevelClass(level)}`}>
                          Tingkat: {level}
                        </span>
                      </div>

                      <div className="dimension-scores-row">
                        <span>Karakteristik: <strong>{trait}</strong></span>
                        <span>
                          Rata-rata: <strong>{avg} / 5.00</strong> ({pct}%)
                        </span>
                      </div>

                      <div className="dimension-bar-wrapper">
                        <div
                          className={`dimension-bar-fill ${getBarFillClass(code)}`}
                          style={{ width: `${Math.min(100, Math.max(8, pct))}%` }}
                        />
                      </div>

                      {desc && (
                        <p className="dimension-desc-text">
                          {desc}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* CANDIDATE INFO BOX */}
          <div className="result-info-box">
            <h3>Rincian Data Kandidat Pelamar:</h3>
            <div className="instruction-info-grid">
              <div className="info-item">
                <span>Nama Lengkap</span>
                <strong>{participant?.name || result?.name || '-'}</strong>
              </div>
              <div className="info-item">
                <span>Nomor Induk Kependudukan (NIK)</span>
                <strong>{participant?.nik || result?.nik || '-'}</strong>
              </div>
              <div className="info-item">
                <span>Posisi Seleksi</span>
                <strong>{participant?.position || '-'}</strong>
              </div>
              <div className="info-item">
                <span>Pendidikan Terakhir</span>
                <strong>{participant?.education || '-'}</strong>
              </div>
            </div>

            <p style={{ fontSize: '0.85rem', color: '#64748b', marginTop: '1rem', lineHeight: 1.5, marginBottom: 0 }}>
              Hasil asesmen ini telah terenkripsi dan tercatat secara permanen di database seleksi rekrutmen. Tim HRD akan menghubungi Anda melalui email atau telepon untuk informasi tahap seleksi berikutnya.
            </p>
          </div>

          {/* ACTION BUTTONS (KEMBALI KE DAFTAR TES, DASBOR, CETAK, LOGOUT) */}
          <div className="result-actions-bar">
            <Link
              to="/participant/tests"
              className="btn-result-action primary"
            >
              ← Kembali ke Daftar Tes
            </Link>

            <Link
              to="/participant/dashboard"
              className="btn-result-action secondary"
            >
              📊 Buka Dasbor Pelamar
            </Link>

            <button
              type="button"
              className="btn-result-action secondary"
              onClick={() => window.print()}
            >
              🖨 Cetak / Simpan PDF
            </button>

            <button
              type="button"
              className="btn-result-action secondary"
              style={{ color: '#dc2626' }}
              onClick={handleLogout}
            >
              🚪 Keluar Sesi
            </button>
          </div>

        </div>
      </main>
    </div>
  );
}

export default ResultPage;
