import React, { useEffect, useState, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { testApi, resultApi } from '../../services/api';
import './Participant.css';

function TestPage() {
  const navigate = useNavigate();

  const [participant, setParticipant] = useState(null);
  const [testData, setTestData] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({}); // { [question_db_id]: 'A' }
  const [timeLeft, setTimeLeft] = useState(30 * 60); // in seconds
  const [submitting, setSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);
  const startTimeRef = useRef(Date.now());

  // Load participant and questions
  useEffect(() => {
    const stored = sessionStorage.getItem('currentParticipant');
    if (!stored) {
      navigate('/participant/register');
      return;
    }

    const parsed = (() => {
      try {
        return JSON.parse(stored);
      } catch (e) {
        return null;
      }
    })();

    if (!parsed) {
      navigate('/participant/register');
      return;
    }

    setParticipant(parsed);
    const targetTestId = sessionStorage.getItem('selectedTestId') || parsed.testId || parsed.test_id;

    const loadQuestions = async () => {
      try {
        let response = null;
        if (targetTestId) {
          response = await testApi.getQuestionsByTest(targetTestId);
        }
        if (!response || !response.questions || response.questions.length === 0) {
          response = await testApi.getActiveQuestions(targetTestId);
        }

        if (response.questions && response.questions.length > 0) {
          setQuestions(response.questions);
          setTestData(response.test);
          const durationSeconds = (response.duration || response.test?.duration || 30) * 60;
          setTimeLeft(durationSeconds);
        } else {
          alert('Belum ada bank soal aktif pada sistem untuk tes ini.');
        }
      } catch (err) {
        console.error('Gagal memuat soal:', err);
        alert('Gagal memuat soal tes dari backend.');
      } finally {
        setLoading(false);
      }
    };

    loadQuestions();
  }, [navigate]);

  // Handle Submit
  const handleSubmit = useCallback(async () => {
    if (submitting) return;
    setSubmitting(true);

    try {
      const elapsedSeconds = Math.round((Date.now() - startTimeRef.current) / 1000);
      const minutes = Math.floor(elapsedSeconds / 60);
      const seconds = elapsedSeconds % 60;
      const durationSpent = `${minutes}m ${seconds}s`;

      const response = await resultApi.submitTest({
        participantId: participant.id,
        testId: testData?.id || sessionStorage.getItem('selectedTestId') || participant?.testId || 'TEST-PEN',
        answers: answers,
        durationSpent: durationSpent,
      });

      // Save result for the ResultPage
      sessionStorage.setItem('testResult', JSON.stringify(response.result));
      sessionStorage.setItem('currentParticipant', JSON.stringify(response.participant));

      navigate('/participant/result');
    } catch (err) {
      console.error('Gagal mengumpulkan tes:', err);
      alert('Terjadi kesalahan saat mengumpulkan tes. Silakan coba lagi.');
      setSubmitting(false);
    }
  }, [submitting, participant, testData, answers, navigate]);

  // Countdown Timer
  useEffect(() => {
    if (loading || submitting || questions.length === 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          alert('Waktu tes telah habis! Lembar jawaban Anda akan dikumpulkan secara otomatis.');
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [loading, submitting, questions, handleSubmit]);

  const handleSelectOption = (questionDbId, optionKey) => {
    setAnswers((prev) => ({
      ...prev,
      [questionDbId]: optionKey,
    }));
  };

  const currentQ = questions[currentIndex];
  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  if (loading) {
    return (
      <div className="participant-container">
        <div className="participant-card-wrapper">
          <p>Memuat lembar tes penalaran...</p>
        </div>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="participant-container">
        <div className="participant-card-wrapper">
          <div className="participant-card">
            <h2>Tidak ada soal tersedia</h2>
            <p>Silakan hubungi admin untuk mengaktifkan paket soal tes.</p>
            <button className="btn-secondary" onClick={() => navigate('/participant/register')}>
              Kembali
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="participant-container">
      {/* HEADER NAV */}
      <header className="participant-nav">
        <div className="participant-nav-brand">
          <span>📄</span>
          <span>{testData?.name || 'Tes Penalaran Seleksi Pelamar'}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span style={{ fontSize: '0.9rem', color: '#64748b' }}>
            Kandidat: <strong style={{ color: '#1e293b' }}>{participant?.name}</strong>
          </span>
          <button
            type="button"
            className="btn-primary"
            style={{ padding: '0.4rem 1rem', fontSize: '0.85rem', margin: 0 }}
            onClick={() => {
              if (window.confirm('Apakah Anda yakin ingin menyelesaikan tes sekarang?')) {
                handleSubmit();
              }
            }}
            disabled={submitting}
          >
            {submitting ? 'Mengumpulkan...' : 'Selesai & Kumpulkan'}
          </button>
        </div>
      </header>

      {/* TEST WORKSPACE */}
      <div className="test-layout">
        {/* MAIN QUESTION WORKSPACE */}
        <main className="test-main">
          {currentQ && (
            <div className="question-box">
              <div className="question-meta">
                <span className="question-number-badge">
                  Soal Nomor {currentIndex + 1} dari {questions.length}
                </span>
                <span className="question-category-badge">
                  {currentQ.category} • {currentQ.level}
                </span>
              </div>

              <div className="question-text">{currentQ.question}</div>

              {/* TAMPILAN GAMBAR SOAL (JIKA ADA: ISHIHARA / PENALARAN) */}
              {(currentQ.imageUrl || currentQ.image_url) && (() => {
                const rawUrl = currentQ.imageUrl || currentQ.image_url;
                const apiBase = (process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000/api').replace(/\/api\/?$/, '');
                let resolvedUrl = rawUrl;
                const isIshihara = rawUrl.includes('/static/ishihara/');
                if (isIshihara) {
                  const fname = rawUrl.split('/static/ishihara/')[1];
                  resolvedUrl = process.env.REACT_APP_API_BASE_URL ? `${apiBase}/static/ishihara/${fname}` : rawUrl;
                } else if (rawUrl.includes('/static/penalaran/')) {
                  const fname = rawUrl.split('/static/penalaran/')[1];
                  resolvedUrl = process.env.REACT_APP_API_BASE_URL ? `${apiBase}/static/penalaran/${fname}` : rawUrl;
                }
                return (
                  <div className="question-image-box">
                    <img
                      src={resolvedUrl}
                      alt={`Gambar Soal Nomor ${currentIndex + 1}`}
                      className={isIshihara ? 'question-image' : 'question-image question-image-rect'}
                      onError={(e) => {
                        if (rawUrl && rawUrl.includes('/static/ishihara/')) {
                          const fname = rawUrl.split('/static/ishihara/')[1];
                          e.target.src = `/static/ishihara/${fname}`;
                        } else if (rawUrl && rawUrl.includes('/static/penalaran/')) {
                          const fname = rawUrl.split('/static/penalaran/')[1];
                          e.target.src = `/static/penalaran/${fname}`;
                        }
                      }}
                    />
                  </div>
                );
              })()}

              <div className="options-list">
                {(currentQ.options && currentQ.options.length > 0
                  ? currentQ.options
                  : [
                      { key: 'A', text: currentQ.optionA || currentQ.option_a },
                      { key: 'B', text: currentQ.optionB || currentQ.option_b },
                      { key: 'C', text: currentQ.optionC || currentQ.option_c },
                      { key: 'D', text: currentQ.optionD || currentQ.option_d },
                      ...(currentQ.optionE || currentQ.option_e
                        ? [{ key: 'E', text: currentQ.optionE || currentQ.option_e }]
                        : []),
                    ].filter((o) => o.text)
                ).map((opt) => {
                  const isSelected = answers[currentQ.db_id] === opt.key;
                  const optText = String(opt.text || '');
                  const isOptImage = optText.includes('/static/') || /\.(png|jpe?g|webp)$/i.test(optText);
                  let resolvedOptUrl = optText;
                  if (isOptImage && optText.includes('/static/penalaran/')) {
                    const apiBase = (process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000/api').replace(/\/api\/?$/, '');
                    const fname = optText.split('/static/penalaran/')[1];
                    resolvedOptUrl = process.env.REACT_APP_API_BASE_URL ? `${apiBase}/static/penalaran/${fname}` : optText;
                  }
                  return (
                    <div
                      key={opt.key}
                      className={`option-item ${isSelected ? 'selected' : ''}`}
                      onClick={() => handleSelectOption(currentQ.db_id, opt.key)}
                    >
                      <div className="option-key">{opt.key}</div>
                      <div className="option-content">
                        {isOptImage ? (
                          <img
                            src={resolvedOptUrl}
                            alt={`Pilihan ${opt.key}`}
                            className="option-image"
                            onError={(e) => {
                              if (optText.includes('/static/penalaran/')) {
                                const fname = optText.split('/static/penalaran/')[1];
                                e.target.src = `/static/penalaran/${fname}`;
                              }
                            }}
                          />
                        ) : (
                          opt.text
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ACTIONS */}
          <div className="test-actions">
            <button
              type="button"
              className="btn-secondary"
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
            >
              ← Soal Sebelumnya
            </button>

            {currentIndex < questions.length - 1 ? (
              <button
                type="button"
                className="btn-primary"
                style={{ margin: 0 }}
                onClick={() => setCurrentIndex((prev) => Math.min(questions.length - 1, prev + 1))}
              >
                Soal Berikutnya →
              </button>
            ) : (
              <button
                type="button"
                className="btn-primary"
                style={{ margin: 0, backgroundColor: '#10b981' }}
                onClick={() => {
                  if (window.confirm('Anda sudah di akhir soal. Kumpulkan tes sekarang?')) {
                    handleSubmit();
                  }
                }}
                disabled={submitting}
              >
                {submitting ? 'Mengumpulkan...' : 'Kumpulkan Semua Jawaban'}
              </button>
            )}
          </div>
        </main>

        {/* SIDEBAR NAVIGATION */}
        <aside className="test-sidebar">
          <div className="timer-box">
            <div className="timer-label">Sisa Waktu</div>
            <div className={`timer-display ${timeLeft < 300 ? 'warning' : ''}`}>
              {formatTime(timeLeft)}
            </div>
          </div>

          <div className="nav-grid-title">Navigasi Nomor Soal</div>
          <div className="question-nav-grid">
            {questions.map((q, idx) => {
              const isAnswered = answers[q.db_id] !== undefined;
              const isActive = idx === currentIndex;
              return (
                <button
                  key={q.db_id}
                  type="button"
                  className={`nav-grid-btn ${isAnswered ? 'answered' : ''} ${isActive ? 'active' : ''}`}
                  onClick={() => setCurrentIndex(idx)}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div style={{ marginTop: 'auto', fontSize: '0.82rem', color: '#64748b' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
              <div style={{ width: 12, height: 12, background: '#10b981', borderRadius: 3 }} />
              <span>Sudah dijawab ({Object.keys(answers).length})</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{ width: 12, height: 12, background: '#cbd5e1', borderRadius: 3 }} />
              <span>Belum dijawab ({questions.length - Object.keys(answers).length})</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default TestPage;
