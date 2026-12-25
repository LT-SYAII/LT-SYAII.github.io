<script>
  let { status = 404, message = '' } = $props();
  const notFound = $derived(status === 404);
</script>

<svelte:head>
  <title>{notFound ? 'Halaman tidak ditemukan' : 'Terjadi kesalahan'} · BANG SYAII</title>
  <meta name="robots" content="noindex" />
</svelte:head>

<main id="main" class="error-page wrap">
  <p class="error-code" aria-hidden="true">{status}<span>.</span></p>
  <div class="error-body">
    <p class="error-kicker">Kode {status}</p>
    <h1 class="error-title">{notFound ? 'Halaman yang kamu cari tidak ada.' : 'Ada yang gagal dimuat.'}</h1>
    <p class="error-lede">
      {notFound
        ? 'Tautannya mungkin salah ketik atau sudah berubah. Pilih salah satu jalan di bawah.'
        : message || 'Coba muat ulang halaman ini.'}
    </p>
    <div class="error-actions">
      <a class="btn btn-solid" href="/">Kembali ke beranda <span class="arrow" aria-hidden="true">←</span></a>
      <a class="btn btn-ghost" href="/#layanan">Lihat layanan</a>
      <a class="btn btn-ghost" href="/#proyek">Lihat proyek</a>
      <a class="btn btn-ghost" href="/cv">Buka CV</a>
    </div>
  </div>
</main>
