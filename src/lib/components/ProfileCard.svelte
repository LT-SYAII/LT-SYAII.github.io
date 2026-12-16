<script>
  import { profile } from '#lib/data.js';
</script>

<aside class="profile-card" aria-label="Ringkasan profil GitHub">
  <div class="card-bar">
    <span class="dot" aria-hidden="true"></span>
    <span class="dot" aria-hidden="true"></span>
    <span class="dot" aria-hidden="true"></span>
    <span class="card-title">LT-SYAII ~ profile.json</span>
  </div>
  <dl>
    <div class="row"><dt>login</dt><dd>"{profile.handle}"</dd></div>
    <div class="row"><dt>name</dt><dd>"{profile.name}"</dd></div>
    <div class="row"><dt>org</dt><dd>"{profile.org}"</dd></div>
    <div class="row"><dt>website</dt><dd>"{profile.website}"</dd></div>
    <div class="row"><dt>joined</dt><dd>"{profile.joined}"</dd></div>
    <div class="row"><dt>hireable</dt><dd class="val-green">true</dd></div>
  </dl>
  <div class="card-foot"><span aria-hidden="true">$</span> gh api users/LT-SYAII <span class="block-cursor" aria-hidden="true"></span></div>
</aside>
