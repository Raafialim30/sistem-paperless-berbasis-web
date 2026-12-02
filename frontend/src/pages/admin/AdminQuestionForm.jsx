import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { questionApi } from "../../services/api";
import "./AdminQuestionForm.css";

function AdminQuestionForm() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    question: "",
    category: "Logika Analitik",
    level: "Mudah",
    status: "Aktif",
    optionA: "",
    optionB: "",
    optionC: "",
    optionD: "",
    optionE: "",
    correctAnswer: "A",
    explanation: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!formData.question.trim()) {
      alert("Pertanyaan wajib diisi.");
      return;
    }

    if (
      !formData.optionA.trim() ||
      !formData.optionB.trim() ||
      !formData.optionC.trim() ||
      !formData.optionD.trim()
    ) {
      alert("Pilihan jawaban A sampai D wajib diisi.");
      return;
    }

    try {
      await questionApi.createQuestion(formData);
      alert("Soal berhasil disimpan ke database!");
      navigate("/admin/questions");
    } catch (err) {
      alert(err.message || "Gagal menyimpan soal ke database.");
    }
  };

  return (
    <div
      className="admin-question-modal-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          navigate("/admin/questions");
        }
      }}
    >
      <div className="admin-question-modal" role="dialog" aria-modal="true">
        <div className="admin-question-modal-header">
          <div>
            <h2>Tambah Soal</h2>
            <p>Tambahkan soal baru ke dalam bank soal.</p>
          </div>

          <button
            type="button"
            className="admin-question-modal-close"
            onClick={() => navigate("/admin/questions")}
            aria-label="Tutup"
          >
            ×
          </button>
        </div>

        <form
          className="admin-question-modal-form"
          onSubmit={handleSubmit}
        >
          <div className="admin-question-form-group">
            <label htmlFor="question">
              Pertanyaan <span>*</span>
            </label>
            <textarea
              id="question"
              name="question"
              value={formData.question}
              onChange={handleChange}
              placeholder="Masukkan pertanyaan"
              rows="4"
              required
            />
          </div>

          <div className="admin-question-form-row">
            <div className="admin-question-form-group">
              <label htmlFor="category">
                Kategori <span>*</span>
              </label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
              >
                <option>Logika Analitik</option>
                <option>Kemampuan Verbal</option>
                <option>Kemampuan Numerik</option>
                <option>Penalaran Visual</option>
              </select>
            </div>

            <div className="admin-question-form-group">
              <label htmlFor="level">
                Tingkat Kesulitan <span>*</span>
              </label>
              <select
                id="level"
                name="level"
                value={formData.level}
                onChange={handleChange}
              >
                <option>Mudah</option>
                <option>Sedang</option>
                <option>Sulit</option>
              </select>
            </div>
          </div>

          <div className="admin-question-form-group">
            <label htmlFor="status">
              Status <span>*</span>
            </label>
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option>Aktif</option>
              <option>Non-aktif</option>
            </select>
          </div>

          <div className="admin-question-form-section-title">
            Pilihan Jawaban
          </div>

          {[
            ["A", "optionA"],
            ["B", "optionB"],
            ["C", "optionC"],
            ["D", "optionD"],
            ["E", "optionE"],
          ].map(([letter, name]) => (
            <div className="admin-question-answer-row" key={name}>
              <span className="admin-question-answer-letter">
                {letter}
              </span>

              <input
                type="text"
                id={name}
                name={name}
                value={formData[name]}
                onChange={handleChange}
                placeholder={`Pilihan jawaban ${letter}`}
                required={letter !== "E"}
              />

              <label className="admin-question-correct">
                <input
                  type="radio"
                  name="correctAnswer"
                  value={letter}
                  checked={formData.correctAnswer === letter}
                  onChange={handleChange}
                />
                Benar
              </label>
            </div>
          ))}

          <div className="admin-question-form-group">
            <label htmlFor="explanation">
              Pembahasan
            </label>
            <textarea
              id="explanation"
              name="explanation"
              value={formData.explanation}
              onChange={handleChange}
              placeholder="Masukkan pembahasan jawaban (opsional)"
              rows="3"
            />
          </div>

          <div className="admin-question-modal-actions">
            <button
              type="button"
              className="admin-question-modal-cancel"
              onClick={() => navigate("/admin/questions")}
            >
              Batal
            </button>

            <button
              type="submit"
              className="admin-question-modal-save"
            >
              Tambah Soal
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AdminQuestionForm;