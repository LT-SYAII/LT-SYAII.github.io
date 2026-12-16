<script>
  import { flip } from 'svelte/animate';
  import { fade } from 'svelte/transition';
  import { reveal } from '#lib/actions/reveal.js';
  import { iconFor } from '#lib/tech.js';

  let { projects, repoCount } = $props();

  let active = $state('Semua');
  const languages = $derived(['Semua', ...new Set(projects.map((project) => project.language))]);
  const filtered = $derived(
    active === 'Semua' ? projects : projects.filter((project) => project.language === active)
  );
</script>

<section class="projects wrap" id="proyek" aria-labelledby="proyek-title">
  <div class="section-head" use:reveal>
    <h2 id="proyek-title">Proyek pilihan</h2>
    <p class="section-note">Enam repo pilihan dari profil GitHub, diurutkan dari jumlah star.</p>
  </div>

  <div class="chips" role="group" aria-label="Filter proyek berdasarkan bahasa" use:reveal>
    {#each languages as language}
      <button class="chip" class:active={active === language} onclick={() => (active = language)} aria-pressed={active === language}>
        {language}
      </button>
    {/each}
  </div>

  <div class="project-list">
    {#each filtered as project (project.name)}
      <a
        class="project"
        href={project.url}
        target="_blank"
        rel="noopener"
        animate:flip={{ duration: 380 }}
        in:fade={{ duration: 300 }}
        out:fade={{ duration: 180 }}
      >
        <span class="node" aria-hidden="true"></span>
        <span class="project-main">
          <span class="project-name">{project.name}</span>
          <span class="project-desc">{project.description}</span>
        </span>
        <span class="project-meta">
          <span class="lang"><img class="tech-icon tech-icon-sm" src={iconFor(project.language)} alt="" width="13" height="13" loading="lazy" />{project.language}</span>
          <span class="meta-stars"><span aria-hidden="true">★</span> {project.stars}</span>
          {#if project.forks > 0}
            <span class="meta-forks">{project.forks} fork</span>
          {/if}
          <span class="project-arrow" aria-hidden="true">↗</span>
        </span>
      </a>
    {/each}
  </div>

  <a class="more" href="https://github.com/LT-SYAII?tab=repositories" target="_blank" rel="noopener">Lihat semua {repoCount} repo di GitHub <span aria-hidden="true">↗</span></a>
</section>
