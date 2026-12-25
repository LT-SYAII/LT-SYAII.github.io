/**
 * Action Svelte: menambahkan kelas `in-view` sekali saat elemen
 * masuk viewport. Menghormati prefers-reduced-motion dan fallback
 * tanpa IntersectionObserver.
 */
export function reveal(node) {
  const reduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  node.classList.add('reveal');

  if (reduced || !('IntersectionObserver' in window)) {
    node.classList.add('in-view');
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
  );

  io.observe(node);

  return {
    destroy() {
      io.disconnect();
    }
  };
}
