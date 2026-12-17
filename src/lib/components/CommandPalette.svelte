<script>
  import { tick } from 'svelte';
  import { fade, fly } from 'svelte/transition';
  import { goto } from '$app/navigation';
  import { ui, closePalette } from '#lib/ui.svelte.js';
  import { toggleTheme } from '#lib/theme.svelte.js';
  import { links } from '#lib/data.js';

  const commands = [
    { label: 'Ke bagian atas', group: 'Navigasi', run: () => scrollToId('top') },
    { label: 'Proyek pilihan', group: 'Navigasi', run: () => scrollToId('proyek') },
    { label: 'Aktivitas', group: 'Navigasi', run: () => scrollToId('aktivitas') },
    { label: 'Stack', group: 'Navigasi', run: () => scrollToId('stack') },
    { label: 'Tentang', group: 'Navigasi', run: () => scrollToId('tentang') },
    { label: 'Kontak', group: 'Navigasi', run: () => scrollToId('kontak') },
    { label: 'Buka CV', group: 'Navigasi', run: () => navigate('/cv') },
    { label: 'Buka GitHub @LT-SYAII', group: 'Tautan', run: () => openUrl('https://github.com/LT-SYAII') },
    ...links.map((link) => ({
      label: `${link.label} · ${link.display}`,
      group: 'Tautan',
      run: () => (link.internal ? navigate(link.url) : openUrl(link.url))
    })),
    { label: 'Ganti tema terang/gelap', group: 'Aksi', run: toggleTheme }
  ];

  let query = $state('');
  let index = $state(0);
  let input = $state();

  const filtered = $derived(
    commands.filter((command) => command.label.toLowerCase().includes(query.trim().toLowerCase()))
  );

  $effect(() => {
    if (!ui.paletteOpen) return;
    query = '';
    index = 0;
    tick().then(() => input?.focus());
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
    command.run();
    closePalette();
  }

  function onKeydown(event) {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      ui.paletteOpen = !ui.paletteOpen;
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
    transition:fade={{ duration: 140 }}
    onclick={(event) => {
      if (event.target === event.currentTarget) closePalette();
    }}
  >
    <div
      class="palette"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      in:fly={{ y: -10, duration: 180 }}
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
          placeholder="Cari bagian, tautan, atau aksi…"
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
