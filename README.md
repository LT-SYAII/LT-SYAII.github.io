# Portofolio LT-SYAII

Situs portofolio untuk mempromosikan profil GitHub [@LT-SYAII](https://github.com/LT-SYAII), dibangun dengan **SvelteKit** + **adapter-static**, dan dideploy ke **GitHub Pages**.

Live: https://syaii.runs-on.dev/

## Stack

- SvelteKit 3 (Svelte 5, mode runes)
- Vite 8
- `@sveltejs/adapter-static` (output prerender murni, tanpa server)
- Font: Instrument Sans + Instrument Serif (Google Fonts)
- Tanpa dependency runtime lain

## Struktur

```
src/
  app.css                    Desain global (token warna, tipografi, layout)
  app.html                   Template HTML (lang, tema, no-js fallback)
  lib/
    data.js                  Profil, daftar proyek pilihan, tautan (fallback)
    github.js                Helper fetch GitHub API
    actions/reveal.js        Action IntersectionObserver untuk animasi reveal
    assets/                  avatar.png, favicon.svg, devicons/
    components/              Header, Hero, ProfileCard, Stack, Projects, About, Footer
  routes/
    +layout.svelte           Header/footer global, font, app.css
    +layout.js               prerender = true
    +page.svelte             Halaman utama + SEO head + penyegaran data GitHub
    cv/+page.svelte          CV yang bisa dicetak / disimpan PDF
    proyek/[slug]/           Halaman detail per proyek (prerender semua slug)
static/robots.txt
```

## Menjalankan

```bash
npm install
npm run dev        # http://localhost:5173
```

Build produksi:

```bash
npm run build      # output ke folder build/
npm run preview    # cek hasil build
```

## Deploy

Workflow `.github/workflows/deploy.yml` otomatis build dan deploy ke GitHub Pages setiap push ke `main`.

- Repo ini adalah GitHub Pages *user site* (`LT-SYAII.github.io`), jadi situs tampil di root tanpa `BASE_PATH`.
- Custom domain `syaii.runs-on.dev` dilayani lewat file `static/CNAME` (DNS: A record `syaii` → IP GitHub Pages).
- Untuk custom domain (misalnya `bang.syaii.sbs`), tambahkan file `static/CNAME` berisi domainnya.

## Mengubah konten

- **Profil, proyek, tautan**: `src/lib/data.js`.
- **Teks hero/about/footer**: komponen terkait di `src/lib/components/`.
- **SEO, OG, JSON-LD**: blok `<svelte:head>` di `src/routes/+page.svelte`.
- **Warna dan tipografi**: token di `:root` pada `src/app.css`.

## Catatan data GitHub

Angka repo, follower, following, gist, serta star/fork proyek disegarkan langsung dari GitHub API di browser saat halaman dibuka. Kalau offline atau terkena rate limit (60 request/jam per IP tanpa token), halaman tetap utuh dengan data yang tertanam di `src/lib/data.js`.
