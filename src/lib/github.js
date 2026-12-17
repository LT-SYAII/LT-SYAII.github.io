const API = 'https://api.github.com';
const headers = { Accept: 'application/vnd.github+json' };

async function getJSON(url) {
  try {
    const res = await fetch(url, { headers });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    /* offline atau rate limit: pemanggil memakai data yang tertanam */
    return null;
  }
}

export function fetchProfile(user) {
  return getJSON(`${API}/users/${user}`);
}

export function fetchRepos(user) {
  return getJSON(`${API}/users/${user}/repos?per_page=100&sort=updated`);
}

// Events publik maksimal 300 item (3 halaman x 100) dalam 90 hari terakhir.
export async function fetchEvents(user) {
  const pages = await Promise.all(
    [1, 2, 3].map((page) => getJSON(`${API}/users/${user}/events/public?per_page=100&page=${page}`))
  );
  const seen = new Set();
  const events = [];
  for (const event of pages.filter(Boolean).flat()) {
    if (seen.has(event.id)) continue;
    seen.add(event.id);
    events.push(event);
  }
  return events.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
}
