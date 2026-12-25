<script>
  import Icon from './Icon.svelte';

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
    <p class="error-kicker"><Icon name={notFound ? 'compass' : 'alert'} size={14} /> Kode {status}</p>
    <h1 class="error-title">{notFound ? 'Halaman yang kamu cari tidak ada.' : 'Ada yang gagal dimuat.'}</h1>
    <p class="error-lede">
      {notFound
        ? 'Tautannya mungkin salah ketik atau sudah berubah. Pilih salah satu jalan di bawah.'
        : message || 'Coba muat ulang halaman ini.'}
    </p>
    <div class="error-actions">
      <a class="btn btn-solid" href="/"><Icon name="home" size={15} /> Kembali ke beranda</a>
      <a class="btn btn-ghost" href="/#layanan"><Icon name="layers" size={15} /> Lihat layanan</a>
      <a class="btn btn-ghost" href="/#proyek"><Icon name="folder" size={15} /> Lihat proyek</a>
      <a class="btn btn-ghost" href="/cv"><Icon name="file" size={15} /> Buka CV</a>
    </div>
  </div>
</main>
