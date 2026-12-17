<script>
  import { onMount } from 'svelte';
  import { fetchEvents } from '#lib/github.js';
  import { USER } from '#lib/data.js';
  import { reveal } from '#lib/actions/reveal.js';

  const TYPE_LABEL = {
    PushEvent: 'Push kode',
    ReleaseEvent: 'Rilis',
    PullRequestEvent: 'Pull request',
    CreateEvent: 'Buat branch/tag',
    DeleteEvent: 'Hapus branch/tag',
    ForkEvent: 'Fork',
    PublicEvent: 'Jadikan publik',
    IssueCommentEvent: 'Komentar issue',
    IssuesEvent: 'Issue',
    WatchEvent: 'Star',
    CommitCommentEvent: 'Komentar commit',
    MemberEvent: 'Anggota'
  };

  const WEEKS = 12;

  let events = $state([]);
  let loaded = $state(false);

  onMount(async () => {
    const data = await fetchEvents(USER);
    if (data?.length) events = data;
    loaded = true;
  });

  function levelOf(count) {
    if (count === 0) return 0;
    if (count === 1) return 1;
    if (count <= 3) return 2;
    if (count <= 6) return 3;
    return 4;
  }

  function buildHeatmap(list) {
    const counts = new Map();
    for (const event of list) {
      const key = event.created_at.slice(0, 10);
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }

    const today = new Date();
    today.setUTCHours(0, 0, 0, 0);
    // Mulai dari hari Minggu 11 minggu lalu agar kolom = minggu, baris = hari.
    const start = new Date(today);
    start.setUTCDate(today.getUTCDate() - today.getUTCDay() - (WEEKS - 1) * 7);

    const cells = [];
    for (let i = 0; i < WEEKS * 7; i++) {
      const date = new Date(start);
      date.setUTCDate(start.getUTCDate() + i);
      const key = date.toISOString().slice(0, 10);
      const count = counts.get(key) ?? 0;
      cells.push({ key, count, future: date > today, level: levelOf(count) });
    }
    return cells;
  }

  function timeAgo(iso) {
    const diff = Date.now() - new Date(iso).getTime();
    const minutes = Math.floor(diff / 60000);
    if (minutes < 60) return `${minutes} menit lalu`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours} jam lalu`;
    const days = Math.floor(hours / 24);
    if (days < 30) return `${days} hari lalu`;
    return new Date(iso).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
  }

  function repoLabel(event) {
    const [owner, name] = event.repo.name.split('/');
    return owner === USER ? name : `${owner}/${name}`;
  }

  const cells = $derived(buildHeatmap(events));

  const stats = $derived.by(() => {
    const repos = new Set(events.map((event) => event.repo.name));
    const byType = new Map();
    for (const event of events) byType.set(event.type, (byType.get(event.type) ?? 0) + 1);
    const top = [...byType.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3);
    return { total: events.length, repos: repos.size, top };
  });

  const latest = $derived(events.slice(0, 5));
</script>

<section class="activity wrap" id="aktivitas" aria-labelledby="aktivitas-title">
  <div class="section-head" use:reveal>
    <h2 id="aktivitas-title">Aktivitas</h2>
    <p class="section-note">Heatmap dan event publik terakhir dari GitHub Events API.</p>
  </div>

  {#if events.length}
    <div class="activity-body" use:reveal>
      <div class="heatmap">
        <div
          class="heat-grid"
          role="img"
          aria-label="Heatmap aktivitas publik GitHub {WEEKS} minggu terakhir, total {stats.total} event"
        >
          {#each cells as cell}
            <span
              class="heat-cell {cell.level ? `l${cell.level}` : ''}"
              class:future={cell.future}
              title="{cell.key}: {cell.count} event"
            ></span>
          {/each}
        </div>
        <div class="heat-legend">
          <span>{WEEKS} minggu terakhir</span>
          <span class="legend-scale" aria-hidden="true">
            sedikit
            <i class="heat-cell"></i><i class="heat-cell l1"></i><i class="heat-cell l2"></i><i class="heat-cell l3"></i><i class="heat-cell l4"></i>
            banyak
          </span>
        </div>
      </div>

      <div class="activity-side">
        <p class="activity-summary">
          <strong>{stats.repos}</strong> repo tersentuh · <strong>{stats.total}</strong> event publik
        </p>
        <ul class="activity-list">
          {#each latest as event}
            <li>
              <span class="act-type">{TYPE_LABEL[event.type] ?? event.type}</span>
              <span class="act-repo">{repoLabel(event)}</span>
              <span class="act-time">{timeAgo(event.created_at)}</span>
            </li>
          {/each}
        </ul>
        <a class="more" href="https://github.com/{USER}" target="_blank" rel="noopener">Lihat di GitHub <span aria-hidden="true">↗</span></a>
      </div>
    </div>
  {:else if loaded}
    <p class="activity-empty">
      Aktivitas publik tidak bisa dimuat sekarang.
      <a href="https://github.com/{USER}" target="_blank" rel="noopener">Lihat di GitHub <span aria-hidden="true">↗</span></a>
    </p>
  {/if}
</section>
