// The arrival: half past nine, the lighthouse. Forty questions, a licence, and the whole code in one line each.
import { ban, chapter, danger, info, l, must, plate, scene, sheet, signs, article, p } from './make';
import type { CodeRow, PaperData } from '../types';
import { CODE } from './code';

type Ask = PaperData['rounds'][number];
/** A question: the sentence and its gap, its English, the answers (the right one first: they are placed afterwards), its article, and why. */
const q = (no: string, to: string, text: string, en: string, ok: string, others: [string, string], place: 0 | 1 | 2, why: string): Ask => { const opts: string[] = [...others]; opts.splice(place, 0, ok); return { no, to, q: text, en, opts, ok: place, why }; };

const PAPERS: Omit<PaperData, 'floor'>[] = [
  {
    fr: 'Le quai', en: 'Ten questions, one for each step of the harbour. The keeper walks behind you with a lamp, and says nothing.',
    asides: ['The keeper writes something down.', 'A seagull has seen everything. It will say nothing.', 'The keeper looks at the sea.', 'Somewhere, a boat creaks.', 'The keeper turns a page.'],
    rounds: [
      q('1-1', 'cest-il-est-qui', '___ un très bon film.', 'It is a very good film.', 'C’est', ['Il est', 'Ce'], 1, '*Un* comes next: *c’est*.'),
      q('2-3', 'articles-zero', 'Je ne prends jamais ___ sucre.', 'I never take sugar.', 'de', ['du', 'le'], 2, 'After *jamais*, none at all: *de*.'),
      q('3-2', 'pronoms-verbes', 'Ma sœur ? Je ___ réponds ce soir.', 'My sister? I will answer her tonight.', 'lui', ['la', 'le'], 0, '*Répondre **à** quelqu’un*: *lui*, for a woman too.'),
      q('4-4', 'y-en-nombre', 'Des timbres ? Il m’___ reste deux.', 'Stamps? I have two left.', 'en', ['y', 'les'], 1, 'The number stays, and *en* picks up the stamps.'),
      q('5-2', 'relatifs-ou', 'Voilà la rue ___ j’ai grandi.', 'This is the street where I grew up.', 'où', ['que', 'dont'], 2, 'A place: *où*.'),
      q('6-1', 'temps-depuis', 'Elle travaille ici ___ trois ans.', 'She has been working here for three years.', 'depuis', ['pendant', 'il y a'], 0, 'She is still there: the present and *depuis*.'),
      q('7-2', 'lieux-pays', 'Mes cousins habitent ___ Japon.', 'My cousins live in Japan.', 'au', ['en', 'à'], 2, '*Le Japon* has no final *-e*: *au*.'),
      q('8-1', 'accord-etre', 'Ma mère est ___ à midi.', 'My mother left at noon.', 'partie', ['parti', 'parties'], 1, 'With *être*, look at the subject: one woman, *-e*.'),
      q('9-2', 'negation-plus', 'Il n’y a ___ dans le frigo.', 'There is nothing in the fridge.', 'rien', ['pas', 'personne'], 0, '*Rien*, for things. *Personne* would be somebody hiding in there.'),
      q('10-1', 'subjonctif-falloir', 'Il faut que tu ___ patiente.', 'You must be patient.', 'sois', ['es', 'seras'], 1, '*Il faut que*: subjunctive, *que tu sois*.'),
    ],
  },
  {
    fr: 'L’escalier', en: 'It goes round, and so do the questions. Breathe at each window.',
    asides: ['Do not hold the rail. It has just been painted.', 'The keeper counts the steps in a low voice.', 'Through the window, the harbour is already small.', 'The keeper whistles. You will never know why.', 'Nils has stopped, to admire the view.'],
    rounds: [
      q('11-1', 'adjectif-bon', 'Il explique vraiment ___.', 'He explains really well.', 'bien', ['bon', 'bonne'], 2, 'How does he explain? *Bien*, and it never changes.'),
      q('12-4', 'rapporter-si', 'Si j’___ le choix, je resterais ici.', 'If I had the choice, I would stay here.', 'avais', ['aurais', 'aurai'], 0, '*Je resterais*: so *si* and the *imparfait*.'),
      q('1-3', 'cest-il-est-heure', '___ onze heures, je vais me coucher.', 'It is eleven o’clock, I am going to bed.', 'Il est', ['C’est', 'Il fait'], 1, 'The clock: *il est*.'),
      q('2-1', 'articles-chien', 'Tu aimes ___ jazz ?', 'Do you like jazz?', 'le', ['du', 'de'], 1, 'After *aimer*, the whole kind: *le*.'),
      q('3-4', 'pronoms-ordre', 'C’est ma clé ! Rends-___ !', 'That is my key! Give it back to me!', 'la-moi', ['me-la', 'moi-la'], 2, 'An order: *la* first, then *moi*.'),
      q('4-2', 'y-en-a-ca', 'Ton examen ? N’___ pense plus.', 'Your exam? Stop thinking about it.', 'y', ['en', 'le'], 0, '*Penser **à** quelque chose*: *y*.'),
      q('5-3', 'relatifs-dont', 'Voici le livre ___ je t’ai parlé.', 'Here is the book I told you about.', 'dont', ['que', 'où'], 1, '*Parler **de***: *dont* takes this *de* on board.'),
      q('6-3', 'temps-ago', 'Dépêche-toi, le bus part ___ dix minutes !', 'Hurry up, the bus leaves in ten minutes!', 'dans', ['en', 'il y a'], 2, 'A point in front of us: *dans*. *En* would time the trip.'),
      q('7-3', 'lieux-chez', 'Mon fils est ___ médecin.', 'My son is at the doctor’s.', 'chez le', ['au', 'à le'], 1, 'A person: *chez*.'),
      q('8-3', 'accord-retro', 'Montre-moi les photos que tu as ___.', 'Show me the photos you have taken.', 'prises', ['pris', 'prise'], 0, '*Les photos* are already behind, in the mirror: *-es*.'),
    ],
  },
  {
    fr: 'La chambre du gardien', en: 'A bed, a stove, a ship in a bottle. Sit down if you like. He makes tea, and nobody dares to ask for sugar.',
    asides: ['The kettle is the only one who speaks.', 'The keeper blows on his tea.', 'It took him nine years to put the ship in the bottle.', 'The keeper looks at the clock, then at you.', 'Farid has found the biscuits.'],
    rounds: [
      q('9-1', 'negation-deux', 'Elle a décidé de ___.', 'She has decided not to come.', 'ne pas venir', ['ne venir pas', 'ne vient pas'], 1, 'Before an infinitive, *ne pas* stays in one piece.'),
      q('10-3', 'subjonctif-esperer', 'J’espère qu’il ___ beau demain.', 'I hope the weather will be nice tomorrow.', 'fera', ['fasse', 'faisait'], 0, '*Espérer que*: headlights on, and the future.'),
      q('11-2', 'adjectif-mieux', 'C’est la ___ nouvelle du jour !', 'It is the best news of the day!', 'meilleure', ['mieux', 'plus bonne'], 2, '*Bonne* → *la meilleure*.'),
      q('12-2', 'rapporter-passe', 'Hier, il m’a dit qu’il ___ en retard.', 'Yesterday he told me he would be late.', 'serait', ['sera', 'soit'], 1, 'He said: « Je serai en retard ». The future steps back.'),
      q('1-5', 'cest-il-est-moi', 'C’est toi qui ___ gagné !', 'You are the one who won!', 'as', ['a', 'ai'], 2, 'After *qui*, look at the person: *tu as*.'),
      q('2-4', 'articles-combien', 'Il me faut un kilo ___ tomates.', 'I need a kilo of tomatoes.', 'de', ['des', 'les'], 0, 'The quantity has been said: *de*, alone.'),
      q('3-5', 'pronoms-deux', 'Ton vélo ? Je te ___ rends demain.', 'Your bike? I will give it back to you tomorrow.', 'le', ['lui', 'en'], 1, '*Te*, then *le*: always in that order.'),
      q('4-1', 'y-en-lieu', 'La piscine ? J’___ viens !', 'The swimming pool? I have just come from there!', 'en', ['y', 'la'], 1, 'One comes *de la piscine*: *en*.'),
      q('5-6', 'relatifs-pont', 'La dame avec ___ je parlais est juge.', 'The lady I was talking with is a judge.', 'qui', ['que', 'dont'], 0, 'After *avec*, for a person: *qui*.'),
      q('6-4', 'temps-en', 'J’ai lu ce roman ___ une nuit.', 'I read that novel in one night.', 'en', ['dans', 'depuis'], 2, 'The time it took: *en*.'),
    ],
  },
  {
    fr: 'La lanterne', en: 'The top. The lamp turns, the sea is black, and there are ten questions left.',
    asides: ['The light goes over your page, and leaves again.', 'Far away, a boat says thank you.', 'The keeper wipes a window that was clean.', 'Solange is not looking. Solange is looking.', 'You can see the whole road from here.'],
    rounds: [
      q('7-5', 'lieux-verbes', 'J’apprends ___ nager à mon fils.', 'I am teaching my son to swim.', 'à', ['de', 'pour'], 1, '*Apprendre **à** faire quelque chose*.'),
      q('8-5', 'accord-se', 'Elle s’est ___ les cheveux.', 'She has washed her hair.', 'lavé', ['lavée', 'lavés'], 0, 'The object comes after: the participle does not move.'),
      q('9-5', 'negation-que', 'Il ne me reste ___ dix euros.', 'I have only ten euros left.', 'que', ['pas', 'plus'], 2, '*Ne… que*: only.'),
      q('10-5', 'subjonctif-mots', 'Appelle-moi avant que je ___.', 'Call me before I leave.', 'parte', ['pars', 'partirai'], 1, '*Avant que*: nothing has happened yet, subjunctive.'),
      q('11-4', 'adjectif-bel', 'C’est un très ___ appartement.', 'It is a very beautiful flat.', 'bel', ['beau', 'belle'], 2, 'Masculine, before a vowel: *bel*.'),
      q('12-5', 'rapporter-plus', 'Il court aussi vite ___ sa sœur.', 'He runs as fast as his sister.', 'que', ['comme', 'de'], 0, '*Aussi* calls *que*, never *comme*.'),
      q('9-6', 'negation-si', 'Tu n’as pas froid ? ___, un peu.', 'Aren’t you cold? Yes, a little.', 'Si', ['Oui', 'Non'], 1, 'The question says “no”: one answers *si*.'),
      q('10-4', 'subjonctif-penser', 'Je ne crois pas qu’elle ___ raison.', 'I do not think she is right.', 'ait', ['a', 'aura'], 2, '*Croire* with a “no”: the lights go out, subjunctive.'),
      q('11-6', 'adjectif-tout', 'Il a plu ___ la journée.', 'It rained all day long.', 'toute', ['tout', 'tous'], 0, '*La journée*, feminine: *toute la*.'),
      q('12-6', 'rapporter-monde', 'C’est la plus vieille maison ___ village.', 'It is the oldest house in the village.', 'du', ['dans le', 'au'], 1, 'After the most, the least: *de*. And *de + le* is *du*.'),
    ],
  },
];
const paper = (i: number) => sheet(`serie-${i + 1}`, id => [{ k: 'ex', ex: { kind: 'play', id: `${id}-serie-${i + 1}`, title: PAPERS[i].fr, how: PAPERS[i].en, game: 'serie', total: 10, data: { ...PAPERS[i], floor: i + 1 } } }]);
/** The chapter an article belongs to: `accord-retro` → `accord`. */
const chapterOf = (to: string) => CODE.find(c => c.rows.some(r => `${c.id}-${r[1]}` === to))!.id;
const code = (from: number) => sheet(`code-${from / 2 + 1}`, id => [{ k: 'view', id: 'code', arg: id, data: { first: from === 0, chapters: CODE.slice(from, from + 2).map(c => ({ ...c, rows: c.rows.map(([no, to, ...r]): CodeRow => [no, `${c.id}-${to}`, ...r]) })) } }]);

export const C13 = chapter('examen',
  plate('« Quarante questions. Il en faut trente-cinq. »', 'Half past nine, six hundred and twenty kilometres, and the end of the road. The lamp is lit. Somebody has left the door open.'),
  scene('phare', {
    art: 'phare', fr: 'Au pied du phare', en: 'The keeper has red hair, and a face they have already seen, in twelve cafés.',
    lines: [
      l('solange', 'Bonsoir. Nous venons pour l’examen.', 'Good evening. We are here for the exam.', 'calm'),
      l('gardien', 'À cette heure-ci, il n’y a que vous et les mouettes.', 'At this hour, there is nobody but you and the seagulls.', 'smile'),
      l('nils', 'Vous êtes le frère de Mado ?', 'Are you Mado’s brother?', 'oh'),
      l('gardien', 'Son cousin. Comme tout le monde ici.', 'Her cousin. Like everybody here.', 'calm'),
      l('ines', 'Et si on se trompe ?', 'And if we get it wrong?', 'worry'),
      l('gardien', 'On se trompe, on relit l’article, et on recommence.', 'You get it wrong, you read the article again, and you start again.', 'talk'),
      l('ines', 'C’est tout ? Il est trop cool, votre phare !', 'Is that all? Your lighthouse is so cool!', 'smile'),
    ],
  }),
  article('regles', 'The rules', 'Avant de monter',
    p('Forty questions, in four papers of ten: one for each floor of the lighthouse. Every article comes from the book, and no sentence does.'),
    signs(
      must('**Thirty-five** right answers out of forty, and the licence is yours. You may stop between two floors, and come back tomorrow.'),
      danger('One touch is an answer. Nobody tells you if it was right before the end of the floor.'),
      info('With the clock, thirty seconds for each question. Without it, all the time in the world: you choose at each floor.'),
      info('At the end of a floor, every question has its correction, and the number of its article. Touch it: the book opens there.'),
      ban('0', 'Nobody ends with nothing. A floor can be taken again as many times as you like.'),
    )),
  paper(0), paper(1), paper(2), paper(3),
  sheet('resultat', id => [{ k: 'view', id: 'bilan', arg: id, data: { papers: PAPERS.map((x, i) => ({ id: `${id}-serie-${i + 1}`, name: x.fr, of: x.rounds.map(r => chapterOf(r.to)) })) } }]),
  sheet('permis', id => [{ k: 'view', id: 'permis', arg: id, data: { papers: PAPERS.map((_, i) => `${id}-serie-${i + 1}`) } }]),
  scene('retour', {
    art: 'retour', fr: 'Qui conduit ?', en: 'Ten past eleven, on the harbour wall. The keeper has given the marks, one after the other, very slowly.',
    lines: [
      l('nils', 'Trente-six ! J’ai mon permis ! J’ai mon permis !', 'Thirty-six! I have my licence! I have my licence!', 'smile'),
      l('ines', 'Trente-cinq. Pile ce qu’il fallait.', 'Thirty-five. Exactly what I needed.', 'proud'),
      l('farid', 'Trente-neuf. Ma seule faute, c’était sur le pain.', 'Thirty-nine. My only mistake was about bread.', 'worry'),
      l('solange', 'Je suis fière de vous. Même de toi, Inès.', 'I am proud of you. Even of you, Inès.', 'smile'),
      l('ines', 'Et maintenant, on fait quoi ?', 'And now, what do we do?', 'talk'),
      l('solange', 'On dort. Et demain, on refait la route dans l’autre sens.', 'We sleep. And tomorrow, we do the road again, the other way.', 'calm'),
      l('farid', 'C’est moi qui conduis !', 'I am driving!', 'proud'),
    ],
  }),
  code(0), code(2), code(4), code(6), code(8), code(10),
);
