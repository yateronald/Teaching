// A1 vocabulary, a workshop: the time, the days, the dates, an appointment.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'rendez-vous-a-midi-et-quart',
  memo: {
    title: b('What time? What day?', 'À quelle heure ? Quel jour ?'),
    body: b(
      '**The time.** Between friends, count up to twelve: **et quart** (15), **et demie** (30), **moins le quart** (15 minutes before). 12:00 is **midi**, 0:00 is **minuit**. On a ticket or a screen, count up to 24: quinze heures trente.\n\n**The days.** **Lundi** is this Monday. **Le lundi** is every Monday.\n\n**The dates.** Le + number: **le deux mai**. Only the 1st is different: **le premier mai**. For a month alone: **en mai**.\n\n**Early or late?** **En avance** (before the time), **à l’heure** (on time), **en retard** (after the time).\n\n**L’heure** is on the clock, **le temps** is what you have or need, **une fois** is what you count: une fois, deux fois.',
      '**L’heure.** Entre amis, on compte jusqu’à douze : **et quart** (15), **et demie** (30), **moins le quart** (15 minutes avant). 12 h, c’est **midi** ; 0 h, c’est **minuit**. Sur un billet ou un écran, on compte jusqu’à 24 : quinze heures trente.\n\n**Les jours.** **Lundi**, c’est ce lundi. **Le lundi**, c’est tous les lundis.\n\n**Les dates.** Le + le nombre : **le deux mai**. Seul le 1er est différent : **le premier mai**. Pour le mois seul : **en mai**.\n\n**Tôt ou tard ?** **En avance** (avant l’heure), **à l’heure**, **en retard** (après l’heure).\n\n**L’heure** se lit sur la montre, **le temps**, on en a ou on n’en a pas, et **les fois** se comptent : une fois, deux fois.',
    ),
    table: {
      head: [b('You read', 'On lit'), b('At the station', 'À la gare'), b('Between friends', 'Entre amis')],
      rows: [
        ['14 h 15', 'quatorze heures quinze', 'deux heures et quart'],
        ['16 h 30', 'seize heures trente', 'quatre heures et demie'],
        ['19 h 45', 'dix-neuf heures quarante-cinq', 'huit heures moins le quart'],
        ['12 h 20', 'douze heures vingt', 'midi vingt'],
      ],
    },
    examples: [
      { fr: 'Il est **trois heures moins dix**.', note: b('2:50. You start from the next hour and go back.', '2 h 50. On part de l’heure suivante et on recule.') },
      { fr: '**Le** samedi, je dors. **Samedi**, je travaille.', note: b('Every Saturday, then this Saturday.', 'Tous les samedis, puis ce samedi seulement.') },
      { fr: 'Je suis né **en** avril, **le premier** avril !', note: b('En for the month, le for the date.', 'En pour le mois, le pour la date.') },
    ],
  },
  steps: [
    {
      kind: 'match', frBoth: true, prompt: b('What time is it? Match the two ways of telling the time.', 'Quelle heure est-il ? Associez les deux façons de donner l’heure.'),
      pairs: [
        ['8 h 15', 'huit heures et quart'],
        ['8 h 30', 'huit heures et demie'],
        ['8 h 45', 'neuf heures moins le quart'],
        ['8 h 50', 'neuf heures moins dix'],
        ['12 h 15', 'midi et quart'],
        ['0 h 15', 'minuit et quart'],
      ],
      learn: b('You say **et quart**, **et demie**, but **moins le quart**: the small word **le** only comes with moins.', 'On dit **et quart**, **et demie**, mais **moins le quart** : le petit mot **le** vient seulement avec moins.'),
    },
    {
      kind: 'rank', prompt: b('It is noon today, in Liège. Nikos opens his diary. Put these moments in order.', 'Aujourd’hui, à Liège, il est midi. Nikos ouvre son agenda. Mettez ces moments dans l’ordre.'),
      ends: [b('The furthest in the past', 'Le plus loin dans le passé'), b('The furthest in the future', 'Le plus loin dans le futur')],
      items: [
        { fr: 'avant-hier', tr: 'the day before yesterday' },
        { fr: 'hier soir', tr: 'last night' },
        { fr: 'ce matin', tr: 'this morning' },
        { fr: 'cet après-midi', tr: 'this afternoon' },
        { fr: 'demain matin', tr: 'tomorrow morning' },
        { fr: 'après-demain', tr: 'the day after tomorrow' },
      ],
      why: b('**Avant** means before, **après** means after: avant-hier, hier, aujourd’hui, demain, après-demain.', '**Avant** et **après** vous aident : avant-hier, hier, aujourd’hui, demain, après-demain.'),
      learn: b('« See you later » on the same day: **à tout à l’heure** in France, **à tantôt** in Belgium.', 'Vous vous revoyez le même jour ? En France, dites **à tout à l’heure**. En Belgique, dites **à tantôt**.'),
    },
    {
      kind: 'cloze', look: 'sms', prompt: b('Nikos and Pauline want to have lunch together. It is not easy! Complete their messages.', 'Nikos et Pauline veulent manger ensemble à midi. Ce n’est pas facile ! Complétez leurs messages.'),
      text: 'Salut Pauline ! On mange ensemble cette ___ ? Mardi ou jeudi ?\n\nAvec plaisir ! Mais pas mardi : ___ mardi, je suis à Bruxelles, toutes les semaines.\n\nAlors jeudi, à midi et ___. Ma réunion finit à midi, et quinze minutes après, je suis au restaurant.\n\nJeudi ? Mais jeudi, c’est le ___ mai !\n\nEt alors ?\n\nC’est un jour ___ : tout est fermé !\n\nZut ! Vendredi, alors ?\n\nVendredi, parfait. À la même ___. Et pas en ___, s’il te plaît ! La dernière fois, je t’ai attendu une demi-heure.',
      gaps: [
        { a: 'semaine', o: ['semaine', 'année', 'heure'], why: b('Tuesday and Thursday are days of the **semaine** (week).', 'Mardi et jeudi sont deux jours de la **semaine**.') },
        { a: 'le', o: ['le', 'ce', 'au'], why: b('Every week: **le** mardi. Ce mardi is only one Tuesday.', 'Toutes les semaines : **le** mardi. Ce mardi, c’est un seul jour.') },
        { a: 'quart', o: ['quart', 'demi', 'dix'], why: b('Fifteen minutes after midi: midi et **quart**.', 'Quinze minutes après midi : midi et **quart**.') },
        { a: 'premier', o: ['premier', 'un', 'première'], why: b('For the first day of the month only: le **premier** mai. Then le deux, le trois…', 'Seulement pour le premier jour du mois : le **premier** mai. Après, on dit le deux, le trois…') },
        { a: 'férié', o: ['férié', 'ouvert', 'normal'], why: b('**Un jour férié** is a public holiday: people do not work.', '**Un jour férié** est un jour de fête officiel : presque personne ne travaille.') },
        { a: 'heure', o: ['heure', 'temps', 'fois'], why: b('12:15 again: à la même **heure**.', 'Encore à midi et quart : à la même **heure**.') },
        { a: 'retard', o: ['retard', 'avance', 'heure'], why: b('She waited for him: he came **en retard**.', 'Elle l’a attendu : il est arrivé **en retard**.') },
      ],
      learn: b('Days and months take no capital letter in French, except at the start of a sentence: **jeudi**, **le premier mai**.', 'Les jours et les mois s’écrivent sans majuscule, sauf au début d’une phrase : **jeudi**, **le premier mai**.'),
    },
    {
      kind: 'flash', seconds: 7, prompt: b('Three words for the English « time ». Which one?', 'Heure, temps ou fois ? Choisissez vite.'), choices: ['heure', 'temps', 'fois'],
      items: [
        { fr: 'Tu arrives à quelle ___ ?', a: 0, why: b('The answer is on the clock: à neuf **heures**.', 'La réponse est sur la montre : à neuf **heures**.') },
        { fr: 'Désolée, je n’ai pas le ___ de manger à midi.', a: 1, why: b('**Avoir le temps de**: to have time to.', '**Avoir le temps de** faire quelque chose : ne pas être trop occupé.') },
        { fr: 'C’est la première ___ que je viens à Liège.', a: 2 },
        { fr: 'Excusez-moi, vous avez l’___ ?', a: 0, why: b('The question to ask in the street when you have no watch.', 'La question à poser dans la rue quand on n’a pas de montre.') },
        { fr: 'Il faut combien de ___ pour aller à la gare ?', a: 1 },
        { fr: 'Le bus passe trois ___ par jour.', a: 2, why: b('You count: one, two, three buses a day. **Une fois**, deux fois.', 'On compte : un bus, deux bus, trois bus. **Une fois**, deux fois.') },
        { fr: 'Le film commence dans une ___.', a: 0 },
        { fr: 'Prends ton ___, on n’est pas pressés.', a: 1, why: b('**Prends ton temps**: there is no hurry.', '**Prends ton temps** : va doucement.') },
        { fr: 'Encore une ___, s’il vous plaît : je n’ai pas compris.', a: 2, why: b('**Encore une fois**: once more.', '**Encore une fois** : on recommence.') },
        { fr: 'Pauline est toujours à l’___, jamais en retard.', a: 0 },
      ],
      learn: b('English has one word, French has three: **Il est quelle heure ? J’ai le temps. C’est la première fois.**', '**L’heure** se demande, **le temps** passe, **les fois** se comptent : **Il est quelle heure ? J’ai le temps. Une fois, deux fois.**'),
    },
    {
      kind: 'table', prompt: b('Nikos reads a time on his phone. How does he say it to a friend, counting up to twelve? Write it in words.', 'Nikos lit l’heure sur son téléphone. Comment la dit-il à un ami, en comptant jusqu’à douze ? Écrivez-la en lettres.'),
      cols: [b('On the phone', 'Sur le téléphone'), b('To a friend', 'À un ami')],
      rows: [
        ['14 h 15', 'deux heures et quart'],
        ['13 h 30', { a: ['une heure et demie', 'une heure trente', 'une heure trente de l’après-midi', 'une heure et demie de l’après-midi'] }],
        ['15 h 10', { a: ['trois heures dix', 'trois heures dix de l’après-midi'] }],
        ['17 h 45', { a: ['six heures moins le quart', 'six heures moins quart', 'cinq heures quarante-cinq', 'cinq heures quarante cinq', 'six heures moins quinze', 'cinq heures trois quarts', 'cinq heures quarante-cinq de l’après-midi', 'six heures moins le quart du soir'] }],
        ['20 h 15', { a: ['huit heures et quart', 'huit heures quart', 'huit heures quinze', 'huit heures quinze du soir', 'huit heures et quart du soir'] }],
        ['21 h 50', { a: ['dix heures moins dix', 'neuf heures cinquante', 'neuf heures cinquante du soir', 'dix heures moins dix du soir'] }],
        ['12 h 30', { a: ['midi et demi', 'midi et demie', 'midi trente', 'douze heures trente', 'douze heures et demie'] }],
      ],
      why: b('From 13 h on, take away twelve: 15 h is **trois heures**. After the half hour, you can start from the next hour: 17 h 45 is **six heures moins le quart**.', 'À partir de 13 h, enlevez douze : 15 h, c’est **trois heures**. Après la demie, vous pouvez partir de l’heure suivante : 17 h 45, c’est **six heures moins le quart**.'),
      learn: b('**Une heure et demie** takes an e: heure is feminine. Midi is masculine: write **midi et demi** (you will see demie too).', '**Une heure et demie** prend un e : heure est féminin. Midi est masculin : écrivez **midi et demi** (on voit aussi demie).'),
    },
    {
      kind: 'talk', who: 'Mireille', prompt: b('Nikos also needs a haircut, but there is no room before Saturday. Answer for him.', 'Nikos a aussi besoin d’aller chez le coiffeur, mais il n’y a pas de place avant samedi. Répondez pour lui.'),
      scene: b('On Saturday morning, Nikos swims until eleven. Saturday is the 3rd of May.', 'Samedi matin, Nikos est à la piscine jusqu’à onze heures. Samedi, c’est le 3 mai.'),
      turns: [
        { them: 'Salon Mireille, bonjour ! C’est pour un rendez-vous ?' },
        { say: ['Oui, pour samedi prochain, si possible.', 'Oui, pour samedi dernier, si possible.', 'Oui, pour le mois dernier, si possible.'], why: b('**Prochain** is the next one, in the future. **Dernier** is in the past here.', '**Prochain** : celui qui arrive. **Dernier** : celui qui est passé.') },
        { them: 'Samedi, j’ai une place à neuf heures et demie.' },
        { say: ['C’est trop tôt. Vous avez plus tard ?', 'C’est trop tard. Vous avez plus tôt ?', 'C’est trop tôt. Vous avez plus tôt ?'], why: b('He swims until eleven: half past nine is **trop tôt** (too early). He wants **plus tard** (later).', 'Il est à la piscine jusqu’à onze heures : neuf heures et demie, c’est **trop tôt**. Il veut **plus tard**.') },
        { them: 'Alors, à midi moins le quart ?' },
        { say: ['Onze heures quarante-cinq, c’est parfait.', 'Douze heures quinze, c’est parfait.', 'Douze heures quarante-cinq, c’est parfait.'], why: b('**Moins**: fifteen minutes before midi, so 11:45.', '**Moins** : quinze minutes avant midi, donc 11 h 45.') },
        { them: 'Samedi, c’est le combien, déjà ?' },
        { say: ['C’est le trois.', 'C’est à trois heures.', 'C’est trois euros.'], why: b('**C’est le combien ?** asks for the date: le trois. À trois heures is a time.', '**C’est le combien ?** demande la date : le trois. À trois heures donne l’heure.') },
        { them: 'C’est noté. La coupe dure une demi-heure.' },
        { say: ['Donc, je sors à midi et quart.', 'Donc, je sors à midi et demi.', 'Donc, je sors à minuit et quart.'], why: b('11:45 and thirty minutes: 12:15, **midi et quart**.', '11 h 45 plus trente minutes : 12 h 15, **midi et quart**.') },
      ],
      learn: b('For the date, ask **On est le combien ?** For the time, ask **Il est quelle heure ?**', 'Pour demander la date : **On est le combien ?** Pour demander l’heure : **Il est quelle heure ?**'),
    },
    {
      kind: 'odd', prompt: b('Three words go together. Which one does not?', 'Trois mots vont ensemble. Lequel est différent ?'),
      rounds: [
        { words: ['mars', 'mardi', 'jeudi', 'samedi'], why: b('**Mars** is a month. The other three are days.', '**Mars** est un mois. Les trois autres sont des jours.') },
        { words: ['midi', 'lundi', 'mercredi', 'vendredi'], why: b('**Midi** is a time of day. The other three are days of the week.', '**Midi** est un moment de la journée. Les trois autres sont des jours de la semaine.') },
        { words: ['l’hiver', 'mai', 'juillet', 'octobre'], why: b('**L’hiver** is a season. The other three are months.', '**L’hiver** est une saison. Les trois autres sont des mois.') },
        { words: ['la montre', 'la minute', 'la semaine', 'l’année'], why: b('**La montre** is a watch, an object. The other three are lengths of time.', '**La montre** est un objet. Les trois autres sont des durées.') },
      ],
      learn: b('**-di** comes from the Latin word for day: lun**di**, mar**di**, same**di**. In **di**manche, it comes first.', '**-di** vient du mot latin qui veut dire jour : lun**di**, mar**di**, same**di**. Dans **di**manche, il est au début.'),
    },
    {
      kind: 'cloze', look: 'notice', prompt: b('Friday, 12:15. Nikos is on time, and so is Pauline. But there is a notice on the door of the restaurant… Two words are not needed.', 'Vendredi, midi et quart. Nikos est à l’heure, Pauline aussi. Mais il y a une affiche sur la porte du restaurant… Deux mots sont en trop.'),
      text: 'LE PETIT POIVRON\n\nOuvert du mardi au ___.\n\nÀ ___ : de 12 h à 14 h 30.\n\nLe ___ : de 18 h 30 à 22 h.\n\nFermé le dimanche et le lundi, et pendant tout le ___ d’août.\n\nPour réserver, téléphonez un jour à l’___.\n\nATTENTION ! Jeudi 1er mai : fermé, c’est la fête du Travail. Vendredi 2 mai : fermé aussi, nous faisons le ___.\n\nMerci, et bonne ___ à tous !',
      bank: ['jour', 'minuit'],
      gaps: [
        { a: 'samedi', why: b('It is closed on Sunday and Monday: the last day is **samedi**.', 'C’est fermé le dimanche et le lundi : le dernier jour est **samedi**.') },
        { a: 'midi', why: b('From 12:00 to 14:30: **à midi**, for lunch.', 'De 12 h à 14 h 30 : **à midi**, pour le déjeuner.') },
        { a: 'soir', why: b('From 18:30 to 22:00: **le soir**.', 'De 18 h 30 à 22 h : **le soir**.') },
        { a: 'mois', why: b('August is **un mois**, a month.', 'Août est **un mois**.') },
        { a: 'avance', why: b('**À l’avance**: before the day, ahead of time.', '**À l’avance** : avant le jour du repas.') },
        { a: 'pont', why: b('**Faire le pont**: Thursday is a holiday, so you take Friday off too.', '**Faire le pont** : jeudi est férié, alors on ne travaille pas vendredi non plus.') },
        { a: 'journée', why: b('You wish someone **une bonne journée**. With jour, you say bonjour.', 'On souhaite **une bonne journée** à quelqu’un. Avec jour, on dit bonjour.') },
      ],
      learn: b('Two phrases to keep apart: you arrive **en avance** (early), but you book **à l’avance** (beforehand). **Réservez à l’avance !**', 'Ne confondez pas : on arrive **en avance** (avant l’heure), mais on réserve **à l’avance** (quelques jours avant). **Réservez à l’avance !**'),
    },
  ],
  exam: {
    model: 'tcf', seconds: 250,
    questions: [
      { task: 'same', level: 'A1', fr: 'Le dernier train part à **21 h 30**.', options: ['neuf heures et demie du soir', 'neuf heures et demie du matin', 'huit heures et demie du soir', 'onze heures et demie du soir'], point: b('Telling the time', 'Dire l’heure'), why: b('21 − 12 = 9: **neuf heures et demie du soir**.', '21 − 12 = 9 : **neuf heures et demie du soir**.') },
      { task: 'gap', level: 'A1', fr: 'Il est huit heures et demie. La banque ouvre à neuf heures, dans une ___.', options: ['demi-heure', 'heure et demie', 'minute', 'journée'], point: b('How long?', 'Combien de temps ?'), why: b('From 8:30 to 9:00: thirty minutes, **une demi-heure**.', 'De 8 h 30 à 9 h : trente minutes, **une demi-heure**.') },
      { task: 'gap', level: 'A1', fr: 'Nous sommes mercredi. Mon examen est vendredi, c’est ___ !', options: ['après-demain', 'avant-hier', 'demain', 'hier'], point: b('Yesterday, today, tomorrow', 'Hier, aujourd’hui, demain'), why: b('Wednesday, Thursday, Friday: two days later, **après-demain**.', 'Mercredi, jeudi, vendredi : deux jours après, **après-demain**.') },
      { task: 'situation', level: 'A1', fr: 'Votre rendez-vous est à dix heures. Vous arrivez à dix heures vingt. Vous dites :', options: ['Excusez-moi, je suis en retard.', 'Excusez-moi, je suis en avance.', 'Excusez-moi, je suis à l’heure.', 'Excusez-moi, c’est trop tôt.'], point: b('Early, on time, late', 'En avance, à l’heure, en retard'), why: b('Twenty minutes after the time: **en retard**.', 'Vingt minutes après l’heure : **en retard**.') },
      { task: 'error', level: 'A1', fr: '[[Ma fille]] est née [[au 12 mars]], [[à Liège]], [[un dimanche]].', answer: 1, fix: 'le 12 mars', point: b('Giving a date', 'Donner une date'), why: b('A date takes **le**: elle est née **le** 12 mars.', 'Devant une date, on met **le** : elle est née **le** 12 mars.') },
    ],
  },
};

export default drill;
