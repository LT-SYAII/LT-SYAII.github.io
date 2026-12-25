<script>
  import { onMount } from 'svelte';
  import { socials, waLink } from '#lib/data.js';

  const explore = [
    { label: 'Layanan', href: '/#layanan' },
    { label: 'Proyek', href: '/#proyek' },
    { label: 'Cara kerja', href: '/#proses' },
    { label: 'Stack', href: '/#stack' },
    { label: 'Aktivitas', href: '/#aktivitas' },
    { label: 'Tentang', href: '/#tentang' },
    { label: 'FAQ', href: '/#faq' }
  ];

  const more = [
    { label: 'Kontak', href: '/#kontak' },
    { label: 'CV', href: '/cv' },
    { label: 'GitHub', href: 'https://github.com/LT-SYAII', external: true },
    { label: 'Telegram', href: socials[1].url, external: true }
  ];

  let year = $state(2026);
  onMount(() => {
    year = new Date().getFullYear();
  });
</script>

<footer class="footer">
  <div class="wrap">
    <div class="footer-top">
      <div class="footer-lead">
        <p class="footer-kicker">Freelance web &amp; aplikasi · Terbuka untuk proyek</p>
        <p class="footer-cta">Dari ide ke website atau aplikasi yang siap dipakai.</p>
        <div class="footer-actions">
          <a class="footer-cta-btn" href={waLink()} target="_blank" rel="noopener">Chat WhatsApp <span aria-hidden="true">↗</span></a>
          <a class="footer-link" href="/#layanan">Lihat layanan</a>
        </div>
      </div>

      <nav class="footer-nav" aria-label="Tautan footer">
        <div>
          <p class="footer-col-title">Jelajahi</p>
          <ul>
            {#each explore as link}
              <li><a href={link.href}>{link.label}</a></li>
            {/each}
          </ul>
        </div>
        <div>
          <p class="footer-col-title">Lainnya</p>
          <ul>
            {#each more as link}
              <li>
                <a href={link.href} target={link.external ? '_blank' : undefined} rel={link.external ? 'noopener' : undefined}>
                  {link.label}{#if link.external}<span aria-hidden="true"> ↗</span>{/if}
                </a>
              </li>
            {/each}
          </ul>
        </div>
      </nav>
    </div>

    <div class="footer-mark" aria-hidden="true">SYAII<span class="dot">.</span></div>
    <div class="footer-bottom">
      <span>© {year} BANG SYAII</span>
      <span>Freelance web &amp; aplikasi · @LT-SYAII</span>
    </div>
  </div>
</footer>
