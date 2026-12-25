export const ui = $state({
  paletteOpen: false,
  menuOpen: false,
  projectFilter: 'Semua',
  toast: ''
});

let toastTimer;

export function openPalette() {
  ui.paletteOpen = true;
  ui.menuOpen = false;
}

export function closePalette() {
  ui.paletteOpen = false;
}

export function openMenu() {
  ui.menuOpen = true;
  ui.paletteOpen = false;
}

export function closeMenu() {
  ui.menuOpen = false;
}

export function filterProjects(language) {
  ui.projectFilter = language || 'Semua';
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  requestAnimationFrame(() => {
    document.getElementById('proyek')?.scrollIntoView({
      behavior: reduced ? 'auto' : 'smooth',
      block: 'start'
    });
  });
}

export function showToast(message) {
  ui.toast = message;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    ui.toast = '';
  }, 2800);
}
