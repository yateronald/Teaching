// A2 grammar, a workshop: direct and indirect object pronouns (le, la, l’, les, lui, leur).
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'qui-aide-qui',
  memo: {
    title: b('Le, la, les or lui, leur?', 'Le, la, les ou lui, leur ?'),
    body: b(
      'Everything depends on the verb. Say it with « quelqu’un ».\n\n**Aider quelqu’un**: no à. Use **le, la, l’, les**. Je **l’**aide.\n\n**Téléphoner à quelqu’un**: with à. Use **lui, leur**. Je **lui** téléphone.\n\n**Lui** is for a man or a woman, **leur** for several people. Le and la become **l’** before a vowel.\n\nThe pronoun stands before the verb. With two verbs, it stands before the infinitive: je vais **lui** téléphoner.\n\nA few verbs, like **penser à**, keep à with a person: je pense **à lui**, je pense **à elle**.',
      'Tout dépend du verbe. Dites-le avec « quelqu’un ».\n\n**Aider quelqu’un** : pas de à. On choisit **le, la, l’, les**. Je **l’**aide.\n\n**Téléphoner à quelqu’un** : avec à. On choisit **lui, leur**. Je **lui** téléphone.\n\n**Lui** remplace un homme ou une femme, **leur** plusieurs personnes. Le et la deviennent **l’** devant une voyelle.\n\nLe pronom se place devant le verbe. Avec deux verbes, il se place devant l’infinitif : je vais **lui** téléphoner.\n\nQuelques verbes, comme **penser à**, gardent à avec une personne : je pense **à lui**, je pense **à elle**.',
    ),
    table: {
      head: ['', b('verb + quelqu’un', 'verbe + quelqu’un'), b('verb + à quelqu’un', 'verbe + à quelqu’un')],
      rows: [
        [b('Verbs', 'Verbes'), 'aider, appeler, attendre, chercher, écouter, regarder, inviter, remercier, voir', 'téléphoner, parler, dire, répondre, écrire, demander, donner, offrir, sourire, mentir, obéir, ressembler, plaire'],
        [b('One person', 'Une personne'), 'le, la, l’', 'lui'],
        [b('Several people', 'Plusieurs personnes'), 'les', 'leur'],
      ],
    },
    examples: [
      { fr: 'Ma voisine ? Je **la** connais bien.', note: b('Connaître quelqu’un: la.', 'Connaître quelqu’un : la.') },
      { fr: 'Ma voisine ? Je **lui** parle souvent.', note: b('Parler **à** quelqu’un: lui.', 'Parler **à** quelqu’un : lui.') },
      { fr: 'Mes voisins ? Je vais **leur** écrire.', note: b('Écrire **à** quelqu’un, before the infinitive: leur.', 'Écrire **à** quelqu’un, devant l’infinitif : leur.') },
    ],
  },
  steps: [
    {
      kind: 'categorize', prompt: b('Say each verb with « quelqu’un ». Do you need à?', 'Dites chaque verbe avec « quelqu’un ». Faut-il à ?'),
      buckets: ['quelqu’un', 'à quelqu’un'],
      items: [
        { text: 'aider…', bucket: 0 }, { text: 'attendre…', bucket: 0 }, { text: 'écouter…', bucket: 0 }, { text: 'regarder…', bucket: 0 }, { text: 'inviter…', bucket: 0 },
        { text: 'téléphoner…', bucket: 1 }, { text: 'répondre…', bucket: 1 }, { text: 'parler…', bucket: 1 }, { text: 'ressembler…', bucket: 1 }, { text: 'dire bonjour…', bucket: 1 },
      ],
      explain: b('Without à: le, la, l’, les. With à: lui, leur.', 'Sans à : le, la, l’, les. Avec à : lui, leur.'),
      learn: b('Wait **for**, listen **to**, look **at**, look **for**: nothing after the verb in French. **J’attends** le bus, **j’écoute** la radio.', '**Attendre, écouter, regarder, chercher** se construisent sans petit mot : **j’attends** le bus, **j’écoute** la radio.'),
    },
    {
      kind: 'cloze', look: 'notice', prompt: b('In a building in Brussels, the neighbours help one another. Complete the notice in the hall.', 'Dans un immeuble de Bruxelles, les voisins s’entraident. Complétez l’affiche de l’entrée.'),
      text: 'Qui aide qui ?\n\nColette, 78 ans, a un nouvel ordinateur. Driss ___aide le samedi.\n\nM. et Mme Dubois partent en vacances. Tiago ___ a promis de garder leur chat.\n\nChidi apprend le français. Colette ___ donne rendez-vous le mardi, au café.\n\nLes jumeaux du premier étage ont des devoirs de maths. Thuy ___ attend le mercredi à 16 heures.\n\nThuy n’a pas de voiture. Driss ___emmène au supermarché le vendredi.\n\nDriss ne sait pas cuisiner. Tiago ___ apprend une recette par semaine.',
      gaps: [
        { a: 'l’', o: ['l’', 'lui', 'la'], why: b('Aider quelqu’un, without à. La becomes **l’** before aide.', 'Aider quelqu’un, sans à. La devient **l’** devant aide.') },
        { a: 'leur', o: ['leur', 'les', 'lui'], why: b('Promettre **à** quelqu’un, and there are two people: **leur**.', 'Promettre **à** quelqu’un, et ils sont deux : **leur**.') },
        { a: 'lui', o: ['lui', 'le', 'les'], why: b('Donner rendez-vous **à** quelqu’un, one person: **lui**.', 'Donner rendez-vous **à** quelqu’un, une personne : **lui**.') },
        { a: 'les', o: ['les', 'leur', 'l’'], why: b('Attendre quelqu’un, without à. Les jumeaux are two: **les**.', 'Attendre quelqu’un, sans à. Les jumeaux sont deux : **les**.') },
        { a: 'l’', o: ['l’', 'lui', 'la'], why: b('Emmener quelqu’un, without à, and a vowel follows: **l’**.', 'Emmener quelqu’un, sans à, et devant une voyelle : **l’**.') },
        { a: 'lui', o: ['lui', 'l’', 'le'], why: b('Apprendre quelque chose **à** quelqu’un: **lui**.', 'Apprendre quelque chose **à** quelqu’un : **lui**.') },
      ],
      learn: b('**Lui** has no gender here. Driss ? Je **lui** parle. Colette ? Je **lui** parle aussi.', '**Lui** ne change pas au féminin. Driss ? Je **lui** parle. Colette ? Je **lui** parle aussi.'),
    },
    {
      kind: 'place', prompt: b('Replace the words in bold: put the pronoun in its place.', 'Remplacez les mots en gras : mettez le pronom à sa place.'),
      rounds: [
        { from: 'Driss appelle **Colette** le samedi.', words: ['Driss', 'appelle', 'le samedi'], tiles: [{ w: 'l’', at: 1 }], full: 'Driss l’appelle le samedi.', why: b('The pronoun stands just before the verb.', 'Le pronom se place juste devant le verbe.') },
        { from: 'Nous ne connaissons pas **les nouveaux voisins**.', words: ['Nous', 'ne', 'connaissons', 'pas'], tiles: [{ w: 'les', at: 2 }], full: 'Nous ne les connaissons pas.', why: b('In the negative: after **ne**, before the verb.', 'À la forme négative : après **ne**, devant le verbe.') },
        { from: 'Je vais téléphoner **à Thuy** ce soir.', words: ['Je', 'vais', 'téléphoner', 'ce soir'], tiles: [{ w: 'lui', at: 2 }], full: 'Je vais lui téléphoner ce soir.', why: b('Two verbs: before the infinitive.', 'Deux verbes : devant l’infinitif.') },
        { from: 'Tu as répondu **à tes cousins** ?', words: ['Tu', 'as', 'répondu'], tiles: [{ w: 'leur', at: 1 }], full: 'Tu leur as répondu ?', why: b('In the passé composé: before avoir.', 'Au passé composé : devant avoir.') },
        { from: 'Je ne peux pas aider **Tiago** demain.', words: ['Je', 'ne', 'peux', 'pas', 'aider', 'demain'], tiles: [{ w: 'l’', at: 4 }], full: 'Je ne peux pas l’aider demain.', why: b('Two verbs: before the infinitive, **aider**. The negative stays around peux.', 'Deux verbes : devant l’infinitif, **aider**. La négation reste autour de peux.') },
      ],
      learn: b('Where does the pronoun go? Before the verb it belongs to: je **lui** parle, je **lui** ai parlé, je vais **lui** parler.', 'Où va le pronom ? Devant le verbe qu’il complète : je **lui** parle, je **lui** ai parlé, je vais **lui** parler.'),
    },
    {
      kind: 'odd', prompt: b('Say these verbs with « quelqu’un ». Three are built the same way: which one is different?', 'Dites ces verbes avec « quelqu’un ». Trois se construisent de la même façon : lequel est différent ?'),
      rounds: [
        { words: ['sourire', 'saluer', 'remercier', 'comprendre'], why: b('Sourire **à** quelqu’un. The other three take no à.', 'Sourire **à** quelqu’un. Les trois autres se construisent sans à.') },
        { words: ['chercher', 'offrir', 'écrire', 'mentir'], why: b('Chercher quelqu’un, without à. The other three take **à**.', 'Chercher quelqu’un, sans à. Les trois autres se construisent avec **à**.') },
        { words: ['obéir', 'rencontrer', 'embrasser', 'féliciter'], why: b('Obéir **à** quelqu’un. The other three take no à.', 'Obéir **à** quelqu’un. Les trois autres se construisent sans à.') },
      ],
      learn: b('Learn the verb with its little word: **sourire à**, **obéir à**, **mentir à**. The right pronoun then comes by itself.', 'Apprenez le verbe avec son petit mot : **sourire à**, **obéir à**, **mentir à**. Le bon pronom vient alors tout seul.'),
    },
    {
      kind: 'talk', who: 'Colette', prompt: b('You live in the building. Colette stops you near the letter boxes. Answer her.', 'Vous habitez l’immeuble. Colette vous arrête près des boîtes aux lettres. Répondez.'),
      scene: b('Colette knows everybody, and she wants news of everybody.', 'Colette connaît tout le monde, et elle veut des nouvelles de tout le monde.'),
      turns: [
        { them: 'Bonjour ! Vous avez vu Chidi ce matin ?' },
        { say: ['Non, mais je vais lui téléphoner.', 'Non, mais je vais le téléphoner.', 'Non, mais je vais téléphoner lui.'], why: b('Téléphoner **à** quelqu’un: **lui**, before the infinitive.', 'Téléphoner **à** quelqu’un : **lui**, devant l’infinitif.') },
        { them: 'Merci. Et les Dubois, ils rentrent quand ?' },
        { say: ['Je ne sais pas, je vais leur demander.', 'Je ne sais pas, je vais les demander.', 'Je ne sais pas, je vais demander leur.'], why: b('Demander **à** quelqu’un, several people: **leur**.', 'Demander **à** quelqu’un, plusieurs personnes : **leur**.') },
        { them: 'Leur chat est chez Tiago ?' },
        { say: ['Oui, il le garde avec plaisir.', 'Oui, il lui garde avec plaisir.', 'Oui, il garde le avec plaisir.'], why: b('Garder un chat, without à: **le**, before the verb.', 'Garder un chat, sans à : **le**, devant le verbe.') },
        { them: 'Mon ordinateur fait un drôle de bruit. Driss est là ?' },
        { say: ['Oui, je l’ai vu dans l’escalier.', 'Oui, je lui ai vu dans l’escalier.', 'Oui, j’ai le vu dans l’escalier.'], why: b('Voir quelqu’un, without à: **l’**, before avoir.', 'Voir quelqu’un, sans à : **l’**, devant avoir.') },
        { them: 'Il est si gentil ! Je lui prépare un gâteau au chocolat.' },
        { say: ['Bonne idée, ça va lui plaire.', 'Bonne idée, ça va le plaire.', 'Bonne idée, ça va plaire lui.'], why: b('Plaire **à** quelqu’un: **lui**, before the infinitive.', 'Plaire **à** quelqu’un : **lui**, devant l’infinitif.') },
      ],
      learn: b('**Ça va lui plaire**: he or she will like it. In French, the thing is the subject, and the person takes **à**.', '**Ça va lui plaire** : il ou elle va aimer. Avec plaire, la chose est le sujet, et la personne vient après **à**.'),
    },
    {
      kind: 'flash', seconds: 8, prompt: b('Several people: les or leur?', 'Plusieurs personnes : les ou leur ?'), choices: ['les', 'leur'],
      items: [
        { fr: 'Mes voisins ? Je ___ connais bien.', a: 0 },
        { fr: 'Mes parents ? Je ___ téléphone le dimanche.', a: 1 },
        { fr: 'Tes amis ? Tu ___ ressembles beaucoup.', a: 1, why: b('Ressembler **à** quelqu’un.', 'Ressembler **à** quelqu’un.') },
        { fr: 'Les musiciens ? Je ___ écoute avec plaisir.', a: 0, why: b('Écouter quelqu’un, without à.', 'Écouter quelqu’un, sans à.') },
        { fr: 'Mes collègues ? Je ___ invite samedi.', a: 0, why: b('Inviter quelqu’un, without à.', 'Inviter quelqu’un, sans à.') },
        { fr: 'Ces touristes ? On ___ explique le chemin.', a: 1, why: b('Expliquer quelque chose **à** quelqu’un.', 'Expliquer quelque chose **à** quelqu’un.') },
        { fr: 'Les clients ? Je ___ réponds tout de suite.', a: 1 },
        { fr: 'Les enfants ? Nous ___ attendons devant l’école.', a: 0 },
        { fr: 'Vos sœurs ? Vous ___ écrivez souvent ?', a: 1, why: b('Écrire **à** quelqu’un.', 'Écrire **à** quelqu’un.') },
        { fr: 'Mes grands-parents ? Je ___ regarde danser.', a: 0, why: b('Regarder quelqu’un, without à.', 'Regarder quelqu’un, sans à.') },
        { fr: 'Les Dubois ? Leur chat ___ manque déjà.', a: 1, why: b('Manquer **à** quelqu’un: the Dubois miss their cat.', 'Manquer **à** quelqu’un : les Dubois pensent à leur chat et ils sont tristes.') },
      ],
      learn: b('**Tu me manques** means I miss you. In French, the person who is far away is the subject.', '**Tu me manques** : tu es loin et je suis triste. La personne absente est le sujet du verbe.'),
    },
    {
      kind: 'rewrite', prompt: b('Write the sentence again with a pronoun in place of the words in bold.', 'Réécrivez la phrase avec un pronom à la place des mots en gras.'),
      rounds: [
        { from: 'Je prête mon vélo **à mes voisines**.', answers: ['Je leur prête mon vélo.'], why: b('Prêter quelque chose **à** quelqu’un, several people: **leur**.', 'Prêter quelque chose **à** quelqu’un, plusieurs personnes : **leur**.') },
        { from: 'Nous attendons **Thuy** devant le cinéma.', answers: ['Nous l’attendons devant le cinéma.', 'On l’attend devant le cinéma.'], why: b('Attendre quelqu’un, without à. Before a vowel: **l’**.', 'Attendre quelqu’un, sans à. Devant une voyelle : **l’**.') },
        { from: 'Driss va remercier **ses voisins**.', answers: ['Driss va les remercier.', 'Il va les remercier.'], why: b('Remercier quelqu’un, without à: **les**, before the infinitive.', 'Remercier quelqu’un, sans à : **les**, devant l’infinitif.') },
        { from: 'Elle n’a pas répondu **à son frère**.', answers: ['Elle ne lui a pas répondu.'], why: b('Répondre **à** quelqu’un: **lui**, after ne and before avoir.', 'Répondre **à** quelqu’un : **lui**, après ne et devant avoir.') },
      ],
      learn: b('Before a verb, **leur** has no s: je **leur** parle. Before a plural noun, it has one: **leurs** enfants.', 'Devant un verbe, **leur** ne prend pas de s : je **leur** parle. Devant un nom pluriel, il en prend un : **leurs** enfants.'),
    },
    {
      kind: 'cloze', look: 'letter', prompt: b('One morning, there is a letter in the hall. Colette has a secret. Complete it.', 'Un matin, il y a une lettre dans l’entrée. Colette a un secret. Complétez-la.'),
      text: 'Bruxelles, le 3 mai\n\nChers voisins,\n\nMon nouvel ordinateur ? Je ___ connais par cœur : j’ai travaillé quarante ans dans l’informatique !\n\nMais ma vie était trop calme, et je voulais ___ changer. Alors, un jour, j’ai rencontré Driss dans l’escalier et je ___ ai demandé de l’aide.\n\nAujourd’hui, j’ai des amis. Thuy et Chidi ? Je ___ vois toutes les semaines. Les jumeaux ? Je ___ raconte des histoires, et ils rient.\n\nVotre affiche est une merveille : je veux ___ garder. Et si votre ordinateur tombe en panne, montez au deuxième !\n\nColette',
      gaps: [
        { a: 'le', o: ['le', 'lui', 'les'], why: b('Connaître quelque chose, without à. L’ordinateur is masculine: **le**.', 'Connaître quelque chose, sans à. L’ordinateur est masculin : **le**.') },
        { a: 'la', o: ['la', 'le', 'lui'], why: b('Changer sa vie, without à. Ma vie is feminine: **la**.', 'Changer sa vie, sans à. Ma vie est féminin : **la**.') },
        { a: 'lui', o: ['lui', 'l’', 'leur'], why: b('Demander de l’aide **à** Driss: **lui**.', 'Demander de l’aide **à** Driss : **lui**.') },
        { a: 'les', o: ['les', 'leur', 'lui'], why: b('Voir quelqu’un, without à. Two people: **les**.', 'Voir quelqu’un, sans à. Deux personnes : **les**.') },
        { a: 'leur', o: ['leur', 'les', 'lui'], why: b('Raconter des histoires **à** quelqu’un. Two children: **leur**.', 'Raconter des histoires **à** quelqu’un. Deux enfants : **leur**.') },
        { a: 'la', o: ['la', 'lui', 'le'], why: b('Garder quelque chose, without à. L’affiche is feminine: **la**.', 'Garder quelque chose, sans à. L’affiche est féminin : **la**.') },
      ],
      learn: b('With **me, te, nous, vous**, there is nothing to choose: elle **me** voit, elle **me** parle. Only the third person has two series.', 'Avec **me, te, nous, vous**, rien à choisir : elle **me** voit, elle **me** parle. Seule la troisième personne a deux séries.'),
    },
  ],
  exam: {
    model: 'tcf', seconds: 250,
    questions: [
      { task: 'gap', level: 'A2', fr: 'Mon frère habite loin, mais je ___ parle chaque semaine en vidéo.', options: ['lui', 'le', 'l’', 'leur'], point: b('Verbs with à: lui, leur', 'Les verbes avec à : lui, leur'), why: b('Parler **à** quelqu’un, one person: **lui**.', 'Parler **à** quelqu’un, une personne : **lui**.') },
      { task: 'gap', level: 'A2', fr: 'Où sont les enfants ? Je ne ___ vois pas.', options: ['les', 'leur', 'lui', 'l’'], point: b('Verbs without à: le, la, les', 'Les verbes sans à : le, la, les'), why: b('Voir quelqu’un, without à. Several children: **les**.', 'Voir quelqu’un, sans à. Plusieurs enfants : **les**.') },
      { task: 'same', level: 'A2', fr: '**J’écris à ma mère** pour son anniversaire.', options: ['Je lui écris', 'Je l’écris', 'Je leur écris', 'Je la écris'], point: b('Verbs with à: lui, leur', 'Les verbes avec à : lui, leur'), why: b('Écrire **à** quelqu’un: **lui**, for a woman too.', 'Écrire **à** quelqu’un : **lui**, aussi pour une femme.') },
      { task: 'situation', level: 'A2', fr: 'Au travail, la directrice demande : « Qui peut aider Tania ? » Vous êtes libre. Vous répondez :', options: ['Moi, je peux l’aider.', 'Moi, je peux lui aider.', 'Moi, je peux la aider.', 'Moi, je peux aider elle.'], point: b('Verbs without à: le, la, les', 'Les verbes sans à : le, la, les'), why: b('Aider quelqu’un, without à. La becomes **l’** before a vowel.', 'Aider quelqu’un, sans à. La devient **l’** devant une voyelle.') },
      { task: 'error', level: 'A2', fr: '[[Mes grands-parents]] adorent les cartes postales : [[je les envoie]] [[une jolie carte]] [[à chaque voyage]].', answer: 1, fix: 'je leur envoie', point: b('Verbs with à: lui, leur', 'Les verbes avec à : lui, leur'), why: b('Envoyer une carte **à** quelqu’un: je **leur** envoie une carte.', 'Envoyer une carte **à** quelqu’un : je **leur** envoie une carte.') },
    ],
  },
};

export default drill;
