// « Every verb, every hour ». What each verb decides is written in pages/verbs.ts;
// the tenses made of two or three words are put together here.
import type { TenseId } from './tenses';

export type Six = [string, string, string, string, string, string];
export interface Verb {
  verb: string;
  present: Six;
  /** Start of the imparfait: finiss-. */
  was: string;
  simple: Six;
  /** Start of the future and of the conditional: finir-. */
  will: string;
  participle: string;
  /** The verbs of the door (hour III). */
  withEtre?: true;
  subjunctive: Six;
}

const IMPARFAIT = ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'];
const FUTURE = ['ai', 'as', 'a', 'ons', 'ez', 'ont'];
/** The participle after être, for je, tu, elle, nous, vous, ils. */
const AGREES = ['(e)', '(e)', 'e', '(e)s', '(e)(s)', 's'];
const vowel = (s: string) => /^[aeiouéê]/i.test(s);

/** A line of the table: the tense, who, and the form. */
export interface Form { tense: TenseId; past?: true; who: string; form: string }

const WHO = ['je', 'tu', 'elle', 'nous', 'vous', 'ils'];
/** `verbs`: the list, for the verbs that help. */
export function formsOf(verbs: Verb[], v: Verb, person: number): Form[] {
  const verb = (name: string) => verbs.find(x => x.verb === name)!;
  const helper = verb(v.withEtre ? 'être' : 'avoir');
  const done = v.participle + (v.withEtre ? AGREES[person] : '');
  const who = (form: string, que = false) => {
    const plain = person === 0 && vowel(form) ? 'j’' : WHO[person];
    return que ? (person === 2 || person === 5 ? `qu’${plain}` : `que ${plain}`) : plain;
  };
  const line = (tense: TenseId, form: string, more: { que?: boolean; past?: true } = {}): Form => ({ tense, ...(more.past ? { past: true } : {}), who: who(form, more.que), form });
  return [
    line('present', v.present[person]),
    line('passe-recent', `${verb('venir').present[person]} ${vowel(v.verb) ? 'd’' : 'de '}${v.verb}`),
    line('passe-compose', `${helper.present[person]} ${done}`),
    line('imparfait', v.was + IMPARFAIT[person]),
    line('plus-que-parfait', `${helper.was}${IMPARFAIT[person]} ${done}`),
    line('passe-simple', v.simple[person]),
    line('passe-anterieur', `${helper.simple[person]} ${done}`),
    line('futur-proche', `${verb('aller').present[person]} ${v.verb}`),
    line('futur-simple', v.will + FUTURE[person]),
    line('futur-anterieur', `${helper.will}${FUTURE[person]} ${done}`),
    line('conditionnel', v.will + IMPARFAIT[person]),
    line('conditionnel', `${helper.will}${IMPARFAIT[person]} ${done}`, { past: true }),
    line('subjonctif', v.subjunctive[person], { que: true }),
    line('subjonctif', `${helper.subjunctive[person]} ${done}`, { que: true, past: true }),
  ];
}
