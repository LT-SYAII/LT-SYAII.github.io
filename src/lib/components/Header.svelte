<script>
  import ThemeToggle from './ThemeToggle.svelte';
  import { openPalette } from '#lib/ui.svelte.js';

  let scrolled = $state(false);
  let progress = $state(0);

  $effect(() => {
    const sync = () => {
      scrolled = window.scrollY > 8;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress = max > 0 ? Math.min(1, window.scrollY / max) : 0;
    };
    sync();
    window.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    return () => {
      window.removeEventListener('scroll', sync);
      window.removeEventListener('resize', sync);
    };
  });
</script>

<header class="site-header" class:is-scrolled={scrolled}>
  <span class="scroll-progress" style="transform: scaleX({progress})" aria-hidden="true"></span>
  <div class="wrap header-inner">
    <a class="brand" href="#top" aria-label="LT-SYAII, kembali ke atas">
      <svg class="brand-mark" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
        <rect width="64" height="64" rx="14" fill="#0E130F" />
        <path d="M18 22l12 10-12 10" stroke="#EDF0E9" stroke-width="6" fill="none" stroke-linecap="square" />
        <rect x="34" y="36" width="12" height="6" fill="#26D366" />
      </svg>
      LT-SYAII
    </a>
    <nav class="nav" aria-label="Navigasi utama">
      <a href="#proyek">Proyek</a>
      <a href="#tentang">Tentang</a>
      <button class="palette-trigger" onclick={openPalette} aria-label="Buka command palette">
        <span class="palette-label" aria-hidden="true">Cari</span>
        <kbd aria-hidden="true">⌘K</kbd>
      </button>
      <ThemeToggle />
      <a class="nav-gh" href="https://github.com/LT-SYAII" target="_blank" rel="noopener">GitHub <span aria-hidden="true">↗</span></a>
    </nav>
  </div>
</header>
