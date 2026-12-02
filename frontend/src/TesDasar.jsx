import React, { useState } from "react";

const FASTAPI_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

export default function TesDasar({ onComplete }) {
  // Data Identitas
  const [identitas, setIdentitas] = useState({
    tanggal: new Date().toLocaleDateString("id-ID"),
    nama: "",
    pabrik: "Stella Cutting",
    pecahan: "",
  });

  // Bagian I: Hitungan Dasar (4 soal @ 5 poin = 20 poin)
  const [bagian1, setBagian1] = useState({
    soal1: "",   // 15+10=( 25 )
    soal2: "",   // 20-8=( 12 )
    soal3: "",   // 9÷3=( 3 )
    soal4_a: "", // ( a ) x ( b ) = 20
    soal4_b: "",
  });

  // Bagian II: Terjemahan Mandarin -> Inggris (6 soal @ 5 poin = 30 poin)
  const [bagian2, setBagian2] = useState({
    mobil: "",  // 汽车 Mobil -> car
    apel: "",   // 苹果 Apel -> apple
    pisang: "", // 香蕉 Pisang -> banana
    buku: "",   // 书本 Buku -> book / books
    ayah: "",   // 爸爸 Ayah -> father / dad
    ibu: "",    // 妈妈 Ibu -> mother / mom
  });

  // Bagian III: Soal Cerita Hitungan (5 soal @ 10 poin = 50 poin)
  const [bagian3, setBagian3] = useState({
    soal1: "", // 20 - 3 = 17
    soal2: "", // 8 + 5 = 13
    soal3: "", // 18 / 3 = 6
    soal4: "", // 12 / 3 = 4
    soal5: "", // 8 * 3 = 24
  });

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!identitas.nama.trim()) {
      setErrorMsg("Mohon isi Nama Lengkap pelamar pada tabel identitas di atas.");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    setLoading(true);
    setErrorMsg("");

    try {
      const payload = {
        tanggal: identitas.tanggal,
        nama: identitas.nama.trim(),
        pabrik: identitas.pabrik.trim(),
        jawaban_bagian1: bagian1,
        jawaban_bagian2: bagian2,
        jawaban_bagian3: bagian3,
      };

      const res = await fetch(`${FASTAPI_BASE_URL}/api/submit-tes1`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error("Gagal mengirim jawaban Tes Dasar.");
      }

      const data = await res.json();
      onComplete({
        pesertaId: data.peserta_id,
        nama: data.nama,
        tanggal: identitas.tanggal,
        pabrik: identitas.pabrik,
        skorTes1: data.skor_tes1,
        rincianTes1: data.rincian,
      });
    } catch (err) {
      console.error(err);
      setErrorMsg("Koneksi ke backend bermasalah: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="paper-exam-wrapper">
      <div className="paper-sheet">
        {/* KOP SURAT UJIAN (Persis Halaman 1 PDF) */}
        <div className="kop-container">
          <div className="kop-left-logo">
            <img
              src="/assets/logo_stella.png"
              alt="Logo Stella"
              className="stella-logo-img"
            />
          </div>
          <div className="kop-text">
            <h1 className="kop-title">
              Makalah Ujian Seleksi Karyawan Baru (Sederhana) 新生选拔考卷(简单) Stella
            </h1>
            <div className="kop-divider"></div>
            <p className="kop-sub">operation lean 发展部</p>
          </div>
        </div>

        {/* TABEL IDENTITAS PELAMAR */}
        <div className="identity-table-wrapper">
          <table className="identity-table">
            <tbody>
              <tr>
                <td className="id-col-header">
                  <div>日期</div>
                  <div className="id-sub">tgl</div>
                </td>
                <td className="id-col-input">
                  <input
                    type="text"
                    value={identitas.tanggal}
                    onChange={(e) =>
                      setIdentitas({ ...identitas, tanggal: e.target.value })
                    }
                    placeholder="Contoh: 27/11/2026"
                  />
                </td>
                <td className="id-col-header">
                  <div>姓名</div>
                  <div className="id-sub">nama</div>
                </td>
                <td className="id-col-input">
                  <input
                    type="text"
                    value={identitas.nama}
                    onChange={(e) =>
                      setIdentitas({ ...identitas, nama: e.target.value })
                    }
                    placeholder="Ketik Nama Lengkap Anda *"
                    required
                    style={{ fontWeight: 600, color: "#1e3a8a" }}
                  />
                </td>
                <td className="id-col-header">
                  <div>廠別</div>
                  <div className="id-sub">pabrik</div>
                </td>
                <td className="id-col-input">
                  <input
                    type="text"
                    value={identitas.pabrik}
                    onChange={(e) =>
                      setIdentitas({ ...identitas, pabrik: e.target.value })
                    }
                    placeholder="Departemen Cutting"
                  />
                </td>
                <td className="id-col-header">
                  <div>分數</div>
                  <div className="id-sub">pecahan</div>
                </td>
                <td className="id-col-input id-score-cell">
                  <span className="text-muted">(Diisi Penilai)</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {errorMsg && <div className="alert-box-error">{errorMsg}</div>}

        <form onSubmit={handleSubmit} className="exam-form">
          {/* ============================================================ */}
          {/* BAGIAN I: PERTANYAAN ISIAN YANG KOSONG (20 Poin)             */}
          {/* ============================================================ */}
          <div className="exam-section">
            <h2 className="section-title">
              一. Pertanyaan isian yang kosong ( masing-masing 5 poin , total) 填空題 (每題5分,共20分)
            </h2>
            <div className="section-content math-grid">
              <div className="math-item">
                <span className="math-label">15 + 10 = (</span>
                <input
                  type="text"
                  className="paper-underline-input"
                  value={bagian1.soal1}
                  onChange={(e) =>
                    setBagian1({ ...bagian1, soal1: e.target.value })
                  }
                  maxLength={6}
                />
                <span className="math-label">)</span>
              </div>

              <div className="math-item">
                <span className="math-label">20 - 8 = (</span>
                <input
                  type="text"
                  className="paper-underline-input"
                  value={bagian1.soal2}
                  onChange={(e) =>
                    setBagian1({ ...bagian1, soal2: e.target.value })
                  }
                  maxLength={6}
                />
                <span className="math-label">)</span>
              </div>

              <div className="math-item">
                <span className="math-label">9 ÷ 3 = (</span>
                <input
                  type="text"
                  className="paper-underline-input"
                  value={bagian1.soal3}
                  onChange={(e) =>
                    setBagian1({ ...bagian1, soal3: e.target.value })
                  }
                  maxLength={6}
                />
                <span className="math-label">)</span>
              </div>

              <div className="math-item">
                <span className="math-label">(</span>
                <input
                  type="text"
                  className="paper-underline-input"
                  value={bagian1.soal4_a}
                  onChange={(e) =>
                    setBagian1({ ...bagian1, soal4_a: e.target.value })
                  }
                  maxLength={6}
                />
                <span className="math-label">) × (</span>
                <input
                  type="text"
                  className="paper-underline-input"
                  value={bagian1.soal4_b}
                  onChange={(e) =>
                    setBagian1({ ...bagian1, soal4_b: e.target.value })
                  }
                  maxLength={6}
                />
                <span className="math-label">) = 20</span>
              </div>
            </div>
          </div>

          {/* ============================================================ */}
          {/* BAGIAN II: TERJEMAHAN MANDARIN KE INGGRIS (30 Poin)          */}
          {/* ============================================================ */}
          <div className="exam-section">
            <h2 className="section-title">
              二. Terjemahan dari Bahasa Mandarin ke Bahasa Inggris ( 5 poin untuk setiap pertanyaan, total) 汉译英(每空5分,共30分)
            </h2>
            <div className="section-content vocab-grid">
              <div className="vocab-item">
                <span className="vocab-label">汽车 Mobil (</span>
                <input
                  type="text"
                  className="paper-underline-input wide"
                  value={bagian2.mobil}
                  onChange={(e) =>
                    setBagian2({ ...bagian2, mobil: e.target.value })
                  }
                  placeholder="Terjemahan Inggris"
                />
                <span className="vocab-label">)</span>
              </div>

              <div className="vocab-item">
                <span className="vocab-label">苹果 Apel (</span>
                <input
                  type="text"
                  className="paper-underline-input wide"
                  value={bagian2.apel}
                  onChange={(e) =>
                    setBagian2({ ...bagian2, apel: e.target.value })
                  }
                  placeholder="Terjemahan Inggris"
                />
                <span className="vocab-label">)</span>
              </div>

              <div className="vocab-item">
                <span className="vocab-label">香蕉 Pisang (</span>
                <input
                  type="text"
                  className="paper-underline-input wide"
                  value={bagian2.pisang}
                  onChange={(e) =>
                    setBagian2({ ...bagian2, pisang: e.target.value })
                  }
                  placeholder="Terjemahan Inggris"
                />
                <span className="vocab-label">)</span>
              </div>

              <div className="vocab-item">
                <span className="vocab-label">书本 Buku (</span>
                <input
                  type="text"
                  className="paper-underline-input wide"
                  value={bagian2.buku}
                  onChange={(e) =>
                    setBagian2({ ...bagian2, buku: e.target.value })
                  }
                  placeholder="Terjemahan Inggris"
                />
                <span className="vocab-label">)</span>
              </div>

              <div className="vocab-item">
                <span className="vocab-label">爸爸 Ayah (</span>
                <input
                  type="text"
                  className="paper-underline-input wide"
                  value={bagian2.ayah}
                  onChange={(e) =>
                    setBagian2({ ...bagian2, ayah: e.target.value })
                  }
                  placeholder="Terjemahan Inggris"
                />
                <span className="vocab-label">)</span>
              </div>

              <div className="vocab-item">
                <span className="vocab-label">妈妈 Ibu (</span>
                <input
                  type="text"
                  className="paper-underline-input wide"
                  value={bagian2.ibu}
                  onChange={(e) =>
                    setBagian2({ ...bagian2, ibu: e.target.value })
                  }
                  placeholder="Terjemahan Inggris"
                />
                <span className="vocab-label">)</span>
              </div>
            </div>
          </div>

          {/* ============================================================ */}
          {/* BAGIAN III: SOAL CERITA HITUNGAN (50 Poin)                   */}
          {/* ============================================================ */}
          <div className="exam-section">
            <h2 className="section-title">
              三. Soal perhitungan ( masing-masing 10 poin , total 50 poin ) 计算题(每题10分,共50分)
            </h2>
            <div className="section-content story-list">
              {/* Soal 1 */}
              <div className="story-item">
                <p className="story-indonesia">
                  1. Xiao Ming punya 20 jeruk dan sudah makan 3. Berapa jeruk yang tersisa Xiao Ming?
                </p>
                <p className="story-mandarin">
                  小明有20个桔子, 吃了3个, 请问小明还剩几个桔子?
                </p>
                <div className="story-answer-row">
                  <span>Jawaban: ( </span>
                  <input
                    type="text"
                    className="paper-underline-input num"
                    value={bagian3.soal1}
                    onChange={(e) =>
                      setBagian3({ ...bagian3, soal1: e.target.value })
                    }
                    placeholder="Angka"
                  />
                  <span> ) buah</span>
                </div>
              </div>

              {/* Soal 2 */}
              <div className="story-item">
                <p className="story-indonesia">
                  2. Ayah membelikan 8 buah apel untuk Xiao Ming, dan ibu membelikan 5 buah apel untuk Xiao Ming. Berapa jumlah seluruh apel yang dimiliki Xiao Ming?
                </p>
                <p className="story-mandarin">
                  爸爸给小明买了8个苹果, 妈妈给小明买了5个, 请问小明一共有多少个苹果?
                </p>
                <div className="story-answer-row">
                  <span>Jawaban: ( </span>
                  <input
                    type="text"
                    className="paper-underline-input num"
                    value={bagian3.soal2}
                    onChange={(e) =>
                      setBagian3({ ...bagian3, soal2: e.target.value })
                    }
                    placeholder="Angka"
                  />
                  <span> ) buah</span>
                </div>
              </div>

              {/* Soal 3 */}
              <div className="story-item">
                <p className="story-indonesia">
                  3. Kantin sekolah membawa 18 keranjang kubis, yang rata-rata dimakan dalam tiga hari. Berapa keranjang kubis yang kamu makan setiap hari?
                </p>
                <p className="story-mandarin">
                  学校食堂运来了18筐白菜, 平均分3天吃, 请问每天吃几筐?
                </p>
                <div className="story-answer-row">
                  <span>Jawaban: ( </span>
                  <input
                    type="text"
                    className="paper-underline-input num"
                    value={bagian3.soal3}
                    onChange={(e) =>
                      setBagian3({ ...bagian3, soal3: e.target.value })
                    }
                    placeholder="Angka"
                  />
                  <span> ) keranjang</span>
                </div>
              </div>

              {/* Soal 4 */}
              <div className="story-item">
                <p className="story-indonesia">
                  4. Xiaohong memiliki 12 boneka kain, 3 untuk setiap anak, berapa banyak anak yang bisa dibagikan?
                </p>
                <p className="story-mandarin">
                  小红有12个布娃娃, 给每个小朋友分3个, 能分给几个小朋友?
                </p>
                <div className="story-answer-row">
                  <span>Jawaban: ( </span>
                  <input
                    type="text"
                    className="paper-underline-input num"
                    value={bagian3.soal4}
                    onChange={(e) =>
                      setBagian3({ ...bagian3, soal4: e.target.value })
                    }
                    placeholder="Angka"
                  />
                  <span> ) anak</span>
                </div>
              </div>

              {/* Soal 5 */}
              <div className="story-item">
                <p className="story-indonesia">
                  5. Biayanya 8 yuan untuk membeli buku cerita, berapa yuan yang dikeluarkan untuk membeli 3 buku cerita?
                </p>
                <p className="story-mandarin">
                  买一本故事书8元钱, 请问买3本故事书需要多少元钱?
                </p>
                <div className="story-answer-row">
                  <span>Jawaban: ( </span>
                  <input
                    type="text"
                    className="paper-underline-input num"
                    value={bagian3.soal5}
                    onChange={(e) =>
                      setBagian3({ ...bagian3, soal5: e.target.value })
                    }
                    placeholder="Angka"
                  />
                  <span> ) yuan</span>
                </div>
              </div>
            </div>
          </div>

          {/* SUBMIT BUTTON BAR */}
          <div className="exam-submit-bar">
            <button
              type="submit"
              className="btn-submit-exam"
              disabled={loading}
            >
              {loading
                ? "Menyimpan & Menilai Lembar 1..."
                : "Simpan & Lanjut ke Tes Penalaran (Lembar 2) →"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
