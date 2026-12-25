<script>
  import { tick } from 'svelte';
  import { fade, fly } from 'svelte/transition';
  import { afterNavigate } from '$app/navigation';
  import ThemeToggle from './ThemeToggle.svelte';
  import { ui, openPalette, openMenu, closeMenu } from '#lib/ui.svelte.js';
  import { prefersReducedMotion } from '#lib/motion.js';
  import { waLink } from '#lib/data.js';

  const reduceMotion = prefersReducedMotion();

  const menuLinks = [
    { label: 'Layanan', href: '/#layanan' },
    { label: 'Proyek', href: '/#proyek' },
    { label: 'Cara kerja', href: '/#proses' },
    { label: 'Stack', href: '/#stack' },
    { label: 'Aktivitas', href: '/#aktivitas' },
    { label: 'Tentang', href: '/#tentang' },
    { label: 'FAQ', href: '/#faq' },
    { label: 'Kontak', href: '/#kontak' },
    { label: 'CV', href: '/cv' }
  ];

  let scrolled = $state(false);
  let progress = $state(0);
  let menuButton = $state();
  let sheet = $state();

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

  $effect(() => {
    if (!ui.menuOpen) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = 'hidden';
    tick().then(() => sheet?.querySelector('button, a[href]')?.focus());
    return () => {
      root.style.overflow = previous;
    };
  });

  afterNavigate(() => {
    if (ui.menuOpen) closeMenu();
  });

  function dismissMenu() {
    closeMenu();
    tick().then(() => menuButton?.focus());
  }

  function openSearchFromMenu() {
    closeMenu();
    tick().then(openPalette);
  }

  function onKeydown(event) {
    if (!ui.menuOpen) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      dismissMenu();
    }
  }

  function onSheetKeydown(event) {
    if (event.key !== 'Tab' || !sheet) return;
    const items = [...sheet.querySelectorAll('a[href], button:not([disabled])')];
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
</script>

<svelte:window onkeydown={onKeydown} />

<header class="site-header" class:is-scrolled={scrolled} class:menu-open={ui.menuOpen}>
  <span class="scroll-progress" style="transform: scaleX({progress})" aria-hidden="true"></span>
  <div class="wrap header-inner">
    <a class="brand" href="/#top" aria-label="BANG SYAII, kembali ke atas" onclick={closeMenu}>BANG SYAII<span class="brand-dot">.</span></a>
    <nav class="nav" aria-label="Navigasi utama">
      <a href="/#layanan">Layanan</a>
      <a href="/#proyek">Proyek</a>
      <a href="/#proses">Cara kerja</a>
      <a href="/#stack">Stack</a>
      <a href="/#aktivitas">Aktivitas</a>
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
      <a class="nav-cta" href={waLink()} target="_blank" rel="noopener">Diskusi <span aria-hidden="true">↗</span></a>
      <button
        class="menu-toggle"
        bind:this={menuButton}
        onclick={() => (ui.menuOpen ? dismissMenu() : openMenu())}
        aria-expanded={ui.menuOpen}
        aria-controls="mobile-menu"
      >
        <svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round">
          {#if ui.menuOpen}
            <path d="M5 5l14 14M19 5 5 19" />
          {:else}
            <path d="M4 8h16M4 16h16" />
          {/if}
        </svg>
        <span>{ui.menuOpen ? 'Tutup' : 'Menu'}</span>
      </button>
    </nav>
  </div>
</header>

{#if ui.menuOpen}
  <div class="menu-overlay" transition:fade={{ duration: reduceMotion ? 0 : 180 }} onclick={dismissMenu} aria-hidden="true"></div>
  <div
    class="menu-sheet"
    id="mobile-menu"
    role="dialog"
    aria-modal="true"
    aria-label="Menu navigasi"
    tabindex="-1"
    bind:this={sheet}
    onkeydown={onSheetKeydown}
    in:fly={{ y: reduceMotion ? 0 : -14, duration: reduceMotion ? 0 : 260 }}
    out:fly={{ y: reduceMotion ? 0 : -10, duration: reduceMotion ? 0 : 160 }}
  >
    <div class="wrap menu-sheet-inner">
      <button class="menu-search" onclick={openSearchFromMenu}>
        <svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round">
          <circle cx="11" cy="11" r="6.5" />
          <path d="m16 16 4 4" />
        </svg>
        <span>Cari bagian, proyek, atau tautan</span>
        <kbd aria-hidden="true">⌘K</kbd>
      </button>

      <nav class="menu-list" aria-label="Navigasi seluler">
        {#each menuLinks as link, i}
          <a href={link.href} onclick={closeMenu} style="--i: {i}">
            <span class="menu-index" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            <span>{link.label}</span>
            <span class="menu-arrow" aria-hidden="true">→</span>
          </a>
        {/each}
      </nav>

      <div class="menu-foot">
        <a class="menu-wa" href={waLink()} target="_blank" rel="noopener" onclick={closeMenu}>Chat WhatsApp <span aria-hidden="true">↗</span></a>
        <div class="menu-foot-meta">
          <a href="https://github.com/LT-SYAII" target="_blank" rel="noopener" onclick={closeMenu}>GitHub @LT-SYAII <span aria-hidden="true">↗</span></a>
          <span>SantaMonica · Sejak 2024</span>
        </div>
      </div>
    </div>
  </div>
{/if}
