<script>
  import Icon from '#lib/components/Icon.svelte';
  import {
    profile,
    socials,
    curatedProjects,
    services,
    WHATSAPP_DISPLAY,
    SITE_URL
  } from '#lib/data.js';
  import { techStack } from '#lib/tech.js';

  const year = new Date().getFullYear();
  const siteDisplay = SITE_URL.replace(/^https?:\/\//, '').replace(/\/$/, '');

  function printCv() {
    window.print();
  }
</script>

<svelte:head>
  <title>CV · BANG SYAII</title>
  <meta
    name="description"
    content="CV BANG SYAII (@LT-SYAII): freelance web & app developer di SantaMonica. Layanan website, aplikasi web, REST API, Android, dan bot WhatsApp."
  />
</svelte:head>

<main id="main">
  <div class="cv wrap">
    <div class="cv-toolbar">
      <a class="detail-back" href="/"><Icon name="arrow-left" size={14} /> Kembali ke beranda</a>
      <a class="detail-back" href="/#layanan"><Icon name="layers" size={14} /> Lihat layanan</a>
      <button class="btn btn-solid" onclick={printCv}><Icon name="download" size={14} /> Cetak / simpan PDF</button>
    </div>

    <article class="cv-sheet" aria-label="Curriculum Vitae BANG SYAII">
      <header class="cv-head">
        <h1>BANG SYAII</h1>
        <p class="cv-role"><Icon name="briefcase" size={14} /> {profile.role} · {profile.org}</p>
        <p class="cv-contact">
          <span><Icon name="globe" size={13} /> {siteDisplay}</span>
          <span><Icon name="github" size={13} /> github.com/LT-SYAII</span>
          <span><Icon name="whatsapp" size={13} /> {WHATSAPP_DISPLAY}</span>
          <span><Icon name="telegram" size={13} /> @bang_syaii</span>
        </p>
      </header>

      <section class="cv-section">
        <h2><Icon name="user" size={13} /> Profil</h2>
        <p>
          Pengembang perangkat lunak yang aktif di GitHub sejak 2024 sebagai <strong>@LT-SYAII</strong>, bagian dari
          {profile.org}. Membangun website, aplikasi web, REST API, aplikasi Android, dan bot WhatsApp dengan Kotlin,
          TypeScript, JavaScript, Node.js, dan Astro. Terbuka untuk proyek freelance website dan aplikasi.
        </p>
      </section>

      <section class="cv-section">
        <h2><Icon name="layers" size={13} /> Layanan freelance</h2>
        <ul class="cv-services">
          {#each services as service}
            <li>
              <strong><Icon name={service.icon} size={14} /> {service.title}</strong>
              <span>{service.summary}</span>
            </li>
          {/each}
        </ul>
      </section>

      <section class="cv-section">
        <h2><Icon name="code" size={13} /> Keahlian</h2>
        <ul class="cv-skills">
          {#each techStack as tech}
            <li><img class="tech-icon tech-icon-sm" src={tech.icon} alt="" width="13" height="13" loading="lazy" />{tech.name}</li>
          {/each}
        </ul>
      </section>

      <section class="cv-section">
        <h2><Icon name="folder" size={13} /> Proyek open source</h2>
        <ul class="cv-projects">
          {#each curatedProjects as project}
            <li>
              <div class="cv-project-head">
                <strong>{project.name} <span class="cv-project-kind"><Icon name={project.icon} size={12} /> {project.kind}</span></strong>
                <span class="cv-project-meta">{project.language} · ★ {project.stars}{project.forks > 0 ? ` · ${project.forks} fork` : ''}</span>
              </div>
              <p>{project.description}</p>
              <span class="cv-url">{project.url.replace('https://', '')}</span>
            </li>
          {/each}
        </ul>
      </section>

      <section class="cv-section">
        <h2><Icon name="activity" size={13} /> Statistik GitHub</h2>
        <ul class="cv-stats">
          <li><Icon name="folder" size={14} /><span><strong>{profile.stats.repos}</strong> repo publik</span></li>
          <li><Icon name="users" size={14} /><span><strong>{profile.stats.followers}</strong> follower</span></li>
          <li><Icon name="user" size={14} /><span><strong>{profile.stats.following}</strong> following</span></li>
          <li><Icon name="file" size={14} /><span><strong>{profile.stats.gists}</strong> gist publik</span></li>
        </ul>
      </section>

      <section class="cv-section">
        <h2><Icon name="mail" size={13} /> Kontak</h2>
        <ul class="cv-links">
          {#each socials as social}
            <li><span><Icon name={social.icon} size={13} /> {social.label}</span><span>{social.handle}</span></li>
          {/each}
          <li><span><Icon name="globe" size={13} /> Situs</span><span>{siteDisplay}</span></li>
        </ul>
      </section>

      <footer class="cv-foot">© {year} BANG SYAII · dibuat dari data profil GitHub</footer>
    </article>
  </div>
</main>
