// B2 grammar, a workshop: present participle, verbal adjective and gérondif.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'fatiguant-ou-fatigant',
  memo: {
    title: b('Verb or adjective? The spelling tells', 'Verbe ou adjectif ? L’orthographe le dit'),
    body: b(
      '**Present participle**: a verb in -ant. It does not change, and it can have an object or a negation: des trajets **fatiguant** les voyageurs, **ne sachant pas**… You can say **qui** + verb instead.\n\n**Adjective**: it describes and agrees: des trajets **fatigants**. You can put another adjective in its place.\n\n**Gérondif**: **en** + participle, to say how or when: Il gagne **en souriant**. It does not change either.\n\nThe participle comes from nous: nous convainqu**ons** → convainqu**ant**. Only three are irregular: **ayant, étant, sachant**.\n\nMost adjectives are spelt like the participle (intéressant, amusant). Those in the table are not.',
      '**Participe présent** : un verbe en -ant. Il est invariable et peut avoir un complément ou une négation : des trajets **fatiguant** les voyageurs, **ne sachant pas**… On peut dire **qui** + verbe à la place.\n\n**Adjectif** : il décrit et s’accorde : des trajets **fatigants**. On peut mettre un autre adjectif à sa place.\n\n**Gérondif** : **en** + participe, pour dire comment ou quand : Il gagne **en souriant**. Il est invariable lui aussi.\n\nLe participe se forme sur nous : nous convainqu**ons** → convainqu**ant**. Trois sont irréguliers : **ayant, étant, sachant**.\n\nLa plupart des adjectifs s’écrivent comme le participe (intéressant, amusant). Pas ceux du tableau.',
    ),
    table: {
      head: [b('Change', 'Différence'), b('Participle (verb)', 'Participe (verbe)'), b('Adjective', 'Adjectif')],
      rows: [
        ['-guant / -gant', 'fatiguant, intriguant, naviguant', 'fatigant, intrigant, navigant'],
        ['-quant / -cant', 'convainquant, provoquant, communiquant', 'convaincant, provocant, communicant'],
        ['-ant / -ent', 'négligeant, différant, précédant, excellant, influant', 'négligent, différent, précédent, excellent, influent'],
      ],
    },
    examples: [
      { fr: 'Un travail **fatigant**.', note: b('You could say un travail difficile: adjective, without u.', 'On pourrait dire un travail difficile : adjectif, sans u.') },
      { fr: 'Un travail **fatiguant** les yeux.', note: b('= qui fatigue les yeux: a verb with its object, so the u stays.', '= qui fatigue les yeux : un verbe avec son complément, donc le u reste.') },
      { fr: 'Elles répondent **en souriant**.', note: b('Gérondif: no agreement, even with elles.', 'Gérondif : pas d’accord, même avec elles.') },
    ],
  },
  steps: [
    {
      kind: 'flash', seconds: 8, prompt: b('Verb or adjective? Decide for the word in bold.', 'Verbe ou adjectif ? Décidez pour le mot en gras.'), choices: [b('participle (a verb)', 'participe (un verbe)'), b('adjective', 'adjectif')],
      items: [
        { fr: 'une histoire **passionnante**', a: 1, why: b('It agrees with histoire: adjective.', 'Il s’accorde avec histoire : adjectif.') },
        { fr: 'des enfants **jouant** dans la cour', a: 0, why: b('= qui jouent dans la cour: verb, no s.', '= qui jouent dans la cour : verbe, sans s.') },
        { fr: 'des voisins **bruyants**', a: 1, why: b('It agrees with voisins, like calmes: adjective.', 'Il s’accorde avec voisins, comme calmes : adjectif.') },
        { fr: 'une femme **portant** un chapeau rouge', a: 0, why: b('It has an object, un chapeau: verb.', 'Il a un complément, un chapeau : verbe.') },
        { fr: 'Ne **sachant** pas quoi dire, il sourit.', a: 0, why: b('Ne… pas goes round a verb.', 'Ne… pas encadre un verbe.') },
        { fr: 'une chaleur **étouffante**', a: 1 },
        { fr: 'des résultats **surprenants**', a: 1, why: b('It agrees with résultats: adjective.', 'Il s’accorde avec résultats : adjectif.') },
        { fr: 'des touristes **cherchant** leur hôtel', a: 0, why: b('= qui cherchent leur hôtel: verb, no s.', '= qui cherchent leur hôtel : verbe, sans s.') },
        { fr: 'une nuit **reposante**', a: 1 },
        { fr: 'des lettres **arrivant** toujours trop tard', a: 0 },
      ],
      learn: b('Two clues. A complement follows (des gens **parlant arabe**): a verb, no agreement. **Très** fits (des gens **très amusants**): an adjective, it agrees.', 'Deux indices. Un complément suit (des gens **parlant arabe**) : verbe, pas d’accord. **Très** convient (des gens **très amusants**) : adjectif, on accorde.'),
    },
    {
      kind: 'match', frBoth: true, prompt: b('Joaquim drives a tram in Lille and has entered a public speaking contest. These words are in the guide for candidates. Match them with their meaning.', 'Joaquim conduit un tramway à Lille et s’est inscrit à un concours d’éloquence. Ces mots figurent dans le guide du candidat. Associez-les à leur sens.'),
      pairs: [
        ['un siège vacant', 'où personne n’est assis'],
        ['un argument convaincant', 'qui persuade le public'],
        ['un candidat négligent', 'qui ne fait pas attention'],
        ['un ton provocant', 'qui cherche la dispute'],
        ['un juré influent', 'dont l’avis compte beaucoup'],
        ['l’édition précédente', 'celle d’avant'],
      ],
      learn: b('**Vacant** and **vacances** come from the same Latin word, to be empty. **Un poste vacant** is a job that is free to take.', '**Vacant** et **vacances** viennent du même mot latin, être vide. **Un poste vacant** est un emploi à prendre.'),
    },
    {
      kind: 'table', prompt: b('Same family, two spellings. Fill in what is missing.', 'Une famille, deux orthographes. Complétez.'),
      cols: [b('Verb', 'Verbe'), b('Gérondif', 'Gérondif'), b('Adjective (masculine)', 'Adjectif (masculin)')],
      rows: [
        ['fatiguer', 'en fatiguant', { a: ['fatigant'] }],
        ['provoquer', 'en provoquant', { a: ['provocant'] }],
        ['convaincre', { a: ['en convainquant', 'convainquant'] }, 'convaincant'],
        ['communiquer', { a: ['en communiquant', 'communiquant'] }, 'communicant'],
        ['négliger', { a: ['en négligeant', 'négligeant'] }, 'négligent'],
        ['exceller', 'en excellant', { a: ['excellent'] }],
        ['influer', 'en influant', { a: ['influent'] }],
      ],
      why: b('The gérondif keeps the letters of the verb: **gu, qu, ge**. The adjective is simpler (**-gant, -cant**) or ends in **-ent**.', 'Le gérondif garde les lettres du verbe : **gu, qu, ge**. L’adjectif est plus simple (**-gant, -cant**) ou finit par **-ent**.'),
      learn: b('The noun often helps you spell the adjective: provo**c**ation → provo**c**ant, communi**c**ation → communi**c**ant, néglig**e**nce → néglig**e**nt.', 'Le nom aide souvent à écrire l’adjectif : provo**c**ation → provo**c**ant, communi**c**ation → communi**c**ant, néglig**e**nce → néglig**e**nt.'),
    },
    {
      kind: 'order', prompt: b('How did Joaquim rehearse? Build the sentence. One word is not needed.', 'Comment Joaquim a-t-il répété ? Construisez la phrase. Un mot est en trop.'),
      words: ['Tout', 'en', 'conduisant', 'son tramway,', 'Joaquim', 'récitait', 'son discours'], extra: ['conduire'],
      alt: [['Joaquim', 'récitait', 'son discours', 'Tout', 'en', 'conduisant', 'son tramway,'], ['Joaquim', 'récitait', 'Tout', 'en', 'conduisant', 'son tramway,', 'son discours'], ['Joaquim', 'Tout', 'en', 'conduisant', 'son tramway,', 'récitait', 'son discours']],
      tr: 'While driving his tram, Joaquim recited his speech.',
      explain: b('**En** + participle in -ant, never an infinitive: en **conduisant**. Tout stresses that both happen together.', '**En** + participe en -ant, jamais un infinitif : en **conduisant**. Tout insiste sur la simultanéité.'),
      learn: b('**Tout en** + -ant can also show a contrast: **Tout en sachant** la vérité, il n’a rien dit. He knew it, and yet he kept quiet.', '**Tout en** + -ant peut aussi marquer une opposition : **Tout en sachant** la vérité, il n’a rien dit. Il la connaissait, et pourtant il s’est tu.'),
    },
    {
      kind: 'talk', who: 'Vanessa, sa coach', prompt: b('The day before the contest, Vanessa wants news. Answer for Joaquim.', 'La veille du concours, Vanessa prend des nouvelles. Répondez à la place de Joaquim.'),
      scene: b('They are writing messages. To the ear, some replies are identical: look at the spelling.', 'Ils s’écrivent des messages. À l’oreille, certaines réponses sont identiques : regardez l’orthographe.'),
      turns: [
        { them: 'Alors, cette journée de répétition ?' },
        { say: ['Une journée fatigante, mais très utile.', 'Une journée fatiguante, mais très utile.', 'Une journée fatiguant, mais très utile.'], why: b('It describes la journée: adjective, without u and in the feminine, **fatigante**.', 'Il décrit la journée : adjectif, sans u et au féminin, **fatigante**.') },
        { them: 'Et ton trac, comment fais-tu ?' },
        { say: ['Je le calme en respirant lentement.', 'Je le calme en respirer lentement.', 'Je le calme en respirante lentement.'], why: b('How? **En** + participle, which never changes: **en respirant**.', 'Comment ? **En** + participe, toujours invariable : **en respirant**.') },
        { them: 'Tu as rencontré les jurés ?' },
        { say: ['Oui, des gens exigeants, mais souriants.', 'Oui, des gens exigeant, mais souriant.', 'Oui, des gens exigeants, mais souriant.'], why: b('Two adjectives for des gens: both take an s.', 'Deux adjectifs pour des gens : les deux prennent un s.') },
        { them: 'Tu as gardé ta conclusion ?' },
        { say: ['Non : ne la trouvant pas convaincante, je l’ai réécrite.', 'Non : ne la trouvant pas convainquante, je l’ai réécrite.', 'Non : ne la trouvante pas convaincante, je l’ai réécrite.'], why: b('**Trouvant** is a verb: no agreement. **Convaincante** is the adjective, with c.', '**Trouvant** est un verbe : pas d’accord. **Convaincante** est l’adjectif, avec un c.') },
      ],
      learn: b('**Ne** and **pas** go round the participle, and pronouns stand before it: **ne la trouvant pas** claire, **ne le connaissant pas**.', '**Ne** et **pas** encadrent le participe, et les pronoms se placent devant lui : **ne la trouvant pas** claire, **ne le connaissant pas**.'),
    },
    {
      kind: 'odd', prompt: b('Three of these words can be adjectives. Which one is only a verb?', 'Trois de ces mots peuvent être des adjectifs. Lequel est seulement un verbe ?'),
      rounds: [
        { words: ['négligeant', 'influent', 'différent', 'excellent'], why: b('**Négligeant** les règles: a verb. The adjective is **négligent**.', '**Négligeant** les règles : un verbe. L’adjectif est **négligent**.') },
        { words: ['provoquant', 'convaincant', 'fatigant', 'vacant'], why: b('**Provoquant** un accident: a verb. The adjective is **provocant**.', '**Provoquant** un accident : un verbe. L’adjectif est **provocant**.') },
        { words: ['intriguant', 'amusant', 'gênant', 'passionnant'], why: b('**Intriguant** tout le monde: a verb. The adjective is **intrigant**. The other three have one spelling for both.', '**Intriguant** tout le monde : un verbe. L’adjectif est **intrigant**. Les trois autres ont une seule orthographe.') },
        { words: ['précédant', 'évident', 'urgent', 'prudent'], why: b('**Précédant** la réunion: a verb. The adjective is **précédent**.', '**Précédant** la réunion : un verbe. L’adjectif est **précédent**.') },
      ],
      learn: b('A present participle always ends in **-ant**. In a pair such as **précédant, précédent**, the form in **-ent** is the adjective, or the noun: un **précédent**.', 'Un participe présent finit toujours par **-ant**. Dans une paire comme **précédant, précédent**, la forme en **-ent** est l’adjectif, ou le nom : un **précédent**.'),
    },
    {
      kind: 'cloze', look: 'page', prompt: b('The night of the contest: the notes of the jury. Choose the right spelling.', 'Le soir du concours : les notes du jury. Choisissez la bonne orthographe.'),
      text: '**Notes du jury, finale de Lille**\n\nCandidat 1. Une belle voix, mais un débit ___ : la salle était épuisée.\n\nCandidate 2. Des arguments ___. Rien à redire.\n\nCandidate 3. En ___ de regarder sa montre, elle a perdu dix points.\n\nCandidat 4. Une première phrase ___ un énorme éclat de rire.\n\nCandidate 5. Deux avis très ___ au sein du jury : nous en avons parlé une heure.\n\nCandidat 6, Joaquim. Les candidats le ___ avaient parlé trop vite. Lui a commencé par dix secondes de silence. Bravo.',
      gaps: [
        { a: 'fatigant', o: ['fatigant', 'fatiguant', 'fatigante'], why: b('It describes un débit, like lent or rapide: adjective, **fatigant**.', 'Il décrit un débit, comme lent ou rapide : adjectif, **fatigant**.') },
        { a: 'convaincants', o: ['convaincants', 'convainquants', 'convaincant'], why: b('Adjective, with c and an s for des arguments: **convaincants**.', 'Adjectif, avec un c et un s pour des arguments : **convaincants**.') },
        { a: 'négligeant', o: ['négligeant', 'négligent', 'négligente'], why: b('After **en**, it is a verb: en **négligeant** de regarder.', 'Après **en**, c’est un verbe : en **négligeant** de regarder.') },
        { a: 'provoquant', o: ['provoquant', 'provocante', 'provoquante'], why: b('= qui provoque un éclat de rire: a verb with its object, **provoquant**.', '= qui provoque un éclat de rire : un verbe avec son complément, **provoquant**.') },
        { a: 'différents', o: ['différents', 'différant', 'différends'], why: b('**Très** goes with an adjective, and it agrees with deux avis: **différents**. Un différend, with a d, is a noun.', '**Très** accompagne un adjectif, accordé ici avec deux avis : **différents**. Un différend, avec un d, est un nom.') },
        { a: 'précédant', o: ['précédant', 'précédent', 'précédents'], why: b('= qui le précédaient: a verb with its object, le. **Précédant**.', '= qui le précédaient : un verbe avec son complément, le. **Précédant**.') },
      ],
      learn: b('**Un différend**, with a d, is a disagreement: régler **un différend** entre voisins. **Différent** means not the same.', '**Un différend**, avec un d, est un désaccord : régler **un différend** entre voisins. **Différent** veut dire qui n’est pas pareil.'),
    },
    {
      kind: 'rewrite', prompt: b('Say it with a word in -ant, starting as shown.', 'Dites-le avec un mot en -ant et le début proposé.'),
      rounds: [
        { from: 'Il a ému la salle. Il a raconté la vie d’une passagère. (gérondif)', start: 'Il a ému la salle en', answers: ['racontant la vie d’une passagère'], why: b('How did he move them? **En racontant**.', 'Comment a-t-il ému la salle ? **En racontant**.') },
        { from: 'Le concours cherche des jurés **qui parlent** deux langues.', start: 'Le concours cherche des jurés', answers: ['parlant deux langues'], why: b('Qui parlent = **parlant**, without agreement: it has an object.', 'Qui parlent = **parlant**, sans accord : il a un complément.') },
        { from: 'Tenir debout deux heures, c’est un exercice **qui fatigue**.', start: 'Tenir debout deux heures, c’est un exercice', answers: ['fatigant', 'très fatigant'], why: b('No object: it describes the exercise, adjective **fatigant**.', 'Pas de complément : il décrit l’exercice, adjectif **fatigant**.') },
        { from: '**Comme il ne connaissait pas** le sujet, il a improvisé.', start: 'Ne', answers: ['connaissant pas le sujet, il a improvisé'], why: b('A participle can give the cause: **ne connaissant pas**.', 'Un participe peut exprimer la cause : **ne connaissant pas**.') },
      ],
      learn: b('A strong start for a formal letter: **N’ayant pas reçu de réponse**, je me permets de vous écrire à nouveau.', 'Un début efficace pour une lettre officielle : **N’ayant pas reçu de réponse**, je me permets de vous écrire à nouveau.'),
    },
    {
      kind: 'hunt', look: 'email', prompt: b('That night, Joaquim writes to Vanessa, still trembling. Correct his seven mistakes.', 'La nuit même, Joaquim écrit à Vanessa d’une main tremblante. Corrigez ses sept erreurs.'),
      text: 'Objet : deuxième !\n\nChère Vanessa,\n\nLes semaines [[précédantes]] ont été [[fatiguantes]], mais quelle soirée ! Dans les coulisses, un avocat très [[influant]] m’a serré la main [[en souri]].\n\n[[Ne savant pas]] quoi faire de mes bras, je les ai croisés, comme dans mon tramway. Puis j’ai raconté l’histoire de la dame au parapluie, et j’ai vu des spectateurs [[pleurants]] de rire.\n\nJ’ai fini deuxième, derrière une lycéenne de dix-sept ans, vraiment [[excellante]]. Elle prend ma ligne tous les matins !\n\nJoaquim',
      errors: [
        { o: ['précédentes', 'précédents', 'précédant'], why: b('Les semaines d’avant: adjective, with **-ent** and the feminine plural.', 'Les semaines d’avant : adjectif, en **-ent**, au féminin pluriel.') },
        { o: ['fatigantes', 'fatigants', 'fatiguant'], why: b('Adjective: no u, and it agrees with les semaines.', 'Adjectif : sans u, accordé avec les semaines.') },
        { o: ['influent', 'influante', 'influence'], why: b('It describes the lawyer: adjective in **-ent**.', 'Il décrit l’avocat : adjectif en **-ent**.') },
        { o: ['en souriant', 'en sourire', 'en sourient'], why: b('**En** + present participle: nous souri**ons** → en souri**ant**.', '**En** + participe présent : nous souri**ons** → en souri**ant**.') },
        { o: ['Ne sachant pas', 'N’ayant pas', 'Pas sachant'], why: b('**Sachant** is irregular. Savant is a noun or an adjective: un savant.', '**Sachant** est irrégulier. Savant est un nom ou un adjectif : un savant.') },
        { o: ['pleurant', 'pleurent', 'pleurante'], why: b('= qui pleuraient de rire: a verb, no s.', '= qui pleuraient de rire : un verbe, sans s.') },
        { o: ['excellente', 'excellent', 'excellant'], why: b('It describes une lycéenne: adjective in **-ent**, in the feminine.', 'Il décrit une lycéenne : adjectif en **-ent**, au féminin.') },
      ],
      learn: b('After **en**, nothing agrees: elle est partie **en riant**, elles sont parties **en riant**. You never write en riante or en riants.', 'Après **en**, rien ne s’accorde : elle est partie **en riant**, elles sont parties **en riant**. On n’écrit jamais en riante ni en riants.'),
    },
  ],
  exam: {
    model: 'tef', seconds: 270,
    questions: [
      { task: 'gap', level: 'B2', fr: 'Conduire de nuit sous la pluie, c’est très ___.', options: ['fatigant', 'fatiguant', 'fatigué', 'fatigante'], point: b('Adjective or participle', 'Adjectif ou participe'), why: b('**Très** goes with an adjective, and after c’est it is masculine: **fatigant**, without u.', '**Très** accompagne un adjectif, et après c’est il est au masculin : **fatigant**, sans u.') },
      { task: 'gap', level: 'B2', fr: 'Le témoin a donné des explications peu ___.', options: ['convaincantes', 'convainquantes', 'convaincant', 'convaincues'], point: b('Adjective or participle', 'Adjectif ou participe'), why: b('Adjective, with c, agreeing with des explications: **convaincantes**.', 'Adjectif, avec un c, accordé avec des explications : **convaincantes**.') },
      { task: 'gap', level: 'B2', fr: '___ les conseils de son médecin, il a repris le sport dès le lendemain.', options: ['Négligeant', 'Négligent', 'Négligé', 'Négligeante'], point: b('Adjective or participle', 'Adjectif ou participe'), why: b('It has an object, les conseils: a verb, **négligeant**.', 'Il a un complément, les conseils : un verbe, **négligeant**.') },
      { task: 'same', level: 'B2', fr: '**Comme elle ne savait pas** nager, elle est restée sur le sable.', options: ['Ne sachant pas', 'Tout en sachant', 'À force de savoir', 'Sachant très bien'], point: b('Participle for the cause', 'Le participe pour la cause'), why: b('The present participle can give the cause: **ne sachant pas** = comme elle ne savait pas.', 'Le participe présent peut exprimer la cause : **ne sachant pas** = comme elle ne savait pas.') },
      { task: 'error', level: 'B2', fr: '[[Les personnes]] [[souhaitantes participer]] [[doivent s’inscrire]] [[avant le 10 mai]].', answer: 1, fix: 'souhaitant participer', point: b('The participle never agrees', 'Le participe est invariable'), why: b('= qui souhaitent participer: a verb, so no agreement, **souhaitant**.', '= qui souhaitent participer : un verbe, donc pas d’accord, **souhaitant**.') },
      { task: 'situation', level: 'B2', fr: 'Vous étiez absent à une réunion. Vous écrivez à un collègue :', options: ['N’ayant pas pu venir, j’aimerais lire le compte rendu.', 'Pas ayant pu venir, j’aimerais lire le compte rendu.', 'Ayant ne pas pu venir, j’aimerais lire le compte rendu.', 'N’étant pas pu venir, j’aimerais lire le compte rendu.'], point: b('Ayant, étant, sachant', 'Ayant, étant, sachant'), why: b('Pouvoir takes avoir → **ayant**, with ne and pas round it: **n’ayant pas** pu.', 'Pouvoir se conjugue avec avoir → **ayant**, encadré par ne et pas : **n’ayant pas** pu.') },
    ],
  },
};

export default drill;
