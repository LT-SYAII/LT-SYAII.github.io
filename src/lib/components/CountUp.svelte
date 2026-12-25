<script>
  import { onMount } from 'svelte';

  let { value = 0, duration = 850 } = $props();

  let el;
  const initial = $derived(Number(value) || 0);
  let display = $state(0);
  let started = $state(false);
  let inView = $state(false);
  let current = 0;

  onMount(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      inView = true;
      duration = 0;
      return;
    }

    if (!('IntersectionObserver' in window)) {
      inView = true;
      return;
    }

    display = 0;
    current = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        inView = true;
        io.disconnect();
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  });

  $effect(() => {
    if (!inView) return;
    started = true;
    const target = Number(value) || 0;
    if (duration === 0) {
      current = target;
      display = target;
      return;
    }

    const from = current;
    const start = performance.now();
    let raf = 0;

    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      current = Math.round(from + (target - from) * (1 - Math.pow(1 - progress, 3)));
      display = current;
      if (progress < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  });
</script>

<span bind:this={el} class="count-up">{started ? display : initial}</span>
