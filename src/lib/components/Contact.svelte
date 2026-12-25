<script>
  import { socials } from '#lib/data.js';
  import { reveal } from '#lib/actions/reveal.js';
  import { showToast } from '#lib/ui.svelte.js';

  function saveContact() {
    const lines = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      'N:;BANG SYAII;;;',
      'FN:BANG SYAII',
      'NICKNAME:LT-SYAII',
      'ORG:SantaMonica',
      'TEL;TYPE=CELL:+6281910094713',
      'URL:https://bang.syaii.sbs',
      'X-SOCIALPROFILE;type=github:https://github.com/LT-SYAII',
      'X-SOCIALPROFILE;type=telegram:https://t.me/bang_syaii',
      'X-SOCIALPROFILE;type=facebook:https://facebook.com/bang.syaii.sbs',
      'END:VCARD',
      ''
    ];
    const blob = new Blob([lines.join('\r\n')], { type: 'text/vcard;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'bang-syaii.vcf';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('Kontak disimpan sebagai bang-syaii.vcf');
  }
</script>

<section class="contact wrap" id="kontak" aria-labelledby="kontak-title">
  <div class="section-head" use:reveal>
    <h2 id="kontak-title">Kontak</h2>
    <p class="section-note">Terbuka untuk proyek, kolaborasi, dan pertanyaan.</p>
  </div>

  <div class="contact-body" use:reveal>
    <div class="contact-intro">
      <p class="contact-lede">Punya ide yang butuh dieksekusi, atau ingin berkolaborasi di proyek open source?</p>
      <button class="btn btn-ghost contact-vcard" onclick={saveContact}>
        Simpan kontak (.vcf) <span class="arrow" aria-hidden="true">↓</span>
      </button>
    </div>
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
