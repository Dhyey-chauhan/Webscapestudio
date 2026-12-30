import 'server-only';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { z } from 'zod';
import { concepts as rawConcepts } from '@/content/concepts';
import { team as rawTeam } from '@/content/sections';
import { conceptSchema, personSchema, type Concept, type Person, type Screen } from './schema';

const MIN_SCREENS = 12;

function assertFile(src: string) {
  if (!existsSync(join(process.cwd(), 'public', src))) {
    throw new Error(`Missing image: public${src}`);
  }
}

/** Validated at build time: the build fails on a missing image, alt text or too few screens. */
export const concepts: Concept[] = z.array(conceptSchema).parse(rawConcepts);
export const people: Person[] = z.array(personSchema).parse(rawTeam.people);

for (const c of concepts) [c.card, ...c.screens].forEach((img) => assertFile(img.src));
for (const p of people) assertFile(p.photo.src);

export type WallTile = Screen & { concept: string; conceptIndex: string; tags: readonly string[]; slug: string };

/** Hero tiles: concepts interleaved, so neighbours are never from the same concept. */
export const wallTiles: WallTile[] = (() => {
  const tiles: WallTile[] = [];
  const longest = Math.max(...concepts.map((c) => c.screens.length));
  for (let i = 0; i < longest; i++) {
    for (const c of concepts) {
      const s = c.screens[i];
      if (s) tiles.push({ ...s, concept: c.name, conceptIndex: c.index, tags: c.tags, slug: c.slug });
    }
  }
  if (tiles.length < MIN_SCREENS) {
    throw new Error(`The hero needs at least ${MIN_SCREENS} screens; the concepts give ${tiles.length}.`);
  }
  return tiles;
})();
