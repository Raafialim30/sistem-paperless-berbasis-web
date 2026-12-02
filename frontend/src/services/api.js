// =====================================================================
// API SERVICE: SISTEM PAPERLESS BERBASIS WEB
// Central API Client connected to Flask Backend
// =====================================================================

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000/api';

// Helper for HTTP requests
async function request(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  const token = sessionStorage.getItem('token') || sessionStorage.getItem('authToken');
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const user = sessionStorage.getItem('currentUser');
  if (user) {
    try {
      const parsed = JSON.parse(user);
      if (parsed.id) {
        headers['X-Admin-Id'] = parsed.id;
      }
    } catch (e) {
      // ignore
    }
  }

  const config = {
    ...options,
    headers,
  };

  try {
    const response = await fetch(url, config);
    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      const errorMessage = data.message || `Request gagal dengan status ${response.status}`;
      const error = new Error(errorMessage);
      error.status = response.status;
      error.data = data;
      throw error;
    }

    return data;
  } catch (error) {
    console.error(`API Error on ${url}:`, error);
    throw error;
  }
}

// =====================================================================
// AUTH & PROFILE
// =====================================================================
export const authApi = {
  login: (credentials) =>
    request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    }),

  getProfile: (adminId) =>
    request(`/auth/profile${adminId ? `?admin_id=${adminId}` : ''}`, {
      method: 'GET',
    }),

  updateProfile: (profileData) =>
    request('/auth/profile', {
      method: 'PUT',
      body: JSON.stringify(profileData),
    }),
};

// =====================================================================
// ADMIN MANAGEMENT
// =====================================================================
export const adminApi = {
  getAdmins: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/admins${query ? `?${query}` : ''}`, { method: 'GET' });
  },

  createAdmin: (adminData) =>
    request('/admins', {
      method: 'POST',
      body: JSON.stringify(adminData),
    }),

  updateAdmin: (id, adminData) =>
    request(`/admins/${id}`, {
      method: 'PUT',
      body: JSON.stringify(adminData),
    }),

  toggleStatus: (id) =>
    request(`/admins/${id}/status`, {
      method: 'PATCH',
    }),

  deleteAdmin: (id) =>
    request(`/admins/${id}`, {
      method: 'DELETE',
    }),
};

// =====================================================================
// PARTICIPANT / KANDIDAT PELAMAR
// =====================================================================
export const participantApi = {
  getParticipants: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/participants${query ? `?${query}` : ''}`, { method: 'GET' });
  },

  getParticipant: (id) =>
    request(`/participants/${id}`, { method: 'GET' }),

  createParticipant: (data) =>
    request('/participants', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  registerParticipant: (data) =>
    request('/participants/register', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  loginParticipant: (credentials) =>
    request('/participants/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    }),

  getParticipantSummary: (id) =>
    request(`/participants/${id}/summary`, { method: 'GET' }),

  getParticipantAnswers: (id) =>
    request(`/answers/participant/${id}`, { method: 'GET' }),

  updateParticipant: (id, data) =>
    request(`/participants/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  deleteParticipant: (id) =>
    request(`/participants/${id}`, {
      method: 'DELETE',
    }),
};

// =====================================================================
// BANK SOAL
// =====================================================================
export const questionApi = {
  getQuestions: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/questions${query ? `?${query}` : ''}`, { method: 'GET' });
  },

  getQuestion: (id) =>
    request(`/questions/${id}`, { method: 'GET' }),

  createQuestion: (questionData) =>
    request('/questions', {
      method: 'POST',
      body: JSON.stringify(questionData),
    }),

  updateQuestion: (id, questionData) =>
    request(`/questions/${id}`, {
      method: 'PUT',
      body: JSON.stringify(questionData),
    }),

  deleteQuestion: (id) =>
    request(`/questions/${id}`, {
      method: 'DELETE',
    }),
};

// =====================================================================
// PENGELOLAAN TES
// =====================================================================
export const testApi = {
  getTests: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/tests${query ? `?${query}` : ''}`, { method: 'GET' });
  },

  getTest: (id) =>
    request(`/tests/${id}`, { method: 'GET' }),

  getActiveTest: () =>
    request('/tests/active', { method: 'GET' }),

  getActiveQuestions: (testId) =>
    request(`/tests/active/questions${testId ? `?test_id=${encodeURIComponent(testId)}` : ''}`, { method: 'GET' }),

  getQuestionsByTest: (testId) =>
    request(`/tests/${encodeURIComponent(testId)}/questions`, { method: 'GET' }),

  createTest: (data) =>
    request('/tests', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  updateTest: (id, data) =>
    request(`/tests/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  deleteTest: (id) =>
    request(`/tests/${id}`, {
      method: 'DELETE',
    }),
};

// =====================================================================
// KATEGORI NILAI
// =====================================================================
export const categoryApi = {
  getCategories: () =>
    request('/categories', { method: 'GET' }),

  createCategory: (data) =>
    request('/categories', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  updateCategory: (id, data) =>
    request(`/categories/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  deleteCategory: (id) =>
    request(`/categories/${id}`, {
      method: 'DELETE',
    }),
};

// =====================================================================
// HASIL TES & PENILAIAN
// =====================================================================
export const resultApi = {
  getResults: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/results${query ? `?${query}` : ''}`, { method: 'GET' });
  },

  getResultDetail: (id) =>
    request(`/results/${id}`, { method: 'GET' }),

  submitTest: (submissionData) =>
    request('/results/submit', {
      method: 'POST',
      body: JSON.stringify(submissionData),
    }),
};

// =====================================================================
// AUDIT LOG
// =====================================================================
export const auditLogApi = {
  getLogs: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/audit-logs${query ? `?${query}` : ''}`, { method: 'GET' });
  },
};

// =====================================================================
// DASHBOARD STATS
// =====================================================================
export const dashboardApi = {
  getSuperAdminStats: () =>
    request('/dashboard/superadmin', { method: 'GET' }),

  getAdminStats: () =>
    request('/dashboard/admin', { method: 'GET' }),
};

// =====================================================================
// SYSTEM SETTINGS
// =====================================================================
export const settingsApi = {
  getSettings: () =>
    request('/settings', { method: 'GET' }),

  updateSettings: (data) =>
    request('/settings', {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
};

const api = {
  authApi,
  adminApi,
  participantApi,
  questionApi,
  testApi,
  categoryApi,
  resultApi,
  auditLogApi,
  dashboardApi,
  settingsApi,
};

export default api;
