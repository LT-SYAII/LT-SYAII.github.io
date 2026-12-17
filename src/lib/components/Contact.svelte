<script>
  import { socials } from '#lib/data.js';
  import { reveal } from '#lib/actions/reveal.js';
</script>

<section class="contact wrap" id="kontak" aria-labelledby="kontak-title">
  <div class="section-head" use:reveal>
    <h2 id="kontak-title">Kontak</h2>
    <p class="section-note">Terbuka untuk proyek, kolaborasi, dan pertanyaan.</p>
  </div>

  <div class="contact-body" use:reveal>
    <p class="contact-lede">Punya ide yang butuh dieksekusi, atau ingin berkolaborasi di proyek open source?</p>
    <ul class="contact-list">
      {#each socials as social}
        <li>
          <a href={social.url} target="_blank" rel="noopener">
            <span class="label">{social.label}</span>
            <span class="handle">{social.handle}</span>
            <span class="arr" aria-hidden="true">↗</span>
          </a>
        </li>
      {/each}
    </ul>
  </div>
</section>
