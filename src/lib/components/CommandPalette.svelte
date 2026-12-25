<script>
  import { tick } from 'svelte';
  import { fade, fly } from 'svelte/transition';
  import { goto } from '$app/navigation';
  import { ui, closePalette, showToast } from '#lib/ui.svelte.js';
  import { toggleTheme } from '#lib/theme.svelte.js';
  import { links, curatedProjects, socials } from '#lib/data.js';
  import { prefersReducedMotion } from '#lib/motion.js';

  const reduceMotion = prefersReducedMotion();

  async function copyText(text) {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
      /* izin clipboard ditolak: coba cara lama */
    }
    try {
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand('copy');
      area.remove();
      return ok;
    } catch {
      return false;
    }
  }

  const commands = [
    { label: 'Ke bagian atas', group: 'Navigasi', run: () => scrollToId('top') },
    { label: 'Proyek pilihan', group: 'Navigasi', run: () => scrollToId('proyek') },
    { label: 'Aktivitas', group: 'Navigasi', run: () => scrollToId('aktivitas') },
    { label: 'Stack', group: 'Navigasi', run: () => scrollToId('stack') },
    { label: 'Tentang', group: 'Navigasi', run: () => scrollToId('tentang') },
    { label: 'Kontak', group: 'Navigasi', run: () => scrollToId('kontak') },
    { label: 'Buka CV', keywords: 'curriculum vitae resume', group: 'Navigasi', run: () => navigate('/cv') },
    ...curatedProjects.map((project) => ({
      label: `Buka proyek ${project.name}`,
      keywords: `${project.language} ${project.description}`,
      group: 'Proyek',
      run: () => navigate(`/proyek/${project.slug}`)
    })),
    { label: 'Buka GitHub @LT-SYAII', group: 'Tautan', run: () => openUrl('https://github.com/LT-SYAII') },
    ...links.map((link) => ({
      label: `${link.label} · ${link.display}`,
      group: 'Tautan',
      run: () => (link.internal ? navigate(link.url) : openUrl(link.url))
    })),
    {
      label: 'Salin nomor WhatsApp',
      keywords: socials[0].handle + ' wa',
      group: 'Aksi',
      run: async () => {
        const ok = await copyText(socials[0].handle);
        showToast(ok ? 'Nomor WhatsApp disalin' : `Gagal menyalin, salin manual: ${socials[0].handle}`);
      }
    },
    { label: 'Ganti tema terang/gelap', group: 'Aksi', run: toggleTheme }
  ];

  let query = $state('');
  let index = $state(0);
  let input = $state();
  let lastFocused = null;
  let restoreFocus = true;

  const filtered = $derived.by(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((command) =>
      `${command.label} ${command.keywords ?? ''} ${command.group}`.toLowerCase().includes(q)
    );
  });

  $effect(() => {
    if (ui.paletteOpen) {
      restoreFocus = true;
      lastFocused = document.activeElement;
      query = '';
      index = 0;
      tick().then(() => input?.focus());
    } else if (lastFocused) {
      if (restoreFocus) lastFocused.focus?.();
      lastFocused = null;
    }
  });

  $effect(() => {
    if (index >= filtered.length) index = Math.max(0, filtered.length - 1);
  });

  function scrollToId(id) {
    const el = document.getElementById(id);
    if (!el) {
      goto(`/#${id}`);
      return;
    }
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function openUrl(url) {
    window.open(url, '_blank', 'noopener');
  }

  function navigate(url) {
    goto(url);
  }

  function run(command) {
    restoreFocus = false;
    closePalette();
    command.run();
  }

  function onKeydown(event) {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      ui.paletteOpen = !ui.paletteOpen;
      if (ui.paletteOpen) ui.menuOpen = false;
      return;
    }
    if (!ui.paletteOpen) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      closePalette();
    } else if (event.key === 'ArrowDown' && filtered.length) {
      event.preventDefault();
      index = (index + 1) % filtered.length;
    } else if (event.key === 'ArrowUp' && filtered.length) {
      event.preventDefault();
      index = (index - 1 + filtered.length) % filtered.length;
    } else if (event.key === 'Enter' && filtered[index]) {
      event.preventDefault();
      run(filtered[index]);
    }
  }
</script>

<svelte:window onkeydown={onKeydown} />

{#if ui.paletteOpen}
  <div
    class="palette-backdrop"
    role="presentation"
    transition:fade={{ duration: reduceMotion ? 0 : 140 }}
    onclick={(event) => {
      if (event.target === event.currentTarget) closePalette();
    }}
  >
    <div
      class="palette"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      in:fly={{ y: reduceMotion ? 0 : -10, duration: reduceMotion ? 0 : 180 }}
    >
      <div class="palette-search">
        <svg class="icon icon-sm palette-prompt" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round">
          <circle cx="11" cy="11" r="6.5" />
          <path d="m16 16 4 4" />
        </svg>
        <input
          bind:this={input}
          bind:value={query}
          oninput={() => (index = 0)}
          placeholder="Cari bagian, proyek, tautan, atau aksi…"
          aria-label="Cari perintah"
        />
        <kbd>esc</kbd>
      </div>

      <ul class="palette-list">
        {#each filtered as command, i}
          <li>
            <button
              class="palette-item"
              class:active={i === index}
              onclick={() => run(command)}
              onmouseenter={() => (index = i)}
            >
              <span>{command.label}</span>
              <span class="palette-group">{command.group}</span>
            </button>
          </li>
        {:else}
          <li class="palette-empty">Tidak ada hasil untuk “{query}”.</li>
        {/each}
      </ul>

      <div class="palette-foot">
        <span><kbd>↑</kbd><kbd>↓</kbd> jelajah</span>
        <span><kbd>↵</kbd> pilih</span>
        <span><kbd>esc</kbd> tutup</span>
      </div>
    </div>
  </div>
{/if}
