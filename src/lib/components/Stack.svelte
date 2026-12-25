<script>
  import Icon from './Icon.svelte';
  import { curatedProjects } from '#lib/data.js';
  import { techStack } from '#lib/tech.js';
  import { reveal } from '#lib/actions/reveal.js';
  import { filterProjects } from '#lib/ui.svelte.js';

  const projectCount = new Map();
  for (const project of curatedProjects) {
    projectCount.set(project.language, (projectCount.get(project.language) ?? 0) + 1);
  }

  const groupIcons = {
    Bahasa: 'chat',
    'Framework web': 'layers',
    Backend: 'terminal',
    Database: 'database',
    Platform: 'phone',
    Sistem: 'terminal',
    Alat: 'wrench'
  };
</script>

<section class="stack wrap" id="stack" aria-labelledby="stack-title">
  <div class="section-head" use:reveal>
    <div>
      <p class="section-kicker"><Icon name="zap" size={13} /> 04 / Perkakas</p>
      <h2 id="stack-title">Stack yang saya pakai.</h2>
    </div>
    <p class="section-note">Perkakas yang muncul di proyek nyata. Teknologi yang punya proyek bisa diklik untuk memfilter daftar proyek di atas.</p>
  </div>

  <ul class="stack-grid">
    {#each techStack as tech}
      {@const count = projectCount.get(tech.name) ?? 0}
      <li use:reveal>
        {#if count > 0}
          <button
            class="stack-item stack-link"
            onclick={() => filterProjects(tech.name)}
            aria-label="Tampilkan {count} proyek {tech.name}"
          >
            <img class="tech-icon" src={tech.icon} alt="" width="26" height="26" loading="lazy" />
            <span class="stack-text">
              <span class="stack-name">{tech.name}</span>
              <span class="stack-kind"><Icon name={groupIcons[tech.group] ?? 'code'} size={11} /> {tech.group}</span>
            </span>
            <span class="stack-count"><Icon name="filter" size={11} /> {count} proyek</span>
          </button>
        {:else}
          <div class="stack-item">
            <img class="tech-icon" src={tech.icon} alt="" width="26" height="26" loading="lazy" />
            <span class="stack-text">
              <span class="stack-name">{tech.name}</span>
              <span class="stack-kind"><Icon name={groupIcons[tech.group] ?? 'code'} size={11} /> {tech.group}</span>
            </span>
          </div>
        {/if}
      </li>
    {/each}
  </ul>
</section>
