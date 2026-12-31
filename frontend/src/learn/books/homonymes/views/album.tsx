// The whole pack, at the end: by its letters, or by its sounds. A card, or a sound, opens its family.
import { useState } from 'react';
import { useNav } from '../../inside/nav';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { BigWord, Card } from '../art/card';
import { Sign } from '../art/signs';
import { allCards } from '../data';
import type { CardLine } from '../types';
import { cx, Head, Page } from '../ui';

interface AlbumData { by: 'letter' | 'sound'; /** The page of each family. */ at: Record<string, string> }
const plain = (w: string) => w.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace('œ', 'oe').toLowerCase();
const sound = (ipa: string) => ipa.normalize('NFD');
/** The vowels of French, as they rhyme: the last one of a word is the one that is heard best. */
const VOWELS: [string, string, RegExp][] = [['a', 'là', /[aɑ](?!\u0303)/], ['e', 'nez', /e/], ['ɛ', 'mer', /ɛ(?!\u0303)/], ['i', 'nid', /i/], ['o', 'eau', /[oɔ](?!\u0303)/], ['u', 'cou', /u/], ['y', 'mur', /y/], ['ø', 'peu', /[øœə]/], ['ɑ̃', 'dent', /ɑ\u0303/], ['ɛ̃', 'pain', /ɛ\u0303/], ['ɔ̃', 'son', /ɔ\u0303/]];
const lastVowel = (ipa: string) => { const s = sound(ipa); let best = -1, k = -1; VOWELS.forEach(([, , re], i) => { for (const m of s.matchAll(new RegExp(re, 'g'))) if (m.index > best) { best = m.index; k = i; } }); return k; };
const Art = ({ c }: { c: CardLine }) => <Card word={c.w} pic={c.pic} sign={c.sign} tone={c.tone}>{c.pic ? undefined : <BigWord word={c.w} tone={c.tone} />}</Card>;
const named = (c: CardLine) => `${c.art ? `${c.art}${/['’]$/.test(c.art) ? '' : ' '}` : ''}${c.w}`;

function Pager({ at, of, go }: { at: number; of: number; go: (n: number) => void }) {
  if (of < 2) return null;
  return <p className="hm-pager"><button type="button" aria-label="The cards before" disabled={!at} onClick={() => go(at - 1)}>‹</button><span>{at + 1} of {of}</span><button type="button" aria-label="The cards after" disabled={at === of - 1} onClick={() => go(at + 1)}>›</button></p>;
}
function Fam({ cards, at, back }: { cards: CardLine[]; at?: string; back: () => void }) {
  const { go } = useNav(), d = cards[0];
  return (
    <div className="hm-one">
      <header className="hm-fam-head"><Sign k={d.sign} /><div><h3 lang="fr">{typo(d.name)}</h3></div><span className="hm-ipa">[{d.ipa}]</span></header>
      <ul className={`n-${cards.length}`}>{cards.map((c, i) => <li key={i}><Art c={c} /><span><b lang="fr">{typo(named(c))}</b><small>{typo(c.en)}</small></span></li>)}</ul>
      <p className="hm-one-go"><button type="button" className="hm-btn" onClick={back}>Back to the album</button>{at && <button type="button" className="hm-btn is-plain" onClick={() => go(at)}>Its page in the book</button>}</p>
    </div>
  );
}
export function Album({ data }: Given) {
  const { by, at } = data as AlbumData, all = allCards(), letters = by === 'letter';
  const keys = letters ? [...new Set(all.map(c => plain(c.w)[0]))].sort() : VOWELS.map((_, i) => String(i));
  const [key, setKey] = useState(letters ? 'v' : '2'), [leaf, setLeaf] = useState(0), [fam, open] = useState('');
  const list = all.filter(c => plain(c.w)[0] === key).sort((a, b) => plain(a.w).localeCompare(plain(b.w)));
  const fams = [...new Map(all.map(c => [c.fam, c])).values()].filter(c => c.ipa.split(' · ').some(x => lastVowel(x) === Number(key))).sort((a, b) => a.ipa.localeCompare(b.ipa));
  const size = letters ? 12 : 9, n = letters ? list.length : fams.length, page = Math.min(leaf, Math.max(0, Math.ceil(n / size) - 1)), from = page * size;
  return (
    <Page className="hm-album">
      {fam ? <Fam cards={all.filter(c => c.fam === fam)} at={at[fam]} back={() => open('')} /> : (
        <>
          <Head fr={letters ? 'Par lettre' : 'Par son'} en={letters ? `The ${all.length} cards of the book. Touch one to see its family.` : 'Which vowel do you hear, at the end? Touch a family to open it.'} />
          <div className={cx('hm-keys', !letters && 'is-sound')} role="group" aria-label={letters ? 'Letters' : 'Vowels'}>{keys.map(k => <button key={k} type="button" aria-pressed={k === key} onClick={() => { setKey(k); setLeaf(0); }}>{letters ? k.toUpperCase() : <>[{VOWELS[Number(k)][0]}]<small lang="fr">{VOWELS[Number(k)][1]}</small></>}</button>)}</div>
          {letters
            ? <ul className="hm-grid">{list.slice(from, from + size).map((c, i) => <li key={`${key}${from + i}`}><button type="button" onClick={() => open(c.fam)}><Art c={c} /><span lang="fr">{typo(named(c))}</span></button></li>)}</ul>
            : <ul className="hm-sounds">{fams.slice(from, from + size).map(c => <li key={c.fam}><button type="button" onClick={() => open(c.fam)}><span className="hm-ipa">[{c.ipa}]</span><b lang="fr">{typo([...new Set(all.filter(x => x.fam === c.fam).map(x => x.w))].join(', '))}</b></button></li>)}</ul>}
          <Pager at={page} of={Math.ceil(n / size)} go={setLeaf} />
        </>
      )}
    </Page>
  );
}
