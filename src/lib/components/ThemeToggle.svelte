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
  <span aria-hidden="true">{themeState.value === 'dark' ? '☀' : '☾'}</span>
</button>
