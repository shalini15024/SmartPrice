const BASE = import.meta.env.VITE_API_BASE_URL || '';

async function request(path) {
  const res = await fetch(`${BASE}${path}`);
  if (!res.ok) throw new Error(`API error ${res.status}: ${await res.text()}`);
  return res.json();
}

// POST helper — sends JSON body and returns parsed response or throws with message
async function post(path, body) {
  const res = await fetch(`${BASE}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
  return data;
}

export const api = {
  // ── Price / search ─────────────────────────────────────────────────────────
  getPrices:       (query)    => request(`/api/prices?q=${encodeURIComponent(query)}`),
  getAnalysis:     (query)    => request(`/api/prices/analysis?q=${encodeURIComponent(query)}`),
  getSuggestions:  (query)    => request(`/api/search/suggestions?q=${encodeURIComponent(query)}`),
  getTrending:     ()         => request('/api/search/trending'),
  getStores:       ()         => request('/api/prices/stores'),
  compareProducts: (products) =>
    fetch(`${BASE}/api/prices/compare`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ products }),
    }).then(r => r.json()),

  // ── Auth ───────────────────────────────────────────────────────────────────
  login:    (username, password) => post('/api/auth/login',    { username, password }),
  register: (username, password) => post('/api/auth/register', { username, password }),
};