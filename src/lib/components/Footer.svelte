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
        <p class="footer-kicker">Terbuka untuk proyek baru</p>
        <p class="footer-cta">Punya ide yang butuh dieksekusi?</p>
      </div>
      <div class="footer-links">
        <a class="footer-link" href="/cv">Lihat CV <span aria-hidden="true">→</span></a>
        <a class="footer-link" href="https://github.com/LT-SYAII" target="_blank" rel="noopener">Mulai dari GitHub <span aria-hidden="true">↗</span></a>
      </div>
    </div>
    <div class="footer-mark" aria-hidden="true">SYAII<span class="dot">.</span></div>
    <div class="footer-bottom">
      <span>© {year} BANG SYAII</span>
      <span>LT-SYAII · bang.syaii.sbs</span>
    </div>
  </div>
</footer>
