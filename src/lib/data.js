export const USER = 'LT-SYAII';
export const SITE_URL = 'https://syaii.runs-on.dev/';
export const WHATSAPP_NUMBER = '6281910094713';
export const WHATSAPP_DISPLAY = '+62 819-1009-4713';

export const profile = {
  name: 'BANG SYAII',
  handle: 'LT-SYAII',
  role: 'Freelance Web & App Developer',
  org: 'SantaMonica',
  website: 'syaii.runs-on.dev',
  joined: '2024-03-10',
  stats: { repos: 25, followers: 78, following: 32, gists: 12 }
};

export function waLink(message = 'Halo Bang Syaii, saya ingin diskusi proyek website atau aplikasi.') {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const briefTemplate = `Halo Bang Syaii, saya ingin diskusi proyek.
Jenis: website / aplikasi web / aplikasi Android / bot
Kebutuhan: ...
Fitur utama: ...
Referensi: ...
Target waktu: ...`;

// Kontak resmi. Nomor WhatsApp memakai format internasional tanpa tanda +.
export const socials = [
  { label: 'WhatsApp', handle: WHATSAPP_DISPLAY, url: waLink(), icon: 'whatsapp' },
  { label: 'Telegram', handle: '@bang_syaii', url: 'https://t.me/bang_syaii', icon: 'telegram' },
  { label: 'Facebook', handle: 'bang.syaii.sbs', url: 'https://facebook.com/bang.syaii.sbs', icon: 'facebook' },
  { label: 'GitHub', handle: 'github.com/LT-SYAII', url: 'https://github.com/LT-SYAII', icon: 'github' }
];

export const capabilities = [
  'Website',
  'Landing page',
  'Aplikasi web',
  'REST API',
  'Aplikasi Android',
  'Bot WhatsApp',
  'Otomasi'
];

export const services = [
  {
    slug: 'website',
    index: '01',
    icon: 'globe',
    title: 'Website & Landing Page',
    summary:
      'Situs profil, portofolio, landing page produk, atau halaman acara. Fokus pada keterbacaan, tampilan responsif, dan struktur yang mudah dipahami mesin pencari.',
    deliverables: [
      'Struktur halaman dan alur baca',
      'Tampilan responsif dari ponsel sampai desktop',
      'Formulir atau tombol kontak',
      'Metadata dan SEO dasar',
      'Siap dipasang di domainmu'
    ],
    tech: ['SvelteKit', 'Astro', 'JavaScript', 'CSS'],
    proof: [{ slug: 'tikio', label: 'tikio' }]
  },
  {
    slug: 'aplikasi-web',
    index: '02',
    icon: 'code',
    title: 'Aplikasi Web & REST API',
    summary:
      'Aplikasi web dengan login, data pengguna, dashboard, atau REST API. Cocok untuk produk internal, alat kerja tim, atau backend aplikasi.',
    deliverables: [
      'Antarmuka web responsif',
      'REST API dan model data',
      'Autentikasi dan hak akses',
      'Integrasi database',
      'Panduan deploy'
    ],
    tech: ['SvelteKit', 'Node.js', 'TypeScript', 'MongoDB'],
    proof: [{ slug: 'my-rest-api', label: 'my-rest-api' }]
  },
  {
    slug: 'android',
    index: '03',
    icon: 'phone',
    title: 'Aplikasi Android',
    summary:
      'Aplikasi Android native dengan Kotlin, termasuk aplikasi yang tetap berguna tanpa koneksi internet.',
    deliverables: [
      'Antarmuka Android',
      'Penyimpanan lokal dan mode offline',
      'Integrasi API bila dibutuhkan',
      'Kode sumber dan build'
    ],
    tech: ['Kotlin', 'Android'],
    proof: [
      { slug: 'quriva', label: 'quriva' },
      { slug: 'librum', label: 'Librum' }
    ]
  },
  {
    slug: 'bot-otomasi',
    index: '04',
    icon: 'bot',
    title: 'Bot WhatsApp & Otomasi',
    summary:
      'Bot WhatsApp berbasis Baileys atau otomasi tugas berulang. Dari perintah sederhana sampai alur yang terhubung ke API lain.',
    deliverables: [
      'Alur perintah dan balasan',
      'Integrasi API pihak ketiga',
      'Penanganan error dan log',
      'Panduan menjalankan bot'
    ],
    tech: ['TypeScript', 'JavaScript', 'Node.js', 'Baileys'],
    proof: [
      { slug: 'botwa', label: 'botwa' },
      { slug: 'kaguyabot', label: 'KaguyaBot' }
    ]
  }
];

export const processSteps = [
  {
    index: '01',
    icon: 'chat',
    title: 'Ceritakan kebutuhan',
    body:
      'Kirim gambaran singkat lewat WhatsApp atau Telegram: masalah yang ingin diselesaikan, fitur utama, referensi bila ada, dan target waktu.',
    output: 'Catatan kebutuhan awal'
  },
  {
    index: '02',
    icon: 'clipboard',
    title: 'Sepakati lingkup',
    body:
      'Saya ajukan rencana fitur, pilihan teknologi, estimasi waktu, dan biaya. Pekerjaan dimulai setelah lingkup dan batas revisi disepakati.',
    output: 'Ruang lingkup dan estimasi'
  },
  {
    index: '03',
    icon: 'code',
    title: 'Bangun bertahap',
    body:
      'Pekerjaan dikerjakan per bagian. Bila relevan, progres bisa dipantau lewat tautan pratinjau atau repo, dan revisi mengikuti kesepakatan awal.',
    output: 'Pratinjau berkala'
  },
  {
    index: '04',
    icon: 'package',
    title: 'Serah terima',
    body:
      'Kode sumber, akses, dan panduan singkat diserahkan. Untuk website, situs bisa langsung dipasang di domainmu.',
    output: 'Kode, akses, dan panduan'
  }
];

export const workingPrinciples = [
  'Lingkup dan batas revisi disepakati sebelum mulai.',
  'Komunikasi lewat WhatsApp atau Telegram.',
  'Kode sumber dan akses diserahkan sesuai kesepakatan.'
];

export const faqs = [
  {
    question: 'Layanan apa saja yang bisa dikerjakan?',
    answer:
      'Website dan landing page, aplikasi web beserta REST API, aplikasi Android, serta bot WhatsApp dan otomasi. Contoh nyatanya bisa dilihat di bagian proyek.'
  },
  {
    question: 'Berapa biaya pembuatannya?',
    answer:
      'Biaya tergantung jumlah fitur, tingkat kesulitan, dan target waktu. Saya tidak memasang harga tetap sebelum tahu lingkupnya. Kirim gambaran kebutuhan lewat WhatsApp, nanti saya bantu rincikan.'
  },
  {
    question: 'Berapa lama pengerjaannya?',
    answer:
      'Durasi mengikuti ruang lingkup. Landing page sederhana dan aplikasi dengan login serta database jelas berbeda. Estimasi waktu disepakati bersama sebelum pekerjaan dimulai.'
  },
  {
    question: 'Apakah bisa memakai domain atau hosting yang sudah ada?',
    answer:
      'Bisa. Website bisa disesuaikan dengan domain, hosting, atau layanan yang sudah kamu pakai. Kalau belum punya, kita bahas pilihannya saat diskusi awal.'
  },
  {
    question: 'Bagaimana dengan revisi?',
    answer:
      'Revisi mengikuti kesepakatan di awal. Sebelum mulai, kita tentukan ruang lingkup dan batas revisi supaya pengerjaan tetap fokus dan tidak melebar.'
  },
  {
    question: 'Bagaimana cara memulai proyek?',
    answer:
      'Kirim pesan ke WhatsApp atau Telegram dengan gambaran singkat: kamu butuh website atau aplikasi, fitur utama, dan target waktu bila ada. Tidak perlu brief panjang.'
  }
];

export const curatedProjects = [
  {
    slug: 'botwa',
    name: 'botwa',
    kind: 'Bot WhatsApp',
    icon: 'bot',
    url: 'https://github.com/LT-SYAII/botwa',
    description: 'Bot WhatsApp berbasis Baileys yang ditulis dalam TypeScript. Repo paling ramai di profil GitHub saya.',
    language: 'TypeScript',
    stars: 25,
    forks: 12
  },
  {
    slug: 'kaguyabot',
    name: 'KaguyaBot',
    kind: 'Bot WhatsApp',
    icon: 'bot',
    url: 'https://github.com/LT-SYAII/KaguyaBot',
    description: 'Bot WhatsApp sederhana berbasis Baileys, ringan dan mudah diubah.',
    language: 'JavaScript',
    stars: 19,
    forks: 11
  },
  {
    slug: 'tikio',
    name: 'tikio',
    kind: 'Website utilitas',
    icon: 'globe',
    url: 'https://github.com/LT-SYAII/tikio',
    demo: 'https://tikio.syaii.my.id',
    description: 'Pengunduh video dan slide TikTok berbasis Astro. Situsnya bisa dicoba di tikio.syaii.my.id.',
    language: 'Astro',
    stars: 7,
    forks: 7
  },
  {
    slug: 'quriva',
    name: 'quriva',
    kind: 'Aplikasi Android',
    icon: 'phone',
    url: 'https://github.com/LT-SYAII/quriva',
    description: "Aplikasi Al-Qur'an Android open source berbasis Kotlin.",
    language: 'Kotlin',
    stars: 6,
    forks: 0
  },
  {
    slug: 'my-rest-api',
    name: 'my-rest-api',
    kind: 'REST API',
    icon: 'terminal',
    url: 'https://github.com/LT-SYAII/my-rest-api',
    demo: 'https://my-rest-api-six-phi.vercel.app',
    description: 'REST API Node.js + MongoDB dengan login dan register. Demo live-nya tersedia di Vercel.',
    language: 'Node.js',
    stars: 3,
    forks: 1
  },
  {
    slug: 'librum',
    name: 'Librum',
    kind: 'Aplikasi Android',
    icon: 'phone',
    url: 'https://github.com/LT-SYAII/Librum',
    description: 'Pembaca novel offline untuk Android: impor EPUB, PDF, dan TXT, lengkap dengan rak, highlight, catatan, dan statistik baca.',
    language: 'Kotlin',
    stars: 0,
    forks: 0
  }
];

export const links = [
  { label: 'GitHub', url: 'https://github.com/LT-SYAII', display: 'github.com/LT-SYAII', icon: 'github' },
  { label: 'Situs pribadi', url: 'https://bang.syaii.sbs', display: 'bang.syaii.sbs', icon: 'globe' },
  { label: 'Tikio', url: 'https://tikio.syaii.my.id', display: 'tikio.syaii.my.id', icon: 'external' },
  { label: 'Demo REST API', url: 'https://my-rest-api-six-phi.vercel.app', display: 'my-rest-api-six-phi.vercel.app', icon: 'terminal' },
  { label: 'CV', url: '/cv', display: 'baca dan simpan PDF', internal: true, icon: 'file' }
];
