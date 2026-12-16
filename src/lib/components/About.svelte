<script>
  import { links } from '#lib/data.js';
  import { reveal } from '#lib/actions/reveal.js';
</script>

<section class="about wrap" id="tentang" aria-labelledby="tentang-title">
  <h2 id="tentang-title" class="about-title" use:reveal>Tentang</h2>
  <div class="about-body" use:reveal>
    <p class="about-lede">Developer di balik <strong>@LT-SYAII</strong>, bagian dari SantaMonica.</p>
    <p>Saya membuat perangkat lunak yang praktis dan langsung terasa gunanya. Bot WhatsApp dengan Baileys, aplikasi Android untuk membaca Al-Qur'an dan novel offline, sampai pengunduh TikTok berbasis Astro. Kebanyakan dibangun dengan Kotlin, TypeScript, JavaScript, dan Node.js.</p>
    <p>Profil ini terbuka untuk kolaborasi. Kalau ada proyek yang menarik, atau kamu ingin memakai dan mengembangkan repo saya, mulai dari GitHub.</p>

    <ul class="link-list">
      {#each links as link}
        <li>
          <a href={link.url} target="_blank" rel="noopener">
            <span class="label">{link.label}</span>
            <span class="url">{link.display}</span>
            <span class="arr" aria-hidden="true">↗</span>
          </a>
        </li>
      {/each}
    </ul>
  </div>
</section>
