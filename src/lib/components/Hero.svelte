<script>
  import avatar from '#lib/assets/avatar.png';
  import ProfileCard from './ProfileCard.svelte';
  import SignalField from './SignalField.svelte';
  import CountUp from './CountUp.svelte';

  let { stats } = $props();
</script>

<section class="hero wrap" id="top">
  <SignalField />
  <div class="hero-grid">
    <div class="hero-main">
      <h1 class="hero-name">
        <span class="line"><span class="line-inner">BANG</span></span>
        <span class="line"><span class="line-inner">SYAII<span class="cursor" aria-hidden="true"></span><img class="hero-avatar" src={avatar} alt="" width="400" height="400" /></span></span>
      </h1>
      <p class="status"><span class="status-dot" aria-hidden="true"></span>Terbuka untuk kolaborasi</p>
      <p class="hero-lede">Saya membangun perkakas kecil yang dipakai sehari-hari: bot WhatsApp, aplikasi Android, dan utilitas web. Proyek-proyeknya terbuka di GitHub untuk dipakai dan dikembangkan.</p>
      <div class="hero-actions">
        <a class="btn btn-solid" href="#proyek">Lihat proyek <span class="arrow" aria-hidden="true">↓</span></a>
        <a class="btn btn-ghost" href="https://github.com/LT-SYAII" target="_blank" rel="noopener">github.com/LT-SYAII <span class="arrow arrow-up" aria-hidden="true">↗</span></a>
      </div>
    </div>

    <ProfileCard />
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
</section>
