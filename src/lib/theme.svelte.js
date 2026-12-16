export const themeState = $state({ value: 'light' });

export function initTheme() {
  themeState.value = document.documentElement.dataset.theme ?? 'light';
}

export function setTheme(next) {
  themeState.value = next;
  document.documentElement.dataset.theme = next;
  try {
    localStorage.setItem('theme', next);
  } catch {
    /* storage bisa diblokir: abaikan */
  }
}

export function toggleTheme() {
  setTheme(themeState.value === 'light' ? 'dark' : 'light');
}
