<script>
  import { processSteps } from '#lib/data.js';
  import { reveal } from '#lib/actions/reveal.js';
</script>

<section class="process wrap" id="proses" aria-labelledby="proses-title">
  <div class="section-head" use:reveal>
    <div>
      <p class="section-kicker">03 / Cara kerja</p>
      <h2 id="proses-title">Dari obrolan pertama sampai serah terima.</h2>
    </div>
    <p class="section-note">Proses yang sama saya pakai untuk proyek kecil maupun yang butuh beberapa tahap. Semua disepakati dulu sebelum kode ditulis.</p>
  </div>

  <ol class="process-grid">
    {#each processSteps as step}
      <li class="process-step" use:reveal>
        <span class="process-num" aria-hidden="true">{step.index}</span>
        <h3 class="process-title">{step.title}</h3>
        <p class="process-body">{step.body}</p>
        <p class="process-output"><span>Hasil</span>{step.output}</p>
      </li>
    {/each}
  </ol>

  <div class="process-note" use:reveal>
    <p class="process-note-title">Yang perlu kamu siapkan</p>
    <p>Gambaran fitur atau masalah yang ingin diselesaikan, referensi visual bila ada, dan domain atau hosting bila sudah punya. Kalau belum lengkap, kita rapikan bersama saat diskusi awal.</p>
  </div>
</section>
