<script>
  import { onMount } from 'svelte';

  let year = $state(2026);
  onMount(() => {
    year = new Date().getFullYear();
  });
</script>

<footer class="footer">
  <div class="wrap">
    <div class="footer-top">
      <div>
        <p class="footer-kicker">terbuka untuk proyek baru</p>
        <p class="footer-cta">Punya ide yang butuh dieksekusi?</p>
      </div>
      <a class="footer-link" href="https://github.com/LT-SYAII" target="_blank" rel="noopener">Mulai dari GitHub <span aria-hidden="true">↗</span></a>
    </div>
    <div class="footer-mark" aria-hidden="true">SYAII<span class="dot">.</span></div>
    <div class="footer-bottom">
      <span>© {year} BANG SYAII</span>
      <span>LT-SYAII · bang.syaii.sbs</span>
    </div>
  </div>
</footer>
