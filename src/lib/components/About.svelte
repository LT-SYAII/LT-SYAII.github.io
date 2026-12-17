<script>
  import { links } from '#lib/data.js';
  import { reveal } from '#lib/actions/reveal.js';
</script>

<section class="about wrap" id="tentang" aria-labelledby="tentang-title">
  <div class="section-head" use:reveal>
    <h2 id="tentang-title">Tentang</h2>
    <p class="section-note">Developer di balik @LT-SYAII · SantaMonica</p>
  </div>

  <div class="bento">
    <article class="bento-card bento-bio" use:reveal>
      <p class="about-lede">Developer di balik <em>@LT-SYAII</em>, bagian dari SantaMonica.</p>
      <p>Saya membuat perangkat lunak yang praktis dan langsung terasa gunanya. Bot WhatsApp dengan Baileys, aplikasi Android untuk membaca Al-Qur'an dan novel offline, sampai pengunduh TikTok berbasis Astro. Kebanyakan dibangun dengan Kotlin, TypeScript, JavaScript, dan Node.js.</p>
      <p>Profil ini terbuka untuk kolaborasi. Kalau ada proyek yang menarik, atau kamu ingin memakai dan mengembangkan repo saya, mulai dari GitHub.</p>
    </article>

    <article class="bento-card bento-links" use:reveal>
      <h3 class="card-title">Tautan</h3>
      <ul class="link-list">
        {#each links as link}
          <li>
            <a href={link.url} target={link.internal ? undefined : '_blank'} rel={link.internal ? undefined : 'noopener'}>
              <span class="label">{link.label}</span>
              <span class="url">{link.display}</span>
              <span class="arr" aria-hidden="true">↗</span>
            </a>
          </li>
        {/each}
      </ul>
    </article>
  </div>
</section>
