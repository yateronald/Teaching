// The question to try on the top of each list. Public: never one of a practice.
// The right word comes first (shuffled on screen).
import { b, type T } from '../../types';
import type { DrillSkill } from './types';

export const TRY: Record<DrillSkill, { fr: string; options: string[]; why: T }[]> = {
  grammar: [
    {
      fr: 'Tu veux ___ café ? Il en reste une tasse.', options: ['du', 'de', 'des'],
      why: b('**Du** is for a quantity you do not count: du café, du thé, du riz.', '**Du** s’emploie pour une quantité qu’on ne compte pas : du café, du thé, du riz.'),
    },
    {
      fr: 'Quand le téléphone a sonné, je ___.', options: ['dormais', 'ai dormi', 'dors'],
      why: b('The action was going on when something happened: imparfait.', 'L’action était en cours quand quelque chose est arrivé : imparfait.'),
    },
    {
      fr: 'Ta sœur ? Je ___ ai parlé hier soir.', options: ['lui', 'la', 'l’'],
      why: b('Parler **à** quelqu’un: the pronoun is **lui**, for a man or a woman.', 'On parle **à** quelqu’un : le pronom est **lui**, pour un homme ou une femme.'),
    },
    {
      fr: 'Il faut que vous ___ à l’heure.', options: ['soyez', 'êtes', 'serez'],
      why: b('**Il faut que** is followed by the subjunctive: que vous soyez.', '**Il faut que** est suivi du subjonctif : que vous soyez.'),
    },
  ],
  vocabulary: [
    {
      fr: 'Je n’ai pas de monnaie. Vous acceptez la ___ ?', options: ['carte', 'caisse', 'facture'],
      why: b('You pay **par carte**. La caisse is the till, la facture is the invoice.', 'On paie **par carte**. La caisse est l’endroit où l’on paie, la facture est le document.'),
    },
    {
      fr: 'Elle a ___ un rendez-vous chez le dentiste.', options: ['pris', 'fait', 'donné'],
      why: b('In French, you **take** an appointment: prendre rendez-vous.', 'On dit **prendre** rendez-vous.'),
    },
    {
      fr: 'Il pleut des cordes : prends ton ___ !', options: ['parapluie', 'parasol', 'paravent'],
      why: b('**Il pleut des cordes** means that it is pouring. Le parasol protects you from the sun.', '**Il pleut des cordes** veut dire qu’il pleut très fort. Le parasol protège du soleil.'),
    },
    {
      fr: 'Le projet a pris du ___ : il finira un mois plus tard.', options: ['retard', 'temps libre', 'délai'],
      why: b('**Prendre du retard** means to fall behind. Un délai is the time you are given.', '**Prendre du retard**, c’est finir plus tard que prévu. Un délai est le temps qu’on vous donne.'),
    },
  ],
};
