import { error } from '@sveltejs/kit';
import { curatedProjects } from '#lib/data.js';

// Semua halaman detail di-prerender saat build (adapter-static, strict).
export const entries = () => curatedProjects.map((project) => ({ slug: project.slug }));

export function load({ params }) {
  const index = curatedProjects.findIndex((project) => project.slug === params.slug);
  if (index === -1) error(404, 'Proyek tidak ditemukan');

  const project = curatedProjects[index];
  const prev = curatedProjects[(index - 1 + curatedProjects.length) % curatedProjects.length];
  const next = curatedProjects[(index + 1) % curatedProjects.length];

  return { project, prev, next };
}
