<script>
  import { onMount } from 'svelte';
  import Hero from '#lib/components/Hero.svelte';
  import Marquee from '#lib/components/Marquee.svelte';
  import Projects from '#lib/components/Projects.svelte';
  import About from '#lib/components/About.svelte';
  import { USER, profile, curatedProjects, languageFallback, languageColors } from '#lib/data.js';
  import { fetchProfile, fetchRepos } from '#lib/github.js';

  // Data tertanam dipakai saat render; angka disegarkan dari GitHub API di browser.
  let stats = $state({ ...profile.stats });
  let projects = $state(curatedProjects.map((project) => ({ ...project })));
  let languages = $state(languageFallback.map((language) => ({ ...language })));

  const marqueeItems = ['WhatsApp Bot', 'Android', 'Kotlin', 'TypeScript', 'Astro', 'Node.js', 'Open Source'];

  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'BANG SYAII',
    alternateName: 'LT-SYAII',
    url: 'https://bang.syaii.sbs',
    image: 'https://avatars.githubusercontent.com/u/162920276?v=4',
    sameAs: ['https://github.com/LT-SYAII'],
    worksFor: { '@type': 'Organization', name: 'SantaMonica' }
  };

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

      const counts = new Map();
      for (const repo of repos) {
        if (repo.fork) continue;
        const name = repo.language ?? 'Lainnya';
        counts.set(name, (counts.get(name) ?? 0) + 1);
      }
      languages = [...counts.entries()]
        .map(([name, count]) => ({ name, count, color: languageColors[name] ?? '#5B655C' }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 6);
    })();
  });
</script>

<svelte:head>
  <title>BANG SYAII · Portofolio Developer</title>
  <meta name="description" content="Portofolio BANG SYAII (@LT-SYAII): bot WhatsApp, aplikasi Android, dan utilitas web open source." />
  <meta property="og:type" content="website" />
  <meta property="og:title" content="BANG SYAII · Portofolio Developer" />
  <meta property="og:description" content="Bot WhatsApp, aplikasi Android, dan utilitas web open source dari @LT-SYAII." />
  <meta property="og:image" content="https://avatars.githubusercontent.com/u/162920276?v=4" />
  <meta property="og:url" content="https://lt-syaii.github.io/porto/" />
  <meta name="twitter:card" content="summary" />
  {@html `<script type="application/ld+json">${JSON.stringify(personSchema)}</script>`}
</svelte:head>

<main id="main">
  <Hero {stats} />
  <Marquee items={marqueeItems} />
  <Projects {projects} repoCount={stats.repos} />
  <About {languages} />
</main>
