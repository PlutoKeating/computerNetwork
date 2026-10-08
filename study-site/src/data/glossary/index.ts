import type { Glossary, GlossaryEntry } from './types.ts';
import ch1 from './ch1.ts';
import ch2 from './ch2.ts';
import ch3 from './ch3.ts';
import ch4 from './ch4.ts';
import ch5 from './ch5.ts';
import ch6 from './ch6.ts';
import ch7 from './ch7.ts';
import lab from './lab.ts';

export type { Glossary, GlossaryEntry };

/** All terms, keyed by id. Later files never override an id defined earlier. */
export const glossary: Glossary = {};
for (const part of [ch1, ch2, ch3, ch4, ch5, ch6, ch7, lab]) {
  for (const [id, entry] of Object.entries(part)) {
    if (!(id in glossary)) glossary[id] = entry;
  }
}

/** Term ids referenced as [text](term:id) in a Markdown source, in order of first use. */
export const termIdsIn = (md: string): string[] => {
  const seen = new Set<string>();
  for (const m of md.matchAll(/\]\(term:([\w-]+)\)/g)) seen.add(m[1]);
  return [...seen];
};
