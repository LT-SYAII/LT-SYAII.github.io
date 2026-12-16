export const USER = 'LT-SYAII';

export const profile = {
  name: 'BANG SYAII',
  handle: 'LT-SYAII',
  org: 'SantaMonica',
  website: 'bang.syaii.sbs',
  joined: '2024-03-10',
  stats: { repos: 25, followers: 78, following: 32, gists: 12 }
};

export const curatedProjects = [
  {
    name: 'botwa',
    url: 'https://github.com/LT-SYAII/botwa',
    description: 'Bot WhatsApp berbasis Baileys, ditulis dalam TypeScript. Repo paling ramai di profil saya.',
    language: 'TypeScript',
    color: '#3178C6',
    stars: 25,
    forks: 12
  },
  {
    name: 'KaguyaBot',
    url: 'https://github.com/LT-SYAII/KaguyaBot',
    description: 'Bot WhatsApp sederhana berbasis Baileys, ringan dan mudah diubah.',
    language: 'JavaScript',
    color: '#C9A900',
    stars: 19,
    forks: 11
  },
  {
    name: 'tikio',
    url: 'https://github.com/LT-SYAII/tikio',
    description: 'Pengunduh video dan slide TikTok yang cepat. Situsnya bisa dicoba di tikio.syaii.my.id.',
    language: 'Astro',
    color: '#FF5D01',
    stars: 7,
    forks: 7
  },
  {
    name: 'quriva',
    url: 'https://github.com/LT-SYAII/quriva',
    description: "Aplikasi Al-Qur'an Android open source.",
    language: 'Kotlin',
    color: '#7F52D9',
    stars: 6,
    forks: 0
  },
  {
    name: 'my-rest-api',
    url: 'https://github.com/LT-SYAII/my-rest-api',
    description: 'REST API Node.js + MongoDB dengan login dan register. Demo live-nya ada di Vercel.',
    language: 'Node.js',
    color: '#5FA04E',
    stars: 3,
    forks: 1
  },
  {
    name: 'Librum',
    url: 'https://github.com/LT-SYAII/Librum',
    description: 'Pembaca novel offline untuk Android: impor EPUB, PDF, dan TXT, lengkap dengan rak, highlight, catatan, dan statistik baca.',
    language: 'Kotlin',
    color: '#7F52D9',
    stars: 0,
    forks: 0
  }
];

export const links = [
  { label: 'GitHub', url: 'https://github.com/LT-SYAII', display: 'github.com/LT-SYAII' },
  { label: 'Situs pribadi', url: 'https://bang.syaii.sbs', display: 'bang.syaii.sbs' },
  { label: 'Tikio', url: 'https://tikio.syaii.my.id', display: 'tikio.syaii.my.id' },
  { label: 'Demo REST API', url: 'https://my-rest-api-six-phi.vercel.app', display: 'my-rest-api-six-phi.vercel.app' }
];

// Distribusi bahasa repo publik (snapshot; disegarkan dari GitHub API di browser).
export const languageFallback = [
  { name: 'JavaScript', count: 6, color: '#C9A900' },
  { name: 'Kotlin', count: 2, color: '#7F52D9' },
  { name: 'Astro', count: 2, color: '#FF5D01' },
  { name: 'TypeScript', count: 1, color: '#3178C6' },
  { name: 'Go', count: 1, color: '#00ADD8' },
  { name: 'Lainnya', count: 4, color: '#5B655C' }
];

export const languageColors = {
  TypeScript: '#3178C6',
  JavaScript: '#C9A900',
  Kotlin: '#7F52D9',
  Astro: '#FF5D01',
  Go: '#00ADD8',
  CSS: '#663399',
  HTML: '#E34C26',
  Shell: '#89E051',
  Lainnya: '#5B655C'
};
