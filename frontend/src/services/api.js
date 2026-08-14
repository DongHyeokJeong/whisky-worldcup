import axios from 'axios';

// Backend base URL — only needed for the features that require the Spring Boot
// API (result save, rankings, excel export). Leave VITE_API_BASE_URL unset to
// run the frontend standalone against the static whiskies.json snapshot.
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

const client = axios.create({ baseURL: API_BASE_URL, timeout: 10000 });

// AC-1: whiskies are always fetched from the static public/data/whiskies.json
// snapshot in the frontend build — this keeps the picker/match screens fully
// usable without the backend running.
export async function fetchWhiskies() {
  const res = await fetch('/data/whiskies.json');
  if (!res.ok) throw new Error(`Failed to load whiskies.json: ${res.status}`);
  return res.json();
}

// POST /api/results — save a completed tournament result (requires backend).
export async function saveTournamentResult(payload) {
  const res = await client.post('/api/results', payload);
  return res.data;
}

// GET /api/rankings — popularity ranking (requires backend).
export async function fetchRankings() {
  const res = await client.get('/api/rankings');
  return res.data;
}

// GET /api/admin/export/whiskies — triggers an .xlsx download (requires backend).
export function buildExportUrl() {
  return `${API_BASE_URL}/api/admin/export/whiskies`;
}

export default client;
