<script>
  import avatar from '#lib/assets/avatar.png';
  import { profile } from '#lib/data.js';

  const facts = [
    { label: 'Situs', value: profile.website },
    { label: 'Organisasi', value: profile.org },
    { label: 'Bergabung', value: '2024' },
    { label: 'Status', value: 'Terbuka' }
  ];
</script>

<aside class="profile-card" aria-label="Ringkasan profil">
  <div class="profile-head">
    <img class="profile-avatar" src={avatar} alt="" width="400" height="400" />
    <div class="profile-id">
      <p class="profile-name">{profile.name}</p>
      <p class="profile-meta">@{profile.handle} · {profile.org}</p>
    </div>
  </div>

  <dl class="profile-facts">
    {#each facts as fact}
      <div class="fact"><dt>{fact.label}</dt><dd>{fact.value}</dd></div>
    {/each}
  </dl>

  <a class="profile-link" href="https://github.com/LT-SYAII" target="_blank" rel="noopener">
    Buka profil GitHub <span aria-hidden="true">↗</span>
  </a>
</aside>
