export const USER = 'LT-SYAII';

export const profile = {
  name: 'BANG SYAII',
  handle: 'LT-SYAII',
  org: 'SantaMonica',
  website: 'bang.syaii.sbs',
  joined: '2024-03-10',
  stats: { repos: 25, followers: 78, following: 32, gists: 12 }
};

// Kontak resmi. Nomor WhatsApp memakai format internasional tanpa tanda +.
export const socials = [
  { label: 'WhatsApp', handle: '+62 819-1009-4713', url: 'https://wa.me/6281910094713' },
  { label: 'Telegram', handle: '@bang_syaii', url: 'https://t.me/bang_syaii' },
  { label: 'Facebook', handle: 'bang.syaii.sbs', url: 'https://facebook.com/bang.syaii.sbs' },
  { label: 'GitHub', handle: 'github.com/LT-SYAII', url: 'https://github.com/LT-SYAII' }
];

export const curatedProjects = [
  {
    slug: 'botwa',
    name: 'botwa',
    url: 'https://github.com/LT-SYAII/botwa',
    description: 'Bot WhatsApp berbasis Baileys, ditulis dalam TypeScript. Repo paling ramai di profil saya.',
    language: 'TypeScript',
    stars: 25,
    forks: 12
  },
  {
    slug: 'kaguyabot',
    name: 'KaguyaBot',
    url: 'https://github.com/LT-SYAII/KaguyaBot',
    description: 'Bot WhatsApp sederhana berbasis Baileys, ringan dan mudah diubah.',
    language: 'JavaScript',
    stars: 19,
    forks: 11
  },
  {
    slug: 'tikio',
    name: 'tikio',
    url: 'https://github.com/LT-SYAII/tikio',
    demo: 'https://tikio.syaii.my.id',
    description: 'Pengunduh video dan slide TikTok yang cepat. Situsnya bisa dicoba di tikio.syaii.my.id.',
    language: 'Astro',
    stars: 7,
    forks: 7
  },
  {
    slug: 'quriva',
    name: 'quriva',
    url: 'https://github.com/LT-SYAII/quriva',
    description: "Aplikasi Al-Qur'an Android open source.",
    language: 'Kotlin',
    stars: 6,
    forks: 0
  },
  {
    slug: 'my-rest-api',
    name: 'my-rest-api',
    url: 'https://github.com/LT-SYAII/my-rest-api',
    demo: 'https://my-rest-api-six-phi.vercel.app',
    description: 'REST API Node.js + MongoDB dengan login dan register. Demo live-nya ada di Vercel.',
    language: 'Node.js',
    stars: 3,
    forks: 1
  },
  {
    slug: 'librum',
    name: 'Librum',
    url: 'https://github.com/LT-SYAII/Librum',
    description: 'Pembaca novel offline untuk Android: impor EPUB, PDF, dan TXT, lengkap dengan rak, highlight, catatan, dan statistik baca.',
    language: 'Kotlin',
    stars: 0,
    forks: 0
  }
];

export const links = [
  { label: 'GitHub', url: 'https://github.com/LT-SYAII', display: 'github.com/LT-SYAII' },
  { label: 'Situs pribadi', url: 'https://bang.syaii.sbs', display: 'bang.syaii.sbs' },
  { label: 'Tikio', url: 'https://tikio.syaii.my.id', display: 'tikio.syaii.my.id' },
  { label: 'Demo REST API', url: 'https://my-rest-api-six-phi.vercel.app', display: 'my-rest-api-six-phi.vercel.app' },
  { label: 'CV', url: '/cv', display: 'baca & simpan PDF', internal: true }
];
