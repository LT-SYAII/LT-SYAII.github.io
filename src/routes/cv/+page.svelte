<script>
  import { profile, socials, curatedProjects } from '#lib/data.js';
  import { techStack } from '#lib/tech.js';

  const year = new Date().getFullYear();

  function printCv() {
    window.print();
  }
</script>

<svelte:head>
  <title>CV · BANG SYAII</title>
  <meta name="description" content="CV BANG SYAII (@LT-SYAII): pengembang perangkat lunak open source di SantaMonica." />
</svelte:head>

<main id="main">
  <div class="cv wrap">
    <div class="cv-toolbar">
      <a class="detail-back" href="/"><span aria-hidden="true">←</span> Kembali ke beranda</a>
      <button class="btn btn-solid" onclick={printCv}>Cetak / simpan PDF <span aria-hidden="true">↓</span></button>
    </div>

    <article class="cv-sheet" aria-label="Curriculum Vitae BANG SYAII">
      <header class="cv-head">
        <h1>BANG SYAII</h1>
        <p class="cv-role">Pengembang perangkat lunak · SantaMonica</p>
        <p class="cv-contact">
          <span>bang.syaii.sbs</span>
          <span>github.com/LT-SYAII</span>
          <span>+62 819-1009-4713</span>
          <span>@bang_syaii</span>
        </p>
      </header>

      <section class="cv-section">
        <h2>Profil</h2>
        <p>
          Pengembang perangkat lunak yang aktif di GitHub sejak 2024 sebagai <strong>@LT-SYAII</strong>, bagian dari
          SantaMonica. Membangun bot WhatsApp, aplikasi Android, dan utilitas web open source dengan Kotlin,
          TypeScript, JavaScript, dan Node.js. Terbuka untuk kolaborasi dan proyek baru.
        </p>
      </section>

      <section class="cv-section">
        <h2>Keahlian</h2>
        <ul class="cv-skills">
          {#each techStack as tech}
            <li>{tech.name}</li>
          {/each}
        </ul>
      </section>

      <section class="cv-section">
        <h2>Proyek open source</h2>
        <ul class="cv-projects">
          {#each curatedProjects as project}
            <li>
              <div class="cv-project-head">
                <strong>{project.name}</strong>
                <span class="cv-project-meta">{project.language} · ★ {project.stars}{project.forks > 0 ? ` · ${project.forks} fork` : ''}</span>
              </div>
              <p>{project.description}</p>
              <span class="cv-url">github.com/LT-SYAII/{project.name}</span>
            </li>
          {/each}
        </ul>
      </section>

      <section class="cv-section">
        <h2>Statistik GitHub</h2>
        <ul class="cv-stats">
          <li><strong>{profile.stats.repos}</strong> repo publik</li>
          <li><strong>{profile.stats.followers}</strong> follower</li>
          <li><strong>{profile.stats.following}</strong> following</li>
          <li><strong>{profile.stats.gists}</strong> gist publik</li>
        </ul>
      </section>

      <section class="cv-section">
        <h2>Kontak</h2>
        <ul class="cv-links">
          {#each socials as social}
            <li><span>{social.label}</span><span>{social.handle}</span></li>
          {/each}
          <li><span>Situs pribadi</span><span>bang.syaii.sbs</span></li>
        </ul>
      </section>

      <footer class="cv-foot">© {year} BANG SYAII · dibuat dari data profil GitHub</footer>
    </article>
  </div>
</main>
