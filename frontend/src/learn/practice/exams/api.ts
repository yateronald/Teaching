// The papers and their correction, asked from the server.
import { useCallback, useEffect, useState } from 'react';
import { locale } from '../../../locale/core';
import { siteApi, type ApiError } from '../../account/api';
import { loadSealed } from '../../sealedAudio';
import { mediaUrl } from '../../mediaUrl';
import type { Lang } from '../../types';
import type { Correction, Marked, MarkedText, Paper, Picks, Transcript } from './types';

const language = (lang: Lang) => (lang === 'fr' ? 'fr' : locale());
const at = (id: string) => `/learn/series/${encodeURIComponent(id)}`;

export const checkAnswer = (id: string, no: number, pick: number, lang: Lang) =>
  siteApi<Correction & { heard: Transcript | null }>(`${at(id)}/check`, { body: { no, pick, language: language(lang) } });
export const handIn = (id: string, picks: Picks, lang: Lang) =>
  siteApi<Marked>(`${at(id)}/submit`, { body: { picks, language: language(lang) } });
export const handInText = (id: string, text: string, lang: Lang) =>
  siteApi<MarkedText>(`${at(id)}/submit`, { body: { text, language: language(lang) } });

/** The paper of a series, asked once the account may open it. */
export function usePaper(id: string, allowed: boolean) {
  const [paper, setPaper] = useState<Paper | null>(null);
  const [error, setError] = useState<ApiError | null>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!allowed) { setPaper(null); return; }
    let on = true;
    setError(null);
    siteApi<{ paper: Paper }>(at(id)).then(r => { if (on) setPaper(r.paper); }, e => { if (on) setError(e as ApiError); });
    return () => { on = false; };
  }, [id, allowed, n]);
  return { paper, error, retry: useCallback(() => setN(x => x + 1), []) };
}

/** A recording of a series, ready to play. */
export const soundUrl = (key: string) => loadSealed(mediaUrl(`/learn/audio/exams/${key}.dat`));

// One player for the whole series: a phone lets a page start a sound only from a tap, and a player
// started once from a tap may then go on by itself.
let player: HTMLAudioElement | null = null;
export const examPlayer = () => (player ??= new Audio());
/** A few milliseconds of silence, played from the tap that opens the room. */
const SILENCE = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
export function wakePlayer() {
  const el = examPlayer();
  el.src = SILENCE;
  void el.play().catch(() => {});
}
