// A short scene: a picture, and what the people say in it.
import type { Given } from '../../inside/types';
import { Rich } from '../../inside/Text';
import { typo } from '../../inside/typo';
import { useArt } from '../art';
import { LitCtx } from '../art/it';
import type { TalkData } from '../types';
import { cx, Page, Spoken } from '../ui';
import { Crop } from './pict';

export function Talk({ data, arg }: Given) {
  const { title, pic, box, lit, intro, lines, note } = data as TalkData, Draw = useArt(arg)?.pics?.[pic], who = [...new Set(lines.map(l => l.who))];
  return (
    <Page className="mv-talk">
      <div className="mv-talk-pic">{box ? <Crop scene={pic} box={box} lit={lit} /> : <LitCtx.Provider value={{ has: () => false, n: 0 }}>{Draw && <Draw />}</LitCtx.Provider>}</div>
      <div className="mv-talk-text">
        <h3 lang="fr">{typo(title[0])}</h3>
        {intro && <p className="mv-talk-intro"><Rich text={intro} /></p>}
        <dl>{lines.map((l, i) => <div key={i} className={['is-one', 'is-two', 'is-three'][who.indexOf(l.who)] ?? 'is-one'}><dt lang="fr">{typo(l.who)}</dt><dd><span lang="fr"><Spoken s={l} /></span><small>{typo(l.en)}</small></dd></div>)}</dl>
        {note && <p className={cx('mv-talk-note')}><Rich text={note} /></p>}
      </div>
    </Page>
  );
}
