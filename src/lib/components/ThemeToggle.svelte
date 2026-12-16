<script>
  import { onMount } from 'svelte';
  import { themeState, initTheme, toggleTheme } from '#lib/theme.svelte.js';

  onMount(initTheme);
</script>

<button
  class="icon-btn theme-toggle"
  onclick={toggleTheme}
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
