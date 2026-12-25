<script>
  import avatar from '#lib/assets/avatar.png';
  import ProfileCard from './ProfileCard.svelte';
  import SignalField from './SignalField.svelte';
  import CountUp from './CountUp.svelte';
  import { capabilities, waLink } from '#lib/data.js';

  let { stats } = $props();
</script>

<section class="hero wrap" id="top">
  <SignalField />
  <div class="hero-grid">
    <div class="hero-main">
      <p class="hero-eyebrow">
        <span class="status-dot" aria-hidden="true"></span>
        Freelance web &amp; aplikasi · Menerima proyek baru
      </p>
      <h1 class="hero-name">
        <span class="line"><span class="line-inner">BANG</span></span>
        <span class="line"><span class="line-inner">SYAII<img class="hero-avatar" src={avatar} alt="" width="400" height="400" fetchpriority="high" /></span></span>
      </h1>
      <p class="hero-statement">Website dan aplikasi yang rapi, dari ide sampai siap dipakai.</p>
      <p class="hero-lede">Saya membangun website, aplikasi web, aplikasi Android, dan bot WhatsApp. Proyek open source saya terbuka di GitHub, dan sekarang saya membuka jasa pembuatan website dan aplikasi untuk kebutuhan pribadi maupun usaha.</p>
      <div class="hero-actions">
        <a class="btn btn-solid" href={waLink()} target="_blank" rel="noopener">Diskusikan proyek <span class="arrow arrow-up" aria-hidden="true">↗</span></a>
        <a class="btn btn-ghost" href="#layanan">Lihat layanan <span class="arrow" aria-hidden="true">↓</span></a>
      </div>
      <p class="hero-alt"><a href="#proyek">Lihat dulu proyek yang sudah dikerjakan</a></p>
    </div>

    <ProfileCard />
  </div>

  <div class="capabilities" aria-label="Jenis pekerjaan yang bisa dikerjakan">
    <span class="capabilities-label">Bisa dikerjakan</span>
    <ul class="capabilities-list">
      {#each capabilities as item}
        <li>{item}</li>
      {/each}
    </ul>
  </div>

  <div class="stats">
    <div class="stat">
      <span class="stat-num"><CountUp value={stats.repos} /></span>
      <span class="stat-label">repo publik</span>
    </div>
    <div class="stat">
      <span class="stat-num"><CountUp value={stats.followers} /></span>
      <span class="stat-label">follower</span>
    </div>
    <div class="stat">
      <span class="stat-num"><CountUp value={stats.following} /></span>
      <span class="stat-label">following</span>
    </div>
    <div class="stat">
      <span class="stat-num"><CountUp value={stats.gists} /></span>
      <span class="stat-label">gist publik</span>
    </div>
  </div>
  <p class="stat-source">Angka publik disegarkan dari GitHub API untuk @LT-SYAII.</p>
</section>
