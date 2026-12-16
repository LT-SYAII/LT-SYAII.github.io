<script>
  import { links } from '#lib/data.js';
  import { reveal } from '#lib/actions/reveal.js';

  let { languages = [] } = $props();
  const maxCount = $derived(Math.max(1, ...languages.map((language) => language.count)));
</script>

<section class="about wrap" id="tentang" aria-labelledby="tentang-title">
  <div class="section-head" use:reveal>
    <h2 id="tentang-title">Tentang</h2>
    <p class="section-note">Developer di balik @LT-SYAII · bagian dari SantaMonica</p>
  </div>

  <div class="bento">
    <article class="bento-card bento-bio" use:reveal>
      <p class="about-lede">Developer di balik <strong>@LT-SYAII</strong>, bagian dari SantaMonica.</p>
      <p>Saya membuat perangkat lunak yang praktis dan langsung terasa gunanya. Bot WhatsApp dengan Baileys, aplikasi Android untuk membaca Al-Qur'an dan novel offline, sampai pengunduh TikTok berbasis Astro. Kebanyakan dibangun dengan Kotlin, TypeScript, JavaScript, dan Node.js.</p>
      <p>Profil ini terbuka untuk kolaborasi. Kalau ada proyek yang menarik, atau kamu ingin memakai dan mengembangkan repo saya, mulai dari GitHub.</p>
    </article>

    <article class="bento-card bento-stack" use:reveal>
      <div class="bento-head">
        <h3>Stack</h3>
        <span class="bento-meta">dari repo publik</span>
      </div>
      <ul class="lang-bars">
        {#each languages as language}
          <li>
            <span class="lang-row">
              <span class="lang-name"><i class="lang-dot" style="--c:{language.color}" aria-hidden="true"></i>{language.name}</span>
              <span class="lang-count">{language.count}</span>
            </span>
            <span class="bar">
              <span class="bar-fill" style="--w:{Math.round((language.count / maxCount) * 100)}%; --c:{language.color}"></span>
            </span>
          </li>
        {/each}
      </ul>
    </article>

    <article class="bento-card bento-links" use:reveal>
      <div class="bento-head">
        <h3>Tautan</h3>
        <span class="bento-meta">temukan saya</span>
      </div>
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
    </article>
  </div>
</section>
