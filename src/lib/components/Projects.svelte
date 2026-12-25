<script>
  import { flip } from 'svelte/animate';
  import { fade } from 'svelte/transition';
  import Icon from './Icon.svelte';
  import { reveal } from '#lib/actions/reveal.js';
  import { iconFor } from '#lib/tech.js';
  import { ui } from '#lib/ui.svelte.js';
  import { prefersReducedMotion } from '#lib/motion.js';
  import { waLink } from '#lib/data.js';

  let { projects, repoCount } = $props();
  const reduceMotion = prefersReducedMotion();

  const languages = $derived(['Semua', ...new Set(projects.map((project) => project.language))]);
  const active = $derived(languages.includes(ui.projectFilter) ? ui.projectFilter : 'Semua');
  const filtered = $derived(
    active === 'Semua' ? projects : projects.filter((project) => project.language === active)
  );
</script>

<section class="projects wrap" id="proyek" aria-labelledby="proyek-title">
  <div class="section-head" use:reveal>
    <div>
      <p class="section-kicker"><Icon name="folder" size={13} /> 02 / Bukti kerja</p>
      <h2 id="proyek-title">Proyek yang sudah jalan.</h2>
    </div>
    <p class="section-note">Enam repo pilihan dari profil GitHub, diurutkan dari jumlah star. Klik satu proyek untuk melihat detail dan tautan demo.</p>
  </div>

  <div class="chips" role="group" aria-label="Filter proyek berdasarkan bahasa" use:reveal>
    {#each languages as language}
      <button
        class="chip"
        class:active={active === language}
        onclick={() => (ui.projectFilter = language)}
        aria-pressed={active === language}
      >
        <Icon name={language === 'Semua' ? 'layers' : 'code'} size={12} />
        {language}
      </button>
    {/each}
  </div>

  <p class="sr-only" aria-live="polite">
    {active === 'Semua'
      ? `Menampilkan semua ${filtered.length} proyek`
      : `Menampilkan ${filtered.length} proyek ${active}`}
  </p>

  <div class="project-list">
    {#each filtered as project (project.name)}
      <a
        class="project"
        href="/proyek/{project.slug}"
        animate:flip={{ duration: reduceMotion ? 0 : 380 }}
        in:fade={{ duration: reduceMotion ? 0 : 300 }}
        out:fade={{ duration: reduceMotion ? 0 : 180 }}
      >
        <span class="node" aria-hidden="true"></span>
        <span class="project-main">
          <span class="project-name" style={`view-transition-name: project-${project.slug}`}>{project.name}</span>
          <span class="project-desc">{project.description}</span>
        </span>
        <span class="project-meta">
          <span class="project-kind"><Icon name={project.icon} size={13} /> {project.kind}</span>
          <span class="lang"><img class="tech-icon tech-icon-sm" src={iconFor(project.language)} alt="" width="13" height="13" loading="lazy" />{project.language}</span>
          <span class="meta-stars"><Icon name="star" size={12} /> {project.stars}</span>
          {#if project.forks > 0}
            <span class="meta-forks"><Icon name="fork" size={12} /> {project.forks} fork</span>
          {/if}
          <span class="project-arrow" aria-hidden="true"><Icon name="arrow-right" size={15} /></span>
        </span>
      </a>
    {/each}
  </div>

  <div class="projects-foot">
    <a class="more" href="https://github.com/LT-SYAII?tab=repositories" target="_blank" rel="noopener"><Icon name="github" size={15} /> Lihat semua {repoCount} repo di GitHub <span aria-hidden="true">↗</span></a>
    <a class="btn btn-ghost" href={waLink('Halo Bang Syaii, saya ingin membuat proyek seperti yang ada di portofolio.')} target="_blank" rel="noopener"><Icon name="whatsapp" size={15} /> Diskusikan proyek serupa <span class="arrow arrow-up" aria-hidden="true">↗</span></a>
  </div>
</section>
