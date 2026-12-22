// C2 vocabulary, a workshop: Latin and rare words in modern French.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'a-priori-in-extremis',
  memo: {
    title: b('Latin that is still alive', 'Le latin qui n’est pas mort'),
    body: b(
      '**Useful, not decorative.** A Latin expression saves words: a condition **sine qua non** is one without which nothing is possible. When plain French is enough, prefer it.\n\n**No plural.** Des comités **ad hoc**, deux candidates **ex aequo**, des **a priori**. But nouns that have become French take an s: des **référendums**.\n\n**Spelling.** No hyphen in ad hoc or in extremis. The 1990 spelling also allows **à priori**, **à postériori**, **à fortiori**. French writes **statu quo**, English status quo.\n\n**Rare words** follow the same rule: one is a jewel, five are a costume.',
      '**Utile, et non décoratif.** Une expression latine fait gagner des mots : une condition **sine qua non** est celle sans laquelle rien n’est possible. Quand le français courant suffit, préférez-le.\n\n**Pas de pluriel.** Des comités **ad hoc**, deux candidates **ex aequo**, des **a priori**. Mais les noms devenus français prennent un s : des **référendums**.\n\n**Orthographe.** Pas de trait d’union dans ad hoc ni dans in extremis. L’orthographe de 1990 admet aussi **à priori**, **à postériori**, **à fortiori**. Le français écrit **statu quo**, l’anglais status quo.\n\n**Les mots rares** suivent la même règle : un seul est un bijou, cinq sont un déguisement.',
    ),
    table: {
      head: [b('Word', 'Mot'), b('Meaning', 'Sens')],
      rows: [
        ['a priori', b('at first sight, before checking', 'à première vue, avant de vérifier')],
        ['a posteriori', b('afterwards, judging by the facts', 'après coup, d’après les faits')],
        ['a fortiori', b('all the more so', 'à plus forte raison')],
        ['in extenso', b('in full', 'en entier')],
        ['sine die', b('with no date set', 'sans fixer de date')],
        ['mea culpa', b('my fault', 'c’est ma faute')],
        ['sibyllin', b('mysterious, hard to understand', 'mystérieux, difficile à comprendre')],
        ['idoine', b('exactly suitable', 'qui convient parfaitement')],
        ['une vétille', b('a trifle', 'un détail sans importance')],
      ],
    },
    examples: [
      { fr: 'Ils ont signé **in extremis**, à minuit moins une.', note: b('At the very last moment.', 'Au tout dernier moment.') },
      { fr: 'Elle dirige **de facto** le service.', note: b('In fact, if not in law. The opposite is de jure.', 'Dans les faits, sinon en droit. Le contraire est de jure.') },
      { fr: 'En démissionnant, il a perdu **ipso facto** sa voiture de fonction.', note: b('By that very fact, automatically.', 'Par ce fait même, automatiquement.') },
    ],
  },
  steps: [
    {
      kind: 'match', frBoth: true, prompt: b('Translate the Latin into plain French.', 'Traduisez le latin en français de tous les jours.'),
      pairs: [
        ['in extremis', 'à la toute dernière minute'],
        ['grosso modo', 'en gros'],
        ['de facto', 'dans les faits, sinon en droit'],
        ['ad hoc', 'créé exprès pour cela'],
        ['sine qua non', 'absolument indispensable'],
        ['in situ', 'sur place'],
        ['ipso facto', 'par ce fait même, automatiquement'],
      ],
      learn: b('Say nearly every letter: **sine qua non** (siné kwa nonn), **vade-mecum** (vadé mékom), **in extremis** (the final s is heard).', 'Prononcez presque toutes les lettres : **sine qua non** (siné kwa nonn), **vade-mecum** (vadé mékom), **in extremis** (on entend le s final).'),
    },
    {
      kind: 'flash', seconds: 9, prompt: b('Three false twins. Which one fits?', 'Trois faux jumeaux. Lequel convient ?'), choices: ['a priori', 'a posteriori', 'a fortiori'],
      items: [
        { fr: '___, je dirais oui, mais je n’ai pas encore lu le contrat.', a: 0, why: b('Before reading: **a priori**.', 'Avant la lecture : **a priori**.') },
        { fr: 'Un adulte se perd dans ce bâtiment, ___ un enfant.', a: 2, why: b('Even more true of a child: **a fortiori**.', 'C’est encore plus vrai pour un enfant : **a fortiori**.') },
        { fr: 'L’erreur n’a été découverte qu’___, une fois le rapport publié.', a: 1, why: b('After the publication: **a posteriori**.', 'Après la publication : **a posteriori**.') },
        { fr: 'Je n’ai aucun ___ contre lui : je ne l’ai jamais rencontré.', a: 0, why: b('Here a noun: **un a priori** is a prejudice.', 'C’est ici un nom : **un a priori** est un préjugé.') },
        { fr: 'Cent euros, c’est déjà trop pour moi, ___ mille.', a: 2 },
        { fr: 'Le contrôle se fait ___ : on paie d’abord, on vérifie ensuite.', a: 1 },
        { fr: 'Il est facile de juger une décision ___, quand on en connaît les effets.', a: 1 },
        { fr: 'Rien ne s’y oppose ___ ; je vous le confirmerai après examen.', a: 0 },
        { fr: 'Ce texte décourage les juristes, ___ les débutants.', a: 2 },
        { fr: 'Un vélo ne passe pas par cette porte, ___ un camion.', a: 2 },
      ],
      learn: b('**Un a priori** is also a noun, a prejudice, and it never changes: avoir **des a priori** sur quelqu’un.', '**Un a priori** est aussi un nom, qui veut dire préjugé. Il reste invariable : avoir **des a priori** sur quelqu’un.'),
    },
    {
      kind: 'cloze', look: 'notice', prompt: b('In Luxembourg, a translation office gives this to every trainee. Put each expression in its place. Two are not needed.', 'À Luxembourg, un bureau de traduction remet ce texte à chaque stagiaire. Mettez chaque expression à sa place. Deux sont en trop.'),
      text: 'Vade-mecum du stagiaire\n\nLe café du troisième étage est le ___ : aucun autre ne lui arrive à la cheville.\n\nNe touchez pas au yaourt de Stanislas : vous deviendriez ___ à la cantine.\n\nÀ 20 heures, le gardien fait sortir les retardataires, au besoin ___.\n\nSandrine remplace Florian en son absence, et ___.\n\nAppeler la directrice « maman » en réunion est un simple ___ : tout le monde l’a déjà fait.\n\nVotre badge provisoire ne dure pas ___ : trois jours, pas un de plus.',
      bank: ['in extenso', 'ex aequo'],
      gaps: [
        { a: 'nec plus ultra', why: b('**Le nec plus ultra**: the very best there is.', '**Le nec plus ultra** : ce qu’il y a de mieux.') },
        { a: 'persona non grata', why: b('**Persona non grata**: a person who is no longer welcome. First said of diplomats.', '**Persona non grata** : une personne qui n’est plus la bienvenue. Se dit d’abord d’un diplomate.') },
        { a: 'manu militari', why: b('**Manu militari**: by force, literally with a military hand.', '**Manu militari** : par la force, mot à mot d’une main militaire.') },
        { a: 'vice versa', why: b('**Vice versa**: and the other way round. Florian also replaces Sandrine.', '**Vice versa** : et inversement. Florian remplace aussi Sandrine.') },
        { a: 'lapsus', why: b('**Un lapsus**: a slip of the tongue.', '**Un lapsus** : un mot dit à la place d’un autre, sans le vouloir.') },
        { a: 'ad vitam aeternam', why: b('**Ad vitam aeternam**: for ever, often with a smile.', '**Ad vitam aeternam** : pour toujours, souvent avec humour.') },
      ],
      learn: b('**Vade-mecum** is Latin for come with me: a short guide that you keep in your pocket. The plural usually stays the same: des **vade-mecum**.', '**Vade-mecum** veut dire « viens avec moi » en latin : un petit guide qu’on garde dans sa poche. Pluriel le plus courant : des **vade-mecum**.'),
    },
    {
      kind: 'hunt', look: 'email', prompt: b('Victor, the trainee, wants to impress his boss. Find and correct his seven Latin mistakes.', 'Victor, le stagiaire, veut impressionner sa directrice. Trouvez et corrigez ses sept erreurs de latin.'),
      text: 'Objet : compte rendu de lundi\n\nMadame,\n\nLe dossier a été remis [[in vitro]] : à 23 h 59, une minute avant l’heure limite.\n\nLes deux délégations refusent de bouger, c’est donc le [[status]] quo. La présence d’un interprète reste la condition sine [[qua none]] de leur retour.\n\nAu concours, deux traductrices ont obtenu la même note : elles sont premières [[ad hoc]]. Un jury [[sine die]] sera créé exprès pour les départager.\n\nLe tout coûtera, [[stricto sensu]], vingt mille euros, à deux ou trois mille près.\n\nEnfin, je fais mon [[nec plus ultra]] : j’ai oublié de réserver la salle.\n\nVictor',
      errors: [
        { o: ['in extremis', 'in vivo', 'in utero'], why: b('One minute before the end: **in extremis**. In vitro: in a test tube.', 'Une minute avant la fin : **in extremis**. In vitro : dans une éprouvette.') },
        { o: ['statu', 'statut', 'statue'], why: b('French writes **statu quo**, without a final s: the present state of things.', 'Le français écrit **statu quo**, sans s : l’état actuel des choses.') },
        { o: ['qua non', 'quo non', 'qua nom'], why: b('**Sine qua non**: without which, no.', '**Sine qua non** : sans laquelle, non.') },
        { o: ['ex aequo', 'ex cathedra', 'ex nihilo'], why: b('The same mark: **ex aequo**, tied. Ex nihilo means out of nothing.', 'La même note : **ex aequo**, à égalité. Ex nihilo veut dire à partir de rien.') },
        { o: ['ad hoc', 'ad nauseam', 'ad libitum'], why: b('Created on purpose: **ad hoc**. Ad nauseam: until you are sick of it. Ad libitum: as much as you like.', 'Créé exprès : **ad hoc**. Ad nauseam : jusqu’au dégoût. Ad libitum : autant qu’on veut.') },
        { o: ['grosso modo', 'manu militari', 'motu proprio'], why: b('Give or take two or three thousand: **grosso modo**. Stricto sensu: in the strict sense.', 'À deux ou trois mille près : **grosso modo**. Stricto sensu : au sens strict.') },
        { o: ['mea culpa', 'statu quo', 'alter ego'], why: b('**Faire son mea culpa**: to admit that you were wrong.', '**Faire son mea culpa** : reconnaître sa faute.') },
      ],
      learn: b('**Ad hoc** means for this purpose: un comité **ad hoc** ends with its task. It is placed after the noun: une solution **ad hoc**.', '**Ad hoc** veut dire « pour cela » : un comité **ad hoc** disparaît une fois sa tâche finie. Il se place après le nom : une solution **ad hoc**.'),
    },
    {
      kind: 'table', prompt: b('Séraphine, the director, answers with a small test. Write the Latin expression. Its first letters are given.', 'Séraphine, la directrice, répond par un petit test. Écrivez l’expression latine. Ses premières lettres sont données.'),
      cols: [b('Plain French', 'Français courant'), b('Example', 'Exemple'), b('In Latin', 'En latin')],
      rows: [
        ['en gros (g…)', 'Cela fait … dix pages.', { a: ['grosso modo'] }],
        ['sur place (in s…)', 'Les experts travaillent …', { a: ['in situ'] }],
        ['en entier (in ext…)', 'Le discours est publié …', { a: ['in extenso'] }],
        ['et inversement (v…)', 'Il l’aide, et …', { a: ['vice versa', 'vice-versa'] }],
        ['sans date fixée (s…)', 'La visite est reportée …', { a: ['sine die'] }],
        ['à égalité (ex…)', 'Ils sont deuxièmes …', { a: ['ex aequo', 'ex æquo'] }],
      ],
      why: b('None of these expressions changes, whatever the noun or the verb: **ils sont deuxièmes ex aequo**.', 'Aucune de ces expressions ne varie, quel que soit le nom ou le verbe : **ils sont deuxièmes ex aequo**.'),
      learn: b('Three false brothers: **in extremis** (at the last moment), **in extenso** (in full), **in fine** (in the end).', 'Trois faux frères : **in extremis** (au dernier moment), **in extenso** (en entier), **in fine** (en fin de compte).'),
    },
    {
      kind: 'cloze', look: 'article', prompt: b('Séraphine also writes for a paper. Now the rare words of French. Choose the right one.', 'Séraphine écrit aussi dans un journal. Passons aux mots rares du français. Choisissez le bon.'),
      text: 'Faut-il encore parler latin ?\n\nOn croit que les mots rares sont l’___ des savants. C’est faux : on en trouve une ___ dans les journaux, beaucoup trop à mon goût, de la politique au football.\n\nEmployés avec ___, ils donnent du relief à une phrase. Accumulés, ils la rendent ___ : le lecteur relit trois fois, soupire et tourne la page.\n\nChaque année, un ministre a la ___ de simplifier la langue administrative. Chaque année, il y renonce au bout d’une semaine.\n\nLe ___ débat sur le jargon a donc de beaux jours devant lui.\n\nSéraphine Vogel',
      gaps: [
        { a: 'apanage', o: ['apanage', 'apogée', 'adage'], why: b('**Être l’apanage de**: to belong only to. Un apogée is a highest point, un adage a saying.', '**Être l’apanage de** : n’appartenir qu’à. Un apogée est un sommet, un adage est un proverbe.') },
        { a: 'pléthore', o: ['pléthore', 'plénitude', 'pénurie'], why: b('**Une pléthore**: far more than is needed, as beaucoup trop shows. Une pénurie is a shortage, la plénitude is fullness.', '**Une pléthore** : une quantité excessive, comme le montre « beaucoup trop ». Une pénurie est un manque, la plénitude est l’état de ce qui est complet.') },
        { a: 'parcimonie', o: ['parcimonie', 'acrimonie', 'profusion'], why: b('**Avec parcimonie**: sparingly, the opposite of accumulés. L’acrimonie is bitterness.', '**Avec parcimonie** : en très petite quantité, le contraire d’accumulés. L’acrimonie est une mauvaise humeur blessante.') },
        { a: 'absconse', o: ['absconse', 'absolue', 'absente'], why: b('**Abscons, absconse**: so hard that nobody understands.', '**Abscons, absconse** : si difficile qu’on n’y comprend rien.') },
        { a: 'velléité', o: ['velléité', 'véracité', 'vélocité'], why: b('**Une velléité**: a weak intention, soon given up. La véracité is truth, la vélocité is speed.', '**Une velléité** : une intention faible, vite abandonnée. La véracité est le caractère de ce qui est vrai, la vélocité est la vitesse.') },
        { a: 'sempiternel', o: ['sempiternel', 'temporel', 'ponctuel'], why: b('**Sempiternel**: never-ending, and tiresome. It often stands before the noun.', '**Sempiternel** : qui ne finit jamais, et qui lasse. Il se place souvent devant le nom.') },
      ],
      learn: b('Strictly speaking, **pléthore** is too much, not just a lot: une **pléthore** de candidats. For simple plenty, say **abondance**.', 'Au sens strict, **pléthore** indique un excès, et non une simple quantité : une **pléthore** de candidats. Sinon, dites **abondance**.'),
    },
    {
      kind: 'rewrite', prompt: b('Replace the words in bold with the learned expression. Its beginning is given.', 'Remplacez les mots en gras par l’expression savante. Son début est donné.'),
      rounds: [
        { from: 'Le dernier client a été expulsé **par la force**. (manu…)', start: 'Le dernier client a été expulsé', answers: ['manu militari'], why: b('**Manu militari**: by force, with or without soldiers.', '**Manu militari** : par la force, avec ou sans soldats.') },
        { from: 'Les voisins ont trouvé **un arrangement pour vivre en paix**. (un modus…)', start: 'Les voisins ont trouvé', answers: ['un modus vivendi'], why: b('**Un modus vivendi**: an arrangement that lets two opponents live side by side.', '**Un modus vivendi** : un accord qui permet à deux adversaires de vivre côte à côte.') },
        { from: 'Le ministre a **reconnu publiquement ses torts**. (mea…)', start: 'Le ministre a fait', answers: ['son mea culpa', 'mea culpa', 'un mea culpa'], why: b('**Faire son mea culpa**: in Latin, by my fault.', '**Faire son mea culpa** : en latin, « par ma faute ».') },
        { from: 'Il cherche toujours le terme **qui convient**. (id…)', start: 'Il cherche toujours le terme', answers: ['idoine'], why: b('**Idoine**: exactly right for the purpose. Often used with a touch of humour.', '**Idoine** : parfaitement adapté. Souvent employé avec un peu d’humour.') },
      ],
      learn: b('Many learned words now come with a smile: **manu militari**, **idoine**, **ad vitam aeternam**. In a serious report, choose the plain word.', 'Bien des mots savants s’emploient aujourd’hui avec le sourire : **manu militari**, **idoine**. Dans un rapport sérieux, préférez le mot simple.'),
    },
    {
      kind: 'talk', who: 'Séraphine Vogel', prompt: b('Victor is called to the director’s office. Speak for him: understand her words before you answer.', 'Victor est convoqué chez la directrice. Parlez à sa place : comprenez bien ses mots avant de répondre.'),
      scene: b('Séraphine loves rare words and hates empty ones.', 'Séraphine adore les mots rares et déteste les mots creux.'),
      turns: [
        { them: 'Victor, votre conclusion me paraît sibylline.' },
        { say: ['Trop obscure ? Je vais la reformuler.', 'Merci, je l’ai voulue aussi claire que possible.', 'Trop courte ? Je vais y ajouter deux pages.'], why: b('**Sibyllin**: mysterious, hard to interpret.', '**Sibyllin** : mystérieux, difficile à interpréter.') },
        { them: 'Et l’annexe ? L’avez-vous rendue à temps ?' },
        { say: ['Oui, in extremis : à cinq minutes près.', 'Oui, sine die : à cinq minutes près.', 'Oui, ad nauseam : à cinq minutes près.'], why: b('Five minutes from the limit: **in extremis**. Sine die: with no date set.', 'À cinq minutes de la limite : **in extremis**. Sine die : sans date fixée.') },
        { them: 'Faut-il vraiment la signature des deux parties ?' },
        { say: ['C’est la condition sine qua non de l’accord.', 'C’est la condition nec plus ultra de l’accord.', 'C’est la condition vice versa de l’accord.'], why: b('A condition you cannot do without: **sine qua non**.', 'Une condition dont on ne peut se passer : **sine qua non**.') },
        { them: 'Page 2, vous traitez l’avis d’un confrère de « billevesées ».' },
        { say: ['C’est trop dur, en effet. Je serai plus courtois.', 'C’est un bel éloge, en effet. Il le mérite.', 'C’est trop technique, en effet. Je l’expliquerai.'], why: b('**Des billevesées**: empty, foolish words. Not a compliment.', '**Des billevesées** : des paroles creuses et ridicules. Ce n’est pas un compliment.') },
        { them: 'Bien. Reste une vétille : la virgule de la page 3.' },
        { say: ['Un détail, donc. Je la corrige tout de suite.', 'Une faute grave, donc. Je présente ma démission.', 'Un ajout, donc. Je vous l’envoie en trois parties.'], why: b('**Une vétille**: a tiny thing, not worth a quarrel.', '**Une vétille** : une chose sans importance, qui ne mérite pas une dispute.') },
      ],
      learn: b('**Sibyllin** comes from the sibyls, the prophetesses of Antiquity: their answers could be understood in several ways.', '**Sibyllin** vient des sibylles, ces prophétesses de l’Antiquité dont les réponses pouvaient se comprendre de plusieurs façons.'),
    },
  ],
  exam: {
    model: 'tcf', seconds: 300,
    questions: [
      { task: 'gap', level: 'C2', fr: 'Quiconque triche à l’examen est ___ éliminé, sans autre procédure.', options: ['ipso facto', 'ex aequo', 'ad libitum', 'in vivo'], point: b('Latin expressions', 'Les expressions latines'), why: b('**Ipso facto**: by that very fact. Sans autre procédure confirms it.', '**Ipso facto** : par ce fait même. « Sans autre procédure » le confirme.') },
      { task: 'same', level: 'C2', fr: 'L’audience a été renvoyée **sine die**.', options: ['sans nouvelle date', 'sans explication', 'd’une semaine', 'à la demande du juge'], point: b('Latin expressions', 'Les expressions latines'), why: b('**Sine die**: without a day being fixed.', '**Sine die** : sans qu’un jour soit fixé.') },
      { task: 'gap', level: 'C2', fr: 'Faute d’accord sur la réforme, les élus ont préféré maintenir le ___.', options: ['statu quo', 'quiproquo', 'post-scriptum', 'lapsus'], point: b('Latin nouns', 'Les noms venus du latin'), why: b('No reform, so nothing changes: **le statu quo**. Un quiproquo is a misunderstanding.', 'Pas de réforme, donc rien ne change : **le statu quo**. Un quiproquo est un malentendu.') },
      { task: 'error', level: 'C2', fr: '[[La guide a été félicitée]] [[pour ses explications sibyllines]] : [[même un enfant de dix ans]] [[les aurait comprises]].', answer: 1, fix: 'pour ses explications limpides', point: b('Rare words', 'Les mots rares'), why: b('She is congratulated, and even a child would understand: the explanations are **limpides**, clear. **Sibyllin** says the opposite.', 'On la félicite, et même un enfant comprendrait : ses explications sont donc **limpides**. **Sibyllin** dit le contraire.') },
      { task: 'same', level: 'C2', fr: 'Ils ne se parlent plus, et tout cela pour **une vétille**.', options: ['un détail sans importance', 'une forte somme d’argent', 'un secret de famille', 'une ancienne trahison'], point: b('Rare words', 'Les mots rares'), why: b('**Une vétille**: a trifle. Also: une broutille, une bagatelle.', '**Une vétille** : un détail insignifiant. On dit aussi une broutille, une bagatelle.') },
      { task: 'situation', level: 'C2', fr: 'Dans un rapport officiel, vous parlez d’un comité créé pour ce seul dossier. Vous écrivez :', options: ['Un comité ad hoc a été constitué.', 'Un comité ex cathedra a été constitué.', 'Un comité sine die a été constitué.', 'On a monté un petit comité exprès.'], point: b('Register', 'Le registre'), why: b('**Ad hoc**: made for this purpose. The last answer has the right meaning, but not the register of a report.', '**Ad hoc** : créé pour cela. La dernière réponse a le bon sens, mais pas le registre d’un rapport.') },
    ],
  },
};

export default drill;
