<script>
  import { onMount } from 'svelte';
  import Icon from './Icon.svelte';
  import { socials, waLink } from '#lib/data.js';

  const explore = [
    { label: 'Layanan', href: '/#layanan', icon: 'layers' },
    { label: 'Proyek', href: '/#proyek', icon: 'folder' },
    { label: 'Cara kerja', href: '/#proses', icon: 'route' },
    { label: 'Stack', href: '/#stack', icon: 'zap' },
    { label: 'Aktivitas', href: '/#aktivitas', icon: 'activity' },
    { label: 'Tentang', href: '/#tentang', icon: 'user' },
    { label: 'FAQ', href: '/#faq', icon: 'help-circle' }
  ];

  const more = [
    { label: 'Kontak', href: '/#kontak', icon: 'mail' },
    { label: 'CV', href: '/cv', icon: 'file' },
    { label: 'GitHub', href: 'https://github.com/LT-SYAII', icon: 'github', external: true },
    { label: 'Telegram', href: socials[1].url, icon: 'telegram', external: true }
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
        <p class="footer-kicker"><Icon name="spark" size={12} /> Freelance web &amp; aplikasi · Terbuka untuk proyek</p>
        <p class="footer-cta">Dari ide ke website atau aplikasi yang siap dipakai.</p>
        <div class="footer-actions">
          <a class="footer-cta-btn" href={waLink()} target="_blank" rel="noopener"><Icon name="whatsapp" size={16} /> Chat WhatsApp <span aria-hidden="true">↗</span></a>
          <a class="footer-link" href="/#layanan"><Icon name="layers" size={14} /> Lihat layanan</a>
        </div>
      </div>

      <nav class="footer-nav" aria-label="Tautan footer">
        <div>
          <p class="footer-col-title"><Icon name="compass" size={12} /> Jelajahi</p>
          <ul>
            {#each explore as link}
              <li><a href={link.href}><Icon name={link.icon} size={14} /><span>{link.label}</span></a></li>
            {/each}
          </ul>
        </div>
        <div>
          <p class="footer-col-title"><Icon name="layers" size={12} /> Lainnya</p>
          <ul>
            {#each more as link}
              <li>
                <a href={link.href} target={link.external ? '_blank' : undefined} rel={link.external ? 'noopener' : undefined}>
                  <Icon name={link.icon} size={14} /><span>{link.label}</span>{#if link.external}<Icon name="external" size={11} class="footer-ext" />{/if}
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
