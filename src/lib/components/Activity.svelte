<script>
  import { onMount } from 'svelte';
  import Icon from './Icon.svelte';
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

  const TYPE_ICON = {
    PushEvent: 'code',
    ReleaseEvent: 'package',
    PullRequestEvent: 'fork',
    CreateEvent: 'plus',
    DeleteEvent: 'trash',
    ForkEvent: 'fork',
    PublicEvent: 'globe',
    IssueCommentEvent: 'chat',
    IssuesEvent: 'alert',
    WatchEvent: 'star',
    CommitCommentEvent: 'chat',
    MemberEvent: 'users'
  };

  const WEEKS = 12;
  const MAX_LATEST = 5;
  const MAX_DAY = 12;

  let events = $state([]);
  let status = $state('loading');
  let selectedDate = $state(null);
  let focusKey = $state(null);
  let tooltip = $state(null);
  let heatmapEl = $state();
  let requestId = 0;

  async function load() {
    const id = ++requestId;
    status = 'loading';
    selectedDate = null;
    tooltip = null;
    try {
      const data = await fetchEvents(USER);
      if (id !== requestId) return;
      if (data === null) throw new Error('GitHub Events API tidak merespons');
      events = data;
      focusKey = new Date().toISOString().slice(0, 10);
      status = 'ready';
    } catch {
      if (id !== requestId) return;
      status = 'error';
    }
  }

  onMount(load);

  function formatDate(key, options) {
    return new Date(`${key}T00:00:00Z`).toLocaleDateString('id-ID', { timeZone: 'UTC', ...options });
  }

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
      const longLabel = formatDate(key, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
      const shortLabel = formatDate(key, { day: 'numeric', month: 'short', year: 'numeric' });
      cells.push({
        key,
        count,
        future: date > today,
        level: levelOf(count),
        aria: `${longLabel}: ${count} event`,
        tip: `${shortLabel} · ${count} event`
      });
    }
    return cells;
  }

  function timeAgo(iso) {
    const diff = Date.now() - new Date(iso).getTime();
    const minutes = Math.floor(diff / 60000);
    if (minutes < 1) return 'baru saja';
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

  const eventsByDate = $derived.by(() => {
    const map = new Map();
    for (const event of events) {
      const key = event.created_at.slice(0, 10);
      if (!map.has(key)) map.set(key, []);
      map.get(key).push(event);
    }
    return map;
  });

  const stats = $derived.by(() => {
    const repos = new Set(events.map((event) => event.repo.name));
    const byType = new Map();
    for (const event of events) byType.set(event.type, (byType.get(event.type) ?? 0) + 1);
    const top = [...byType.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3);
    return { total: events.length, repos: repos.size, top };
  });

  const dayEvents = $derived(selectedDate ? (eventsByDate.get(selectedDate) ?? []) : null);
  const visibleEvents = $derived(
    selectedDate ? dayEvents.slice(0, MAX_DAY) : events.slice(0, MAX_LATEST)
  );
  const selectedLabel = $derived(
    selectedDate
      ? formatDate(selectedDate, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
      : ''
  );
  const minDate = $derived(cells[0]?.key ?? '');
  const maxDate = $derived([...cells].reverse().find((cell) => !cell.future)?.key ?? '');

  function pickDate(event) {
    selectedDate = event.currentTarget.value || null;
    tooltip = null;
  }

  function selectDate(cell) {
    selectedDate = selectedDate === cell.key ? null : cell.key;
    focusKey = cell.key;
  }

  function clearSelection() {
    selectedDate = null;
    tooltip = null;
  }

  function showTip(cell, el) {
    const width = heatmapEl?.clientWidth ?? 0;
    const center = el.offsetLeft + el.offsetWidth / 2;
    const half = Math.min(78, width / 2);
    const x = Math.min(Math.max(center, half), Math.max(half, width - half));
    tooltip = { text: cell.tip, x, y: el.offsetTop };
  }

  function hideTip() {
    tooltip = null;
  }

  function onGridKeydown(event) {
    if (event.key === 'Escape') {
      clearSelection();
      return;
    }

    const currentKey = event.target?.dataset?.key;
    if (!currentKey) return;

    const current = cells.findIndex((cell) => cell.key === currentKey);
    if (current === -1) return;

    let next = current;
    if (event.key === 'ArrowDown') next = current + 1;
    else if (event.key === 'ArrowUp') next = current - 1;
    else if (event.key === 'ArrowLeft') next = current - 7;
    else if (event.key === 'ArrowRight') next = current + 7;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') {
      next = cells.length - 1;
      while (next > 0 && cells[next].future) next -= 1;
    } else {
      return;
    }

    const target = cells[next];
    if (!target || target.future) return;
    event.preventDefault();
    focusKey = target.key;
    heatmapEl?.querySelector(`[data-key="${target.key}"]`)?.focus();
  }
</script>

<section class="activity wrap" id="aktivitas" aria-labelledby="aktivitas-title">
  <div class="section-head" use:reveal>
    <div>
      <p class="section-kicker"><Icon name="activity" size={13} /> 05 / Aktivitas</p>
      <h2 id="aktivitas-title">Jejak kerja terbaru.</h2>
    </div>
    <p class="section-note">Heatmap dan event publik terakhir dari GitHub Events API. Klik satu hari untuk memfilter daftar.</p>
  </div>

  {#if status === 'loading'}
    <div class="activity-body activity-skeleton" role="status" aria-live="polite" aria-busy="true">
      <span class="sr-only">Memuat aktivitas GitHub</span>
      <div class="sk-heat" aria-hidden="true">
        <div class="sk-grid">
          {#each Array(WEEKS * 7) as _, i}
            <span style="--i: {i}"></span>
          {/each}
        </div>
        <span class="sk-line sk-short"></span>
      </div>
      <div class="activity-side" aria-hidden="true">
        <span class="sk-line sk-summary"></span>
        <div class="sk-list">
          {#each Array(MAX_LATEST) as _}
            <span class="sk-line"></span>
          {/each}
        </div>
        <span class="sk-line sk-short"></span>
      </div>
    </div>
  {:else if status === 'error'}
    <div class="activity-error" role="alert">
      <div>
        <p class="activity-error-title"><Icon name="alert" size={19} /> Aktivitas publik tidak bisa dimuat sekarang.</p>
        <p class="activity-error-note">Biasanya karena koneksi terputus atau batas permintaan GitHub API. Coba lagi beberapa saat.</p>
      </div>
      <div class="activity-error-actions">
        <button class="btn btn-solid" onclick={load}><Icon name="refresh" size={14} /> Coba lagi</button>
        <a class="more" href="https://github.com/{USER}" target="_blank" rel="noopener"><Icon name="github" size={15} /> Lihat di GitHub <span aria-hidden="true">↗</span></a>
      </div>
    </div>
  {:else}
    <div class="activity-body" use:reveal>
      <div class="heatmap" bind:this={heatmapEl}>
        <div
          class="heat-grid"
          role="group"
          aria-label="Heatmap aktivitas publik GitHub {WEEKS} minggu terakhir, total {stats.total} event. Gunakan tombol panah untuk berpindah hari, Enter untuk memfilter."
        >
          {#each cells as cell, i}
            {#if cell.future}
              <span class="heat-cell future" style="--i: {i}" aria-hidden="true"></span>
            {:else}
              <button
                type="button"
                class="heat-cell heat-btn {cell.level ? `l${cell.level}` : ''}"
                class:is-selected={selectedDate === cell.key}
                style="--i: {i}"
                data-key={cell.key}
                tabindex={cell.key === focusKey ? 0 : -1}
                aria-pressed={selectedDate === cell.key}
                aria-label={cell.aria}
                onclick={() => selectDate(cell)}
                onkeydown={onGridKeydown}
                onmouseenter={(event) => showTip(cell, event.currentTarget)}
                onmouseleave={hideTip}
                onfocus={(event) => {
                  focusKey = cell.key;
                  showTip(cell, event.currentTarget);
                }}
                onblur={hideTip}
              ></button>
            {/if}
          {/each}
        </div>
        {#if tooltip}
          <div class="heat-tip" style="left: {tooltip.x}px; top: {tooltip.y}px" aria-hidden="true">{tooltip.text}</div>
        {/if}
        <div class="heat-mobile">
          <label for="heat-date">Pilih tanggal</label>
          <input id="heat-date" type="date" min={minDate} max={maxDate} value={selectedDate ?? ''} onchange={pickDate} />
        </div>
        <div class="heat-legend">
          <span><Icon name="calendar" size={12} /> {WEEKS} minggu terakhir</span>
          <span class="legend-scale" aria-hidden="true">
            sedikit
            <i class="heat-cell"></i><i class="heat-cell l1"></i><i class="heat-cell l2"></i><i class="heat-cell l3"></i><i class="heat-cell l4"></i>
            banyak
          </span>
        </div>
      </div>

      <div class="activity-side">
        <p class="activity-summary">
          <span class="summary-item"><Icon name="folder" size={12} /> <strong>{stats.repos}</strong> repo tersentuh</span>
          <span class="summary-sep" aria-hidden="true">·</span>
          <span class="summary-item"><Icon name="activity" size={12} /> <strong>{stats.total}</strong> event publik</span>
        </p>

        {#if selectedDate}
          <div class="activity-filter" aria-live="polite">
            <span class="activity-filter-label"><Icon name="filter" size={12} /> {selectedLabel}: {dayEvents.length} event</span>
            <button class="text-btn" onclick={clearSelection}>Tampilkan semua</button>
          </div>
        {/if}

        {#if visibleEvents.length}
          <ul class="activity-list">
            {#each visibleEvents as event (event.id)}
              <li>
                <span class="act-type"><Icon name={TYPE_ICON[event.type] ?? 'activity'} size={13} /> {TYPE_LABEL[event.type] ?? event.type}</span>
                <span class="act-repo">{repoLabel(event)}</span>
                <span class="act-time">{timeAgo(event.created_at)}</span>
              </li>
            {/each}
          </ul>
          {#if selectedDate && dayEvents.length > MAX_DAY}
            <p class="activity-note">Menampilkan {MAX_DAY} dari {dayEvents.length} event.</p>
          {/if}
        {:else if selectedDate}
          <p class="activity-empty-line">
            Tidak ada event publik pada tanggal ini.
            <button class="text-btn" onclick={clearSelection}>Pilih tanggal lain</button>
          </p>
        {:else}
          <p class="activity-empty-line">Belum ada event publik dalam {WEEKS} minggu terakhir.</p>
        {/if}

        <a class="more" href="https://github.com/{USER}" target="_blank" rel="noopener"><Icon name="github" size={15} /> Lihat di GitHub <span aria-hidden="true">↗</span></a>
      </div>
    </div>
  {/if}
</section>
