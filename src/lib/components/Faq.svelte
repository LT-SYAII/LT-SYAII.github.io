<script>
  import { faqs, waLink } from '#lib/data.js';
  import { reveal } from '#lib/actions/reveal.js';
</script>

<section class="faq wrap" id="faq" aria-labelledby="faq-title">
  <div class="faq-intro" use:reveal>
    <p class="section-kicker">07 / FAQ</p>
    <h2 id="faq-title">Pertanyaan yang sering muncul.</h2>
    <p class="faq-lede">Belum ketemu jawabannya? Tanyakan langsung lewat WhatsApp atau Telegram.</p>
    <a class="btn btn-ghost" href={waLink('Halo Bang Syaii, saya ingin bertanya tentang jasa pembuatan website atau aplikasi.')} target="_blank" rel="noopener">Tanya via WhatsApp <span class="arrow arrow-up" aria-hidden="true">↗</span></a>
  </div>

  <div class="faq-list" use:reveal>
    {#each faqs as item}
      <details class="faq-item">
        <summary>
          <span class="faq-q">{item.question}</span>
          <span class="faq-icon" aria-hidden="true">+</span>
        </summary>
        <p class="faq-a">{item.answer}</p>
      </details>
    {/each}
  </div>
</section>
