<script>
  import avatar from '#lib/assets/avatar.png';
  import ProfileCard from './ProfileCard.svelte';
  import SignalField from './SignalField.svelte';
  import CountUp from './CountUp.svelte';
  import Icon from './Icon.svelte';
  import { capabilities, waLink } from '#lib/data.js';

  let { stats } = $props();
  const capabilityIcons = ['globe', 'layout', 'window', 'plug', 'phone', 'bot', 'zap'];
</script>

<section class="hero wrap" id="top">
  <SignalField />
  <div class="hero-grid">
    <div class="hero-main">
      <p class="hero-eyebrow">
        <Icon name="briefcase" size={13} />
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
        <a class="btn btn-solid" href={waLink()} target="_blank" rel="noopener"><Icon name="whatsapp" size={16} /> Diskusikan proyek <span class="arrow arrow-up" aria-hidden="true">↗</span></a>
        <a class="btn btn-ghost" href="#layanan"><Icon name="layers" size={15} /> Lihat layanan <span class="arrow" aria-hidden="true">↓</span></a>
      </div>
      <p class="hero-alt"><a href="#proyek"><Icon name="folder" size={13} /> Lihat dulu proyek yang sudah dikerjakan <Icon name="arrow-down" size={13} /></a></p>
    </div>

    <ProfileCard />
  </div>

  <div class="capabilities" aria-label="Jenis pekerjaan yang bisa dikerjakan">
    <span class="capabilities-label">Bisa dikerjakan</span>
    <ul class="capabilities-list">
      {#each capabilities as item, i}
        <li><Icon name={capabilityIcons[i]} size={13} /> {item}</li>
      {/each}
    </ul>
  </div>

  <div class="stats">
    <div class="stat">
      <span class="stat-num"><CountUp value={stats.repos} /></span>
      <span class="stat-label"><Icon name="folder" size={13} /> repo publik</span>
    </div>
    <div class="stat">
      <span class="stat-num"><CountUp value={stats.followers} /></span>
      <span class="stat-label"><Icon name="users" size={13} /> follower</span>
    </div>
    <div class="stat">
      <span class="stat-num"><CountUp value={stats.following} /></span>
      <span class="stat-label"><Icon name="user" size={13} /> following</span>
    </div>
    <div class="stat">
      <span class="stat-num"><CountUp value={stats.gists} /></span>
      <span class="stat-label"><Icon name="file" size={13} /> gist publik</span>
    </div>
  </div>
  <p class="stat-source"><Icon name="info" size={12} /> Angka publik disegarkan dari GitHub API untuk @LT-SYAII.</p>
</section>
