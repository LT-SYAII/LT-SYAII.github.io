<script>
  import avatar from '#lib/assets/avatar.png';
  import { profile, waLink } from '#lib/data.js';

  const facts = [
    { label: 'Fokus', value: 'Website & aplikasi' },
    { label: 'Organisasi', value: profile.org },
    { label: 'GitHub sejak', value: '2024' },
    { label: 'Status', value: 'Terbuka' }
  ];
</script>

<aside class="profile-card" aria-label="Kartu ketersediaan freelance">
  <div class="profile-head">
    <img class="profile-avatar" src={avatar} alt="" width="400" height="400" />
    <div class="profile-id">
      <p class="profile-name">{profile.name}</p>
      <p class="profile-meta">@{profile.handle} · {profile.org}</p>
    </div>
  </div>

  <p class="profile-badge"><span class="profile-dot" aria-hidden="true"></span>Menerima proyek freelance</p>
  <p class="profile-pitch">Website, aplikasi web, Android, dan bot WhatsApp. Dari kebutuhan yang jelas sampai serah terima.</p>

  <dl class="profile-facts">
    {#each facts as fact}
      <div class="fact"><dt>{fact.label}</dt><dd>{fact.value}</dd></div>
    {/each}
  </dl>

  <div class="profile-actions">
    <a class="profile-cta" href={waLink()} target="_blank" rel="noopener">Chat WhatsApp <span aria-hidden="true">↗</span></a>
    <a class="profile-link" href="https://github.com/LT-SYAII" target="_blank" rel="noopener">Lihat GitHub @LT-SYAII <span aria-hidden="true">↗</span></a>
  </div>
</aside>
