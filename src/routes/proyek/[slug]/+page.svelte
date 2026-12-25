<script>
  import { iconFor } from '#lib/tech.js';

  let { data } = $props();
  const { project, prev, next } = $derived(data);
</script>

<svelte:head>
  <title>{project.name} · BANG SYAII</title>
  <meta name="description" content={project.description} />
  <meta property="og:title" content="{project.name} · BANG SYAII" />
  <meta property="og:description" content={project.description} />
</svelte:head>

<main id="main">
  <article class="detail wrap">
    <a class="detail-back" href="/#proyek"><span aria-hidden="true">←</span> Semua proyek</a>

    <header class="detail-head">
      <p class="detail-kicker">
        <img class="tech-icon tech-icon-sm" src={iconFor(project.language)} alt="" width="13" height="13" />
        {project.language}
      </p>
      <h1 class="detail-title" style={`view-transition-name: project-${project.slug}`}>{project.name}</h1>
      <p class="detail-lede">{project.description}</p>
    </header>

    <dl class="detail-meta">
      <div><dt>Bahasa</dt><dd>{project.language}</dd></div>
      <div><dt>Bintang</dt><dd>{project.stars}</dd></div>
      <div><dt>Fork</dt><dd>{project.forks}</dd></div>
      <div><dt>Pemilik</dt><dd>@LT-SYAII</dd></div>
    </dl>

    <div class="detail-actions">
      <a class="btn btn-solid" href={project.url} target="_blank" rel="noopener">Repo GitHub <span class="arrow arrow-up" aria-hidden="true">↗</span></a>
      {#if project.demo}
        <a class="btn btn-ghost" href={project.demo} target="_blank" rel="noopener">Coba demo <span class="arrow arrow-up" aria-hidden="true">↗</span></a>
      {/if}
    </div>

    <nav class="detail-nav" aria-label="Proyek lain">
      <a href="/proyek/{prev.slug}">
        <span class="dir" aria-hidden="true">←</span>
        <span class="name">{prev.name}</span>
      </a>
      <a href="/proyek/{next.slug}" class="next">
        <span class="name">{next.name}</span>
        <span class="dir" aria-hidden="true">→</span>
      </a>
    </nav>
  </article>
</main>
