import { hasRecording } from '../audio';
import { tx, type Lang, type Step } from '../types';

/** When audio is missing, show the listening text and skip dictation. */
export function playableSteps(steps: Step[]): Step[] {
  return steps
    .filter(s => s.kind !== 'dictation' || hasRecording(s.text, s.voice))
    .map(s => (s.kind === 'mcq' && s.audio && s.listen && !hasRecording(s.audio, s.voice) ? { ...s, listen: false } : s));
}

export function stepTitle(s: Step, lang: Lang): string {
  switch (s.kind) {
    case 'concept':
    case 'dialogue':
    case 'flashcards': return tx(s.title, lang);
    default: return tx(s.prompt, lang);
  }
}
