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
    <a class="brand" href="/#top" aria-label="BANG SYAII, kembali ke atas">BANG SYAII<span class="brand-dot">.</span></a>
    <nav class="nav" aria-label="Navigasi utama">
      <a href="/#proyek">Proyek</a>
      <a href="/#stack">Stack</a>
      <a href="/#tentang">Tentang</a>
      <a href="/#kontak">Kontak</a>
      <button class="palette-trigger" onclick={openPalette} aria-label="Buka pencarian">
        <svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round">
          <circle cx="11" cy="11" r="6.5" />
          <path d="m16 16 4 4" />
        </svg>
        <kbd aria-hidden="true">⌘K</kbd>
      </button>
      <ThemeToggle />
      <a class="nav-gh" href="https://github.com/LT-SYAII" target="_blank" rel="noopener">GitHub <span aria-hidden="true">↗</span></a>
    </nav>
  </div>
</header>
