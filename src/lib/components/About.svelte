<script>
  import Icon from './Icon.svelte';
  import { links, profile, workingPrinciples, waLink } from '#lib/data.js';
  import { reveal } from '#lib/actions/reveal.js';
</script>

<section class="about wrap" id="tentang" aria-labelledby="tentang-title">
  <div class="section-head" use:reveal>
    <div>
      <p class="section-kicker"><Icon name="user" size={13} /> 06 / Tentang</p>
      <h2 id="tentang-title">Di balik @LT-SYAII.</h2>
    </div>
    <p class="section-note">Developer di balik @LT-SYAII · {profile.org}</p>
  </div>

  <div class="about-grid">
    <div class="about-copy" use:reveal>
      <p class="about-lede">Saya membangun perangkat lunak yang dipakai, bukan sekadar demo.</p>
      <p>Developer di balik <em>@LT-SYAII</em>, bagian dari {profile.org}. Sejak bergabung di GitHub tahun 2024, saya membangun bot WhatsApp berbasis Baileys, aplikasi Android untuk membaca Al-Qur'an dan novel offline, REST API Node.js, sampai pengunduh media berbasis Astro.</p>
      <p>Sekarang saya membuka layanan freelance untuk website dan aplikasi. Saya paling nyaman bekerja saat kebutuhan dan lingkupnya jelas, komunikasi terbuka, dan hasilnya bisa langsung dicoba.</p>
      <p>Sebagian besar proyek saya terbuka di GitHub. Kalau ingin memakai, mengembangkan, atau berkolaborasi, mulai dari sana atau langsung hubungi saya.</p>
      <div class="about-actions">
        <a class="btn btn-solid" href={waLink('Halo Bang Syaii, saya ingin diskusi proyek website atau aplikasi.')} target="_blank" rel="noopener"><Icon name="whatsapp" size={15} /> Mulai diskusi <span class="arrow arrow-up" aria-hidden="true">↗</span></a>
        <a class="about-cv-link" href="/cv"><Icon name="file" size={15} /> Baca CV lengkap <span aria-hidden="true">→</span></a>
      </div>
    </div>

    <div class="about-side">
      <article class="about-card" use:reveal>
        <h3 class="card-title"><Icon name="compass" size={18} /> Cara saya bekerja</h3>
        <ul class="principle-list">
          {#each workingPrinciples as principle}
            <li><Icon name="check-circle" size={14} class="principle-icon" /> <span>{principle}</span></li>
          {/each}
        </ul>
      </article>

      <article class="about-card" use:reveal>
        <h3 class="card-title"><Icon name="link" size={18} /> Tautan</h3>
        <ul class="link-list">
          {#each links as link}
            <li>
              <a href={link.url} target={link.internal ? undefined : '_blank'} rel={link.internal ? undefined : 'noopener'}>
                <span class="link-name"><Icon name={link.icon} size={15} class="link-icon" /><span class="label">{link.label}</span></span>
                <span class="url">{link.display}</span>
                <span class="arr" aria-hidden="true">↗</span>
              </a>
            </li>
          {/each}
        </ul>
      </article>
    </div>
  </div>
</section>
