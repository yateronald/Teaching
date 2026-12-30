// The voice of the book: only recordings that the site has already. A text that was never
// recorded in one piece is said with several recordings, one after the other, or with a
// piece that is cut out of a longer one.
import { useSyncExternalStore } from 'react';
import { hasRecording, isMuted, recordingUrl, speak, stop } from '../../audio';
import type { Voice } from '../../types';

export type { Voice };
/** The recording it is in, and where: from, to, in seconds. */
export type Cut = [string, number, number];
/** The woman’s voice: the word → its place in a recording. */
export const CLIPS: Record<string, Cut> = {
  deux: ['un, deux, trois, quatre, cinq', 0.92, 1.5],
  trois: ['un, deux, trois, quatre, cinq', 2, 2.55],
  quatre: ['un, deux, trois, quatre, cinq', 3.13, 3.74],
  cinq: ['un, deux, trois, quatre, cinq', 4.05, 4.69],
  sept: ['Sept, huit, neuf, dans mon panier neuf,', 0.02, 0.66],
  huit: ['Sept, huit, neuf, dans mon panier neuf,', 0.7, 1.28],
  dix: ['Dix, onze, douze, elles seront toutes rouges.', 0, 0.72],
  oui: ['Oui, super !', 0, 0.72],
  non: ['Non, je n’y vais jamais.', 0.1, 0.62],
};
/** The pieces that come with the chapters of a book: « m|Ça va ? » → its place. */
const cuts = new Map<string, Cut>();
export const registerCuts = (list: Record<string, Cut> = {}) => { for (const [k, c] of Object.entries(list)) cuts.set(k, c); };

interface Step { text: string; cut?: Cut }
const one = (text: string, voice: Voice): Step | null => {
  const cut = (voice === 'f' ? CLIPS[text] : undefined) ?? cuts.get(`${voice}|${text}`);
  if (cut) return hasRecording(cut[0], voice) ? { text, cut } : null;
  return hasRecording(text, voice) ? { text } : null;
};
/** The sentences of a text; « | » says where to cut when it is not at the end of one. */
export const sentences = (text: string) => (text.includes('|') ? text.split('|') : text.match(/[^.!?…]+[.!?…]+/g) ?? [text]).map(s => s.trim()).filter(Boolean);
/** The recordings that say a text, one after the other; none when one of them is missing. */
function stepsOf(text: string, voice: Voice): Step[] {
  const whole = one(text, voice);
  if (whole) return [whole];
  const parts = sentences(text);
  const all = parts.length > 1 ? parts.map(p => one(p, voice)) : [];
  return all.every(s => s) ? all as Step[] : [];
}

let now = '';
let turn = 0;
const listeners = new Set<() => void>();
const set = (text: string) => { now = text; listeners.forEach(f => f()); };
const subscribe = (f: () => void) => { listeners.add(f); return () => { listeners.delete(f); }; };
/** The text that is being said. */
export const useSaying = () => useSyncExternalStore(subscribe, () => now, () => '');
export const canSay = (text: string, voice: Voice = 'f') => stepsOf(text, voice).length > 0;

let ctx: AudioContext | null = null;
let source: AudioBufferSourceNode | null = null;
let element: HTMLAudioElement | null = null;
const buffers = new Map<string, Promise<AudioBuffer>>();
const silence = () => {
  try { source?.stop(); } catch { /* it has ended */ }
  source = null;
  element?.pause();
  element = null;
};

async function clip([text, from, to]: Cut, voice: Voice, mine: () => boolean): Promise<void> {
  const url = await recordingUrl(text, voice);
  if (!url || !mine()) return;
  try {
    ctx ??= new AudioContext();
    if (ctx.state === 'suspended') await ctx.resume();
    if (!buffers.has(url)) buffers.set(url, fetch(url).then(r => r.arrayBuffer()).then(b => ctx!.decodeAudioData(b)));
    const buffer = await buffers.get(url)!;
    if (!mine()) return;
    await new Promise<void>(resolve => {
      const node = ctx!.createBufferSource(), gain = ctx!.createGain(), t = ctx!.currentTime + 0.01, end = t + to - from;
      node.buffer = buffer;
      gain.gain.setValueAtTime(0, t);
      gain.gain.linearRampToValueAtTime(1, t + 0.012);
      gain.gain.setValueAtTime(1, end - 0.03);
      gain.gain.linearRampToValueAtTime(0, end);
      node.connect(gain).connect(ctx!.destination);
      node.onended = () => resolve();
      node.start(t, from, to - from);
      source = node;
    });
  } catch {
    // The file could not be read as data: the player of the page, stopped in time.
    buffers.delete(url);
    if (!mine()) return;
    await new Promise<void>(resolve => {
      const a = new Audio(url);
      element = a;
      a.currentTime = from;
      a.onerror = () => resolve();
      a.play().then(() => window.setTimeout(() => { a.pause(); resolve(); }, (to - from) * 1000 + 40), () => resolve());
    });
  }
}

/** Says it. The promise ends with the voice, or at once when there is nothing to hear. */
export async function say(text: string, voice: Voice = 'f'): Promise<void> {
  const id = ++turn, mine = () => turn === id;
  silence();
  stop();
  const steps = isMuted() ? [] : stepsOf(text, voice);
  if (!steps.length) { set(''); return; }
  set(text);
  for (const [i, s] of steps.entries()) {
    if (i) await wait(140);
    if (!mine()) return;
    await (s.cut ? clip(s.cut, voice, mine) : speak(s.text, { voice }));
  }
  if (mine()) set('');
}
export function hush() { turn++; silence(); stop(); set(''); }
export const wait = (ms: number) => new Promise<void>(r => { window.setTimeout(r, ms); });
