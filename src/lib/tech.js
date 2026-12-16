import android from '#lib/assets/devicons/android-original.svg?no-inline';
import astro from '#lib/assets/devicons/astro-original.svg?no-inline';
import git from '#lib/assets/devicons/git-original.svg?no-inline';
import github from '#lib/assets/devicons/github-original.svg?no-inline';
import go from '#lib/assets/devicons/go-original.svg?no-inline';
import javascript from '#lib/assets/devicons/javascript-original.svg?no-inline';
import kotlin from '#lib/assets/devicons/kotlin-original.svg?no-inline';
import linux from '#lib/assets/devicons/linux-original.svg?no-inline';
import mongodb from '#lib/assets/devicons/mongodb-original.svg?no-inline';
import nodejs from '#lib/assets/devicons/nodejs-original.svg?no-inline';
import svelte from '#lib/assets/devicons/svelte-original.svg?no-inline';
import typescript from '#lib/assets/devicons/typescript-original.svg?no-inline';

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
