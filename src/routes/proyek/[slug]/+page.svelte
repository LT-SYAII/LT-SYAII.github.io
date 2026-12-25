<script>
  import Icon from '#lib/components/Icon.svelte';
  import { iconFor } from '#lib/tech.js';
  import { SITE_URL, waLink } from '#lib/data.js';

  let { data } = $props();
  const { project, prev, next } = $derived(data);
  const pageUrl = $derived(`${SITE_URL}proyek/${project.slug}`);
  const similarLink = $derived(waLink(`Halo Bang Syaii, saya ingin membuat proyek seperti ${project.name} (${project.kind}).`));
</script>

<svelte:head>
  <title>{project.name} · BANG SYAII</title>
  <meta name="description" content={project.description} />
  <link rel="canonical" href={pageUrl} />
  <meta property="og:type" content="article" />
  <meta property="og:title" content="{project.name} · BANG SYAII" />
  <meta property="og:description" content={project.description} />
  <meta property="og:url" content={pageUrl} />
</svelte:head>

<main id="main">
  <article class="detail wrap">
    <a class="detail-back" href="/#proyek"><Icon name="arrow-left" size={14} /> Semua proyek</a>

    <header class="detail-head">
      <p class="detail-kicker">
        <img class="tech-icon tech-icon-sm" src={iconFor(project.language)} alt="" width="13" height="13" />
        {project.language}
        <span class="detail-kicker-sep" aria-hidden="true">·</span>
        <Icon name={project.icon} size={13} />
        {project.kind}
      </p>
      <h1 class="detail-title" style={`view-transition-name: project-${project.slug}`}>{project.name}</h1>
      <p class="detail-lede">{project.description}</p>
    </header>

    <dl class="detail-meta">
      <div><dt><Icon name="code" size={12} /> Bahasa</dt><dd>{project.language}</dd></div>
      <div><dt><Icon name="layers" size={12} /> Jenis</dt><dd>{project.kind}</dd></div>
      <div><dt><Icon name="star" size={12} /> Bintang</dt><dd>{project.stars}</dd></div>
      <div><dt><Icon name="fork" size={12} /> Fork</dt><dd>{project.forks}</dd></div>
    </dl>

    <div class="detail-actions">
      <a class="btn btn-solid" href={project.url} target="_blank" rel="noopener"><Icon name="github" size={15} /> Repo GitHub <span class="arrow arrow-up" aria-hidden="true">↗</span></a>
      {#if project.demo}
        <a class="btn btn-ghost" href={project.demo} target="_blank" rel="noopener"><Icon name="external" size={15} /> Coba demo live <span class="arrow arrow-up" aria-hidden="true">↗</span></a>
      {/if}
      <a class="btn btn-ghost" href="/#layanan"><Icon name="layers" size={15} /> Lihat layanan <span class="arrow" aria-hidden="true">↓</span></a>
    </div>

    <aside class="detail-cta" aria-labelledby="detail-cta-title">
      <div>
        <p class="detail-cta-kicker"><Icon name="chat" size={12} /> Butuh yang serupa?</p>
        <h2 id="detail-cta-title">Punya kebutuhan proyek seperti {project.name}?</h2>
        <p class="detail-cta-note">Ceritakan kebutuhanmu. Lingkup, teknologi, estimasi, dan biaya dibahas dulu sebelum mulai.</p>
      </div>
      <a class="btn btn-solid" href={similarLink} target="_blank" rel="noopener"><Icon name="whatsapp" size={15} /> Diskusikan proyek serupa <span class="arrow arrow-up" aria-hidden="true">↗</span></a>
    </aside>

    <nav class="detail-nav" aria-label="Proyek lain">
      <a href="/proyek/{prev.slug}">
        <span class="dir" aria-hidden="true"><Icon name="arrow-left" size={15} /></span>
        <span class="name">{prev.name}</span>
      </a>
      <a href="/proyek/{next.slug}" class="next">
        <span class="name">{next.name}</span>
        <span class="dir" aria-hidden="true"><Icon name="arrow-right" size={15} /></span>
      </a>
    </nav>
  </article>
</main>
