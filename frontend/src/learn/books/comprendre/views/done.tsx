// The end of a chapter: what has been done, and what the train has kept.
import { useMemo } from 'react';
import { chapterOf, useBook } from '../../inside/book';
import { useNav } from '../../inside/nav';
import { exercisesIn } from '../../inside/book';
import { resultOf } from '../../inside/results';
import { typo } from '../../inside/typo';
import { useKept } from '../../store';
import { Picture } from '../art/kit';
import { SCENES } from '../art';
import { CHAPTERS } from '../chapters';
import { cx, Page } from '../ui';

/** The chapters whose exercises are all done. */
export function useWon(): Set<string> {
  const book = useBook(), answers = useKept(k => k.answers);
  return useMemo(() => {
    const all = exercisesIn(book), done = new Set<string>();
    for (const c of CHAPTERS) { const mine = all.filter(e => e.chapter === c.id); if (mine.length && mine.every(e => { const r = resultOf(e.ex, answers[e.ex.id] ?? {}); return r.done === r.total; })) done.add(c.id); }
    return done;
  }, [book, answers]);
}
const PICTURE: Record<string, { art: string; fr: string; en: string }> = {
  epreuves: { art: 'oubli', fr: 'Terminus. Quelqu’un a oublié son écharpe.', en: 'End of the line. Somebody has forgotten their scarf.' },
  dialogues: { art: 'hublot', fr: 'Trente degrés, essorage doux : l’écharpe est propre.', en: 'Thirty degrees, a gentle spin: the scarf is clean.' },
  radio: { art: 'antenne', fr: 'Minuit. L’émission est finie, la ville écoute encore.', en: 'Midnight. The programme is over; the town is still listening.' },
  courrier: { art: 'colis', fr: 'Le colis est pour Gaspard. Ce qui dépasse, non.', en: 'The parcel is for Gaspard. What sticks out of it is not.' },
  pieges: { art: 'renarde', fr: 'La renarde connaît les huit pièges. Elle a trouvé mieux.', en: 'The fox knows all eight traps. She has found something better.' },
  textes: { art: 'signet', fr: 'Un marque-page de deux mètres. La bibliothécaire n’a rien dit.', en: 'A bookmark two metres long. The librarian said nothing.' },
  articles: { art: 'coupure', fr: 'Page sept, en bas à droite. Personne ne lit la page sept.', en: 'Page seven, bottom right. Nobody reads page seven.' },
  vite: { art: 'reverbere', fr: '« Trouvée ». Encore faut-il lever les yeux.', en: '“Found”. But one has to look up.' },
  debats: { art: 'ombres', fr: 'Ils se sont serré la main. Leurs ombres, non.', en: 'They shook hands. Their shadows did not.' },
  messages: { art: 'hall', fr: 'Le train est à l’heure. L’écharpe, elle, court toujours.', en: 'The train is on time. The scarf is still on the run.' },
  'blanc-ecouter': { art: 'patere', fr: 'Une écharpe au portemanteau. À qui est-elle ? Silence dans la salle.', en: 'A scarf on the coat hook. Whose is it? Silence in the room.' },
  'blanc-lire': { art: 'tapis', fr: 'L’heure a sonné. Quelqu’un est parti un peu vite.', en: 'Time is up. Somebody left in a bit of a hurry.' },
  trente: { art: 'lueur', fr: 'Ils sont rentrés. La dernière lanterne est pour vous.', en: 'They have gone home. The last lantern is for you.' },
  images: { art: 'bal', fr: 'La journée est finie : on danse !', en: 'The day is over: time to dance!' },
};
export function Done({ chapter }: { chapter: string }) {
  const book = useBook(), { go, pageOf } = useNav(), answers = useKept(k => k.answers), ok = useWon().has(chapter);
  const c = chapterOf(book, chapter)!, next = CHAPTERS[CHAPTERS.findIndex(x => x.id === chapter) + 1], pic = PICTURE[chapter], scene = pic && SCENES[pic.art];
  const list = exercisesIn(book).filter(e => e.chapter === chapter).map(e => ({ ...e, r: resultOf(e.ex, answers[e.ex.id] ?? {}) })), left = list.filter(e => e.r.done < e.r.total).length;
  return (
    <Page className={cx('eq-done', scene && 'has-art')}>
      {scene && <figure className="eq-wide"><Picture box={scene.box} draw={scene.draw} wavy={scene.wavy} /><figcaption><span lang="fr">{typo(pic.fr)}</span> <small>{pic.en}</small></figcaption></figure>}
      <header><h3 lang="fr">{ok ? 'Chapitre terminé' : typo(c.name)}</h3><p>{ok ? 'Every exercise is done. You can do them again whenever you like.' : left === list.length ? 'Here are the exercises of this chapter.' : left === 1 ? 'One exercise is left.' : `${left} exercises are left.`}</p></header>
      <ul>{list.map(e => <li key={e.ex.id} className={e.r.done === e.r.total ? 'is-done' : ''}><button type="button" onClick={() => go(e.sheet)}><i aria-hidden="true" /><span>{typo(e.ex.title)}</span><small>{e.r.done === e.r.total ? `${e.r.right} / ${e.r.total}` : e.r.done ? `${e.r.done} of ${e.r.total}` : 'to do'}</small><em>{pageOf(e.sheet)}</em></button></li>)}</ul>
      {next && <button type="button" className="eq-btn" onClick={() => go(next.id)}>Next: <span lang="fr">{typo(next.name)}</span></button>}
    </Page>
  );
}
