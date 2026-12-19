// All encyclopedia pages, in reading order (pager follows this order).
import { oameni } from './oameni.js';
import { razboaie } from './razboaie.js';
import { locuri } from './locuri.js';
import { armate } from './armate.js';
import { daci } from './daci.js';
import { dacia } from './dacia.js';
import { unelte } from './unelte.js';

export const pages = [...oameni, ...razboaie, ...locuri, ...armate, ...daci, ...dacia, ...unelte];
const seen = new Set();
for (const p of pages) { if (seen.has(p.slug)) throw new Error('duplicate slug ' + p.slug); seen.add(p.slug); }
for (const p of pages) for (const r of p.related || []) if (!seen.has(r)) throw new Error(`${p.slug}: related page "${r}" missing`);
