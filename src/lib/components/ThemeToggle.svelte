<script>
  import { onMount } from 'svelte';
  import { themeState, initTheme, toggleTheme } from '#lib/theme.svelte.js';

  onMount(initTheme);

  let vtToken = 0;

  function switchTheme(event) {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const button = event.currentTarget;

    if (!document.startViewTransition || reduced) {
      toggleTheme();
      return;
    }

    const rect = button.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    const root = document.documentElement;
    const token = ++vtToken;

    const cleanup = () => {
      if (token === vtToken) root.classList.remove('theme-vt');
    };

    root.classList.add('theme-vt');
    try {
      const transition = document.startViewTransition(() => toggleTheme());

      transition.ready
        .then(() => {
          root.animate(
            {
              clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`]
            },
            {
              duration: 560,
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
              pseudoElement: '::view-transition-new(root)'
            }
          );
        })
        .catch(() => {
          /* transisi dibatalkan: tema sudah berganti */
        });

      transition.finished.catch(() => {}).finally(cleanup);
      setTimeout(cleanup, 2500);
    } catch {
      toggleTheme();
      cleanup();
    }
  }
</script>

<button
  class="icon-btn theme-toggle"
  onclick={switchTheme}
  aria-label={themeState.value === 'dark' ? 'Ganti ke tema terang' : 'Ganti ke tema gelap'}
  title="Ganti tema"
>
  {#if themeState.value === 'dark'}
    <svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4" />
    </svg>
  {:else}
    <svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M20.5 14.3A8.5 8.5 0 0 1 9.7 3.5a8.5 8.5 0 1 0 10.8 10.8Z" />
    </svg>
  {/if}
</button>
