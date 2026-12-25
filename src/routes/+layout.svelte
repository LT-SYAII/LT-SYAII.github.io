<script>
  import { onNavigate } from '$app/navigation';
  import favicon from '#lib/assets/favicon.svg';
  import Header from '#lib/components/Header.svelte';
  import Footer from '#lib/components/Footer.svelte';
  import CommandPalette from '#lib/components/CommandPalette.svelte';
  import { ui } from '#lib/ui.svelte.js';
  import '../app.css';

  let { children } = $props();

  onNavigate((navigation) => {
    if (!document.startViewTransition) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const from = navigation.from?.url;
    const to = navigation.to?.url;
    if (from && to && from.pathname === to.pathname) return;

    return new Promise((resolve) => {
      document.startViewTransition(async () => {
        resolve();
        await navigation.complete;
      });
    });
  });
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:ital,wght@0,400..700;1,400..700&family=Instrument+Serif:ital@0;1&display=swap" rel="stylesheet" />
</svelte:head>

<a class="skip" href="#main">Lompat ke konten</a>
<Header />
{@render children()}
<Footer />
<CommandPalette />
{#if ui.toast}
  <div class="toast" role="status" aria-live="polite">{ui.toast}</div>
{/if}
<div class="grain" aria-hidden="true"></div>
