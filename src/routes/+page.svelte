<script>
  import { onMount } from 'svelte';
  import Hero from '#lib/components/Hero.svelte';
  import Services from '#lib/components/Services.svelte';
  import Projects from '#lib/components/Projects.svelte';
  import Process from '#lib/components/Process.svelte';
  import Stack from '#lib/components/Stack.svelte';
  import Activity from '#lib/components/Activity.svelte';
  import About from '#lib/components/About.svelte';
  import Faq from '#lib/components/Faq.svelte';
  import Contact from '#lib/components/Contact.svelte';
  import {
    USER,
    SITE_URL,
    WHATSAPP_NUMBER,
    profile,
    curatedProjects,
    services,
    capabilities
  } from '#lib/data.js';
  import { fetchProfile, fetchRepos } from '#lib/github.js';

  const avatarUrl = 'https://avatars.githubusercontent.com/u/162920276?v=4';
  const siteTitle = 'BANG SYAII · Jasa Website & Aplikasi Freelance';
  const siteDescription =
    'Jasa freelance website, landing page, aplikasi web, REST API, aplikasi Android, dan bot WhatsApp oleh BANG SYAII (@LT-SYAII). Lihat proyek nyata dan mulai diskusi.';

  const personId = `${SITE_URL}#person`;
  const serviceId = `${SITE_URL}#layanan`;
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': personId,
        name: 'BANG SYAII',
        alternateName: 'LT-SYAII',
        jobTitle: profile.role,
        url: SITE_URL,
        image: avatarUrl,
        sameAs: [
          'https://github.com/LT-SYAII',
          'https://t.me/bang_syaii',
          'https://facebook.com/bang.syaii.sbs',
          'https://bang.syaii.sbs'
        ],
        worksFor: { '@type': 'Organization', name: profile.org },
        knowsAbout: capabilities
      },
      {
        '@type': 'ProfessionalService',
        '@id': serviceId,
        name: 'BANG SYAII · Jasa Website & Aplikasi',
        description: siteDescription,
        url: SITE_URL,
        image: avatarUrl,
        founder: { '@id': personId },
        telephone: `+${WHATSAPP_NUMBER}`,
        availableLanguage: 'id',
        serviceType: capabilities,
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Layanan pembuatan website dan aplikasi',
          itemListElement: services.map((service, i) => ({
            '@type': 'Offer',
            position: i + 1,
            itemOffered: {
              '@type': 'Service',
              name: service.title,
              description: service.summary,
              serviceType: service.title,
              url: `${SITE_URL}#layanan-${service.slug}`
            }
          }))
        }
      }
    ]
  };

  // Data tertanam dipakai saat render; angka disegarkan dari GitHub API di browser.
  let stats = $state({ ...profile.stats });
  let projects = $state(curatedProjects.map((project) => ({ ...project })));

  onMount(() => {
    (async () => {
      const user = await fetchProfile(USER);
      if (!user) return;
      stats = {
        repos: user.public_repos,
        followers: user.followers,
        following: user.following,
        gists: user.public_gists
      };
    })();

    (async () => {
      const repos = await fetchRepos(USER);
      if (!repos?.length) return;

      const byName = new Map(repos.map((repo) => [repo.name.toLowerCase(), repo]));
      projects = projects.map((project) => {
        const repo = byName.get(project.name.toLowerCase());
        return repo
          ? { ...project, stars: repo.stargazers_count, forks: repo.forks_count }
          : project;
      });
    })();
  });
</script>

<svelte:head>
  <title>{siteTitle}</title>
  <meta name="description" content={siteDescription} />
  <link rel="canonical" href={SITE_URL} />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:site_name" content="BANG SYAII" />
  <meta property="og:title" content={siteTitle} />
  <meta property="og:description" content={siteDescription} />
  <meta property="og:image" content={avatarUrl} />
  <meta property="og:url" content={SITE_URL} />
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content={siteTitle} />
  <meta name="twitter:description" content={siteDescription} />
  <meta name="twitter:image" content={avatarUrl} />
  {@html `<script type="application/ld+json">${JSON.stringify(schema)}</script>`}
</svelte:head>

<main id="main">
  <Hero {stats} />
  <Services />
  <Projects {projects} repoCount={stats.repos} />
  <Process />
  <Stack />
  <Activity />
  <About />
  <Faq />
  <Contact />
</main>
