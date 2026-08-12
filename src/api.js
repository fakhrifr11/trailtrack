const BASE_URL = "http://127.0.0.1:8000";

function authHeaders() {
  const token = localStorage.getItem("trailtrack_token");
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function handle(res) {
  if (res.status === 401) {
    // token missing/expired — force back to login
    localStorage.removeItem("trailtrack_token");
    localStorage.removeItem("trailtrack_user");
    window.location.href = "/login";
    throw new Error("Session expired");
  }
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.detail || "Request failed");
  }
  return res.json();
}

// ---------- Auth ----------

export async function registerUser(email, password) {
  const res = await fetch(`${BASE_URL}/api/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  return handle(res);
}

export async function loginUser(email, password) {
  const res = await fetch(`${BASE_URL}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  return handle(res);
}

// ---------- Hikes ----------

export async function listHikes() {
  const res = await fetch(`${BASE_URL}/api/hikes`, { headers: authHeaders() });
  return handle(res);
}

export async function getHike(id) {
  const res = await fetch(`${BASE_URL}/api/hikes/${id}`, { headers: authHeaders() });
  return handle(res);
}

export async function createHike(payload) {
  const res = await fetch(`${BASE_URL}/api/hikes`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...authHeaders() },
    body: JSON.stringify(payload),
  });
  return handle(res);
}

export async function deleteHike(id) {
  const res = await fetch(`${BASE_URL}/api/hikes/${id}`, {
    method: "DELETE",
    headers: authHeaders(),
  });
  return handle(res);
}

export async function getOverview() {
  const res = await fetch(`${BASE_URL}/api/stats/overview`, { headers: authHeaders() });
  return handle(res);
}
