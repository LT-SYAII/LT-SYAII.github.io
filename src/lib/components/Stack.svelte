<script>
  import { techStack } from '#lib/tech.js';
  import { reveal } from '#lib/actions/reveal.js';
</script>

<section class="stack wrap" id="stack" aria-labelledby="stack-title">
  <div class="section-head" use:reveal>
    <h2 id="stack-title">Stack</h2>
    <p class="section-note">Perkakas yang paling sering saya pakai.</p>
  </div>

  <ul class="stack-grid">
    {#each techStack as tech}
      <li class="stack-item" use:reveal>
        <img class="tech-icon" src={tech.icon} alt="" width="26" height="26" loading="lazy" />
        <span class="stack-name">{tech.name}</span>
      </li>
    {/each}
  </ul>
</section>
