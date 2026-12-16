<script>
  import favicon from '#lib/assets/favicon.svg';
  import Header from '#lib/components/Header.svelte';
  import Footer from '#lib/components/Footer.svelte';
  import CommandPalette from '#lib/components/CommandPalette.svelte';
  import '../app.css';

  let { children } = $props();
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
  <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,200..800&family=JetBrains+Mono:wght@400;500;700&display=swap" rel="stylesheet" />
</svelte:head>

<a class="skip" href="#main">Lompat ke konten</a>
<Header />
{@render children()}
<Footer />
<CommandPalette />
<div class="grain" aria-hidden="true"></div>
