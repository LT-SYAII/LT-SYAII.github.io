<script>
  import { onMount } from 'svelte';
  import Icon from './Icon.svelte';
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
  <Icon name={themeState.value === 'dark' ? 'sun' : 'moon'} size={17} />
</button>
