// The introduction of a practice item that needs an account or Premium: what its page
// says about it before the exercise is open (account/ItemGate.tsx). Written by
// scripts/learn-pack.mjs (practiceIntro) with the fields below and nothing else: no
// sentence, question, answer or recording of the exercise is ever in it.
//
// Texts, dialogues, ear courses and drills carry it in their public module, in place
// of the exercise. Dictations and listening documents are listed in one catalogue that
// every page of the learning space reads: their introductions are in a file of their
// own (intros/*.json, filled by the build), downloaded when one of them is opened.
// The pre-render registers them all up front (ssr.ts).
import { useEffect, useState } from 'react';
import { loadCourseTexts } from '../../locale/packs';
import type { T } from '../types';
import { DIALOGUES } from './dialogues/meta';
import { getDialogue, loadDialogue } from './dialogues/registry';
import { getDrill, loadDrill } from './drills/registry';
import { getEar, loadEar } from './ear/registry';
import { getText, loadText } from './registry';
import type { GlossEntry } from './types';

export interface TextIntro { warmup?: T; focus?: T; /** The first words of its glossary, six at most. */ words: GlossEntry[]; questions: number }
export interface DialogueIntro { setting?: T; /** Their names. */ speakers: string[]; tip?: T; lines: number; questions: number }
export interface EarIntro { goal?: T; takeaway?: T; items: number }
export interface DrillIntro { title?: T; body?: T }
/** The titles of its spelling rules. */
export interface DictationIntro { rules: T[] }
export interface ListeningIntro { goal?: T; strategy?: T; questions: number }

export interface Intros { text: TextIntro; dialogue: DialogueIntro; ear: EarIntro; drill: DrillIntro; dictation: DictationIntro; doc: ListeningIntro }
export type IntroKind = keyof Intros;

const dictations = new Map<string, DictationIntro>();
const documents = new Map<string, ListeningIntro>();
export const registerDictationIntros = (all: Record<string, DictationIntro>) => { for (const id in all) dictations.set(id, all[id]); };
export const registerListeningIntros = (all: Record<string, ListeningIntro>) => { for (const id in all) documents.set(id, all[id]); };

const read: { [K in IntroKind]: (id: string) => Intros[K] | undefined } = {
  text: id => getText(id)?.intro,
  dialogue: id => getDialogue(id)?.intro,
  ear: id => getEar(id)?.intro,
  drill: id => getDrill(id)?.intro,
  dictation: id => dictations.get(id),
  doc: id => documents.get(id),
};
const load: Record<IntroKind, (id: string) => Promise<unknown>> = {
  text: loadText,
  dialogue: async id => { const d = DIALOGUES.find(x => x.id === id); return d && loadDialogue(id, d.theme); },
  ear: loadEar,
  drill: loadDrill,
  dictation: () => import('./intros/dictation.json').then(m => registerDictationIntros(m.default)),
  doc: () => import('./intros/listening.json').then(m => registerListeningIntros(m.default)),
};

const ready = new Map<string, Promise<void>>();
/** Downloads the introduction of a locked item, with its Hindi or Punjabi texts. */
export function loadIntro(kind: IntroKind, id: string): Promise<void> {
  const key = `${kind}:${id}`;
  let p = ready.get(key);
  if (!p) {
    p = Promise.all([load[kind](id), loadCourseTexts(`practice/${kind}/${id}`)]).then(() => {}, () => { ready.delete(key); });
    ready.set(key, p);
  }
  return p;
}

/** An introduction: immediately when already loaded (pre-render, hydration), else after download. */
export function useIntro<K extends IntroKind>(kind: K, id: string): Intros[K] | undefined {
  const [, arrived] = useState(0);
  useEffect(() => {
    let live = true;
    void loadIntro(kind, id).then(() => { if (live) arrived(n => n + 1); });
    return () => { live = false; };
  }, [kind, id]);
  return read[kind](id);
}
