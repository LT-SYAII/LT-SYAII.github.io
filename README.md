# Portofolio LT-SYAII

Situs portofolio untuk mempromosikan profil GitHub [@LT-SYAII](https://github.com/LT-SYAII), dibangun dengan **SvelteKit** + **adapter-static**, dan dideploy ke **GitHub Pages**.

Live: https://lt-syaii.github.io/porto/

## Stack

- SvelteKit 3 (Svelte 5, mode runes)
- Vite 8
- `@sveltejs/adapter-static` (output prerender murni, tanpa server)
- Font: Bricolage Grotesque + JetBrains Mono (Google Fonts)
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

- Build memakai `BASE_PATH=/porto` karena ini GitHub Pages *project site* (`https://lt-syaii.github.io/porto/`).
- Kalau nama repo berubah, sesuaikan `BASE_PATH` di workflow.
- Untuk custom domain di root (misalnya `bang.syaii.sbs`), set `BASE_PATH` menjadi kosong dan tambahkan file `static/CNAME` berisi domainnya.

## Mengubah konten

- **Profil, proyek, tautan**: `src/lib/data.js`.
- **Teks hero/about/footer**: komponen terkait di `src/lib/components/`.
- **SEO, OG, JSON-LD**: blok `<svelte:head>` di `src/routes/+page.svelte`.
- **Warna dan tipografi**: token di `:root` pada `src/app.css`.

## Catatan data GitHub

Angka repo, follower, following, gist, serta star/fork proyek disegarkan langsung dari GitHub API di browser saat halaman dibuka. Kalau offline atau terkena rate limit (60 request/jam per IP tanpa token), halaman tetap utuh dengan data yang tertanam di `src/lib/data.js`.
