<script>
  let { items = [], speed = 38 } = $props();
</script>

<div class="marquee" aria-hidden="true">
  <div class="marquee-track" style="--speed:{speed}s">
    {#each [0, 1] as copy (copy)}
      <div class="marquee-group">
        {#each items as item}
          <span class="marquee-item">{item}</span>
          <span class="marquee-sep">✦</span>
        {/each}
      </div>
    {/each}
  </div>
</div>
