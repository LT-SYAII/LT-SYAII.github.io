<script>
  import { services, waLink } from '#lib/data.js';
  import { reveal } from '#lib/actions/reveal.js';
</script>

<section class="services wrap" id="layanan" aria-labelledby="layanan-title">
  <div class="section-head" use:reveal>
    <div>
      <p class="section-kicker">01 / Layanan</p>
      <h2 id="layanan-title">Yang bisa saya bangun untukmu.</h2>
    </div>
    <p class="section-note">Empat jenis pekerjaan yang paling dekat dengan proyek yang sudah saya kerjakan. Ruang lingkup tiap proyek dibicarakan dulu sebelum mulai.</p>
  </div>

  <div class="service-list">
    {#each services as service (service.slug)}
      <article
        class="service"
        id={`layanan-${service.slug}`}
        use:reveal
        aria-labelledby={`layanan-${service.slug}-title`}
      >
        <span class="service-index" aria-hidden="true">{service.index}</span>
        <div class="service-main">
          <h3 class="service-title" id={`layanan-${service.slug}-title`}>{service.title}</h3>
          <p class="service-summary">{service.summary}</p>
          <p class="service-proof">
            <span class="service-label">Contoh nyata</span>
            <span class="service-proof-links">
              {#each service.proof as item, i}
                {#if i > 0}<span class="service-proof-sep" aria-hidden="true">, </span>{/if}<a class="service-proof-link" href={`/proyek/${item.slug}`}>{item.label}</a>
              {/each}
            </span>
          </p>
        </div>
        <div class="service-aside">
          <p class="service-label">Termasuk</p>
          <ul class="service-items">
            {#each service.deliverables as item}
              <li>{item}</li>
            {/each}
          </ul>
          <p class="service-tech"><span class="service-label">Stack</span> {service.tech.join(', ')}</p>
        </div>
      </article>
    {/each}
  </div>

  <div class="services-foot" use:reveal>
    <p>Biaya dan waktu pengerjaan tergantung ruang lingkup. Tidak ada paket harga tetap sebelum kebutuhannya jelas.</p>
    <a class="btn btn-solid" href={waLink()} target="_blank" rel="noopener">Ceritakan kebutuhanmu <span class="arrow arrow-up" aria-hidden="true">↗</span></a>
  </div>
</section>
