<script>
  import { onMount } from 'svelte';
  import Hero from '#lib/components/Hero.svelte';
  import Stack from '#lib/components/Stack.svelte';
  import Projects from '#lib/components/Projects.svelte';
  import Activity from '#lib/components/Activity.svelte';
  import About from '#lib/components/About.svelte';
  import Contact from '#lib/components/Contact.svelte';
  import { USER, profile, curatedProjects } from '#lib/data.js';
  import { fetchProfile, fetchRepos } from '#lib/github.js';

  // Data tertanam dipakai saat render; angka disegarkan dari GitHub API di browser.
  let stats = $state({ ...profile.stats });
  let projects = $state(curatedProjects.map((project) => ({ ...project })));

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
  <meta property="og:url" content="https://syaii.runs-on.dev/" />
  <meta name="twitter:card" content="summary" />
  {@html `<script type="application/ld+json">${JSON.stringify(personSchema)}</script>`}
</svelte:head>

<main id="main">
  <Hero {stats} />
  <Stack />
  <Projects {projects} repoCount={stats.repos} />
  <Activity />
  <About />
  <Contact />
</main>
