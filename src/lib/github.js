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
