const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1';

export const getToken = () => localStorage.getItem('warbang_token');
export const setToken = (token) => localStorage.setItem('warbang_token', token);
export const clearToken = () => localStorage.removeItem('warbang_token');

async function request(path, options = {}) {
  const token = getToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  const json = await res.json().catch(() => ({
    success: false,
    message: 'Respons server tidak valid',
  }));

  if (!res.ok || !json.success) {
    throw new Error(json.message || `Request gagal (${res.status})`);
  }

  return json.data;
}

export const api = {
  login: (username, password) =>
    request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    }),
  forgotPassword: (username) =>
    request('/auth/forgot-password', {
      method: 'POST',
      body: JSON.stringify({ username }),
    }),
  me: () => request('/auth/me'),
  getItems: () => request('/items'),
  createItem: (payload) =>
    request('/items', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  updateItem: (id, payload) =>
    request(`/items/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),
  deleteItem: (id) =>
    request(`/items/${id}`, {
      method: 'DELETE',
    }),
  getTransactions: () => request('/transactions'),
  createTransaction: (payload) =>
    request('/transactions', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
};
