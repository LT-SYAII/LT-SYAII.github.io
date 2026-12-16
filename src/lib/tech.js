import android from '#lib/assets/devicons/android-original.svg';
import astro from '#lib/assets/devicons/astro-original.svg';
import git from '#lib/assets/devicons/git-original.svg';
import github from '#lib/assets/devicons/github-original.svg';
import go from '#lib/assets/devicons/go-original.svg';
import javascript from '#lib/assets/devicons/javascript-original.svg';
import kotlin from '#lib/assets/devicons/kotlin-original.svg';
import linux from '#lib/assets/devicons/linux-original.svg';
import mongodb from '#lib/assets/devicons/mongodb-original.svg';
import nodejs from '#lib/assets/devicons/nodejs-original.svg';
import svelte from '#lib/assets/devicons/svelte-original.svg';
import typescript from '#lib/assets/devicons/typescript-original.svg';

export const techStack = [
  { name: 'Kotlin', icon: kotlin },
  { name: 'TypeScript', icon: typescript },
  { name: 'JavaScript', icon: javascript },
  { name: 'Node.js', icon: nodejs },
  { name: 'Astro', icon: astro },
  { name: 'Svelte', icon: svelte },
  { name: 'Go', icon: go },
  { name: 'MongoDB', icon: mongodb },
  { name: 'Android', icon: android },
  { name: 'Linux', icon: linux },
  { name: 'Git', icon: git },
  { name: 'GitHub', icon: github }
];

const byName = new Map(techStack.map((tech) => [tech.name, tech.icon]));

export function iconFor(name) {
  return byName.get(name) ?? byName.get('Git');
}
