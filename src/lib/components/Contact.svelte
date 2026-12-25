<script>
  import { socials, briefTemplate, waLink } from '#lib/data.js';
  import { reveal } from '#lib/actions/reveal.js';
  import { showToast } from '#lib/ui.svelte.js';
  import { copyText } from '#lib/clipboard.js';

  const waMessage = 'Halo Bang Syaii, saya ingin diskusi proyek website atau aplikasi.';

  async function copyBrief() {
    const ok = await copyText(briefTemplate);
    showToast(ok ? 'Template brief disalin' : 'Gagal menyalin otomatis. Salin manual dari kotak template.');
  }

  function saveContact() {
    const lines = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      'N:;BANG SYAII;;;',
      'FN:BANG SYAII',
      'NICKNAME:LT-SYAII',
      'ORG:SantaMonica',
      'TITLE:Freelance Web & App Developer',
      'TEL;TYPE=CELL:+6281910094713',
      'URL:https://syaii.runs-on.dev/',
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
    <div>
      <p class="section-kicker">08 / Kontak</p>
      <h2 id="kontak-title">Punya proyek? Mari mulai.</h2>
    </div>
    <p class="section-note">Ceritakan kebutuhan website atau aplikasimu. Kita bahas lingkup, estimasi, dan langkah berikutnya sebelum pekerjaan dimulai.</p>
  </div>

  <div class="contact-panel" use:reveal>
    <div class="contact-intro">
      <p class="contact-lede">Kirim gambaran singkat idemu. Tidak perlu brief panjang.</p>
      <div class="contact-actions">
        <a class="btn btn-solid" href={waLink(waMessage)} target="_blank" rel="noopener">Chat WhatsApp <span class="arrow arrow-up" aria-hidden="true">↗</span></a>
        <button class="btn btn-ghost contact-vcard" type="button" onclick={saveContact}>Simpan kontak (.vcf) <span class="arrow" aria-hidden="true">↓</span></button>
      </div>

      <div class="brief-box">
        <div class="brief-head">
          <p class="brief-title">Template brief singkat</p>
          <button class="text-btn contact-brief-copy" type="button" onclick={copyBrief}>Salin template</button>
        </div>
        <pre class="brief-preview">{briefTemplate}</pre>
      </div>
    </div>

    <div class="contact-direct">
      <p class="contact-direct-label">Kontak langsung</p>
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
      <p class="contact-note">Proyek open source saya terbuka di GitHub untuk kamu lihat sebelum memulai.</p>
    </div>
  </div>
</section>
