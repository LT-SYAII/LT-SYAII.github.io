<script>
  import { tick } from 'svelte';
  import { fade, fly } from 'svelte/transition';
  import { goto } from '$app/navigation';
  import Icon from './Icon.svelte';
  import { ui, closePalette, showToast } from '#lib/ui.svelte.js';
  import { toggleTheme } from '#lib/theme.svelte.js';
  import { links, curatedProjects, socials, services, briefTemplate, waLink } from '#lib/data.js';
  import { prefersReducedMotion } from '#lib/motion.js';
  import { copyText } from '#lib/clipboard.js';

  const reduceMotion = prefersReducedMotion();
  const groupIcons = {
    Navigasi: 'compass',
    Layanan: 'layers',
    Proyek: 'folder',
    Aksi: 'zap',
    Tautan: 'link'
  };

  const commands = [
    { label: 'Ke bagian atas', group: 'Navigasi', run: () => scrollToId('top') },
    { label: 'Layanan freelance', keywords: 'jasa website aplikasi', group: 'Navigasi', run: () => scrollToId('layanan') },
    { label: 'Proyek pilihan', group: 'Navigasi', run: () => scrollToId('proyek') },
    { label: 'Cara kerja', keywords: 'proses alur tahapan', group: 'Navigasi', run: () => scrollToId('proses') },
    { label: 'Stack', keywords: 'teknologi tools', group: 'Navigasi', run: () => scrollToId('stack') },
    { label: 'Aktivitas', group: 'Navigasi', run: () => scrollToId('aktivitas') },
    { label: 'Tentang', group: 'Navigasi', run: () => scrollToId('tentang') },
    { label: 'FAQ', keywords: 'pertanyaan umum biaya revisi', group: 'Navigasi', run: () => scrollToId('faq') },
    { label: 'Kontak', group: 'Navigasi', run: () => scrollToId('kontak') },
    { label: 'Buka CV', keywords: 'curriculum vitae resume', group: 'Navigasi', run: () => navigate('/cv') },
    ...services.map((service) => ({
      label: `Layanan: ${service.title}`,
      keywords: `${service.summary} ${service.tech.join(' ')}`,
      group: 'Layanan',
      run: () => scrollToId(`layanan-${service.slug}`)
    })),
    ...curatedProjects.map((project) => ({
      label: `Buka proyek ${project.name}`,
      keywords: `${project.language} ${project.kind} ${project.description}`,
      group: 'Proyek',
      run: () => navigate(`/proyek/${project.slug}`)
    })),
    { label: 'Chat via WhatsApp', keywords: 'kontak diskusi wa', group: 'Aksi', run: () => openUrl(waLink()) },
    {
      label: 'Salin nomor WhatsApp',
      keywords: socials[0].handle + ' wa',
      group: 'Aksi',
      run: async () => {
        const ok = await copyText(socials[0].handle);
        showToast(ok ? 'Nomor WhatsApp disalin' : `Gagal menyalin, salin manual: ${socials[0].handle}`);
      }
    },
    {
      label: 'Salin template brief proyek',
      keywords: 'template kebutuhan brief',
      group: 'Aksi',
      run: async () => {
        const ok = await copyText(briefTemplate);
        showToast(ok ? 'Template brief disalin' : 'Gagal menyalin. Salin manual dari bagian kontak.');
      }
    },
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
        <Icon name="search" size={15} class="palette-prompt" />
        <input
          bind:this={input}
          bind:value={query}
          oninput={() => (index = 0)}
          placeholder="Cari layanan, proyek, tautan, atau aksi…"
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
              <span class="palette-item-label"><Icon name={groupIcons[command.group] ?? 'spark'} size={15} /><span>{command.label}</span></span>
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
