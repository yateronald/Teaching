// B2 grammar, a workshop: from the verb or the adjective to the noun, and its gender.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'les-titres-du-journal',
  memo: {
    title: b('Turn a sentence into a headline', 'D’une phrase, faites un titre'),
    body: b(
      'Newspapers love nouns: Les prix augmentent → **Augmentation des prix**. Three moves:\n\n**1. Verb or adjective → noun.** The ending often gives the gender: see the table.\n\n**2. De** joins the noun to what follows: fermer **l’**usine → la fermeture **de l’**usine.\n\n**3. Adverb → adjective**, which agrees: baisser **légèrement** → une **légère** baisse.\n\nSome nouns have no ending at all: learn them with their article. Le refus, le choix, le retard, l’arrêt (masculine), la hausse, la baisse, la perte.',
      'La presse aime les noms : Les prix augmentent → **Augmentation des prix**. Trois opérations :\n\n**1. Verbe ou adjectif → nom.** La terminaison donne souvent le genre : regardez le tableau.\n\n**2. De** relie le nom à la suite : fermer **l’**usine → la fermeture **de l’**usine.\n\n**3. Adverbe → adjectif**, qui s’accorde : baisser **légèrement** → une **légère** baisse.\n\nCertains noms n’ont pas de terminaison particulière : apprenez-les avec leur article. Le refus, le choix, le retard, l’arrêt (masculin), la hausse, la baisse, la perte.',
    ),
    table: {
      head: [b('Ending', 'Terminaison'), b('Gender', 'Genre'), b('Examples', 'Exemples')],
      rows: [
        ['-ment, -age', b('masculine', 'masculin'), 'lancer → le lancement, démarrer → le démarrage'],
        ['-tion, -sion', b('feminine', 'féminin'), 'publier → la publication, décider → la décision'],
        ['-ure, -ée', b('feminine', 'féminin'), 'ouvrir → l’ouverture, arriver → l’arrivée'],
        [b('-té, -esse, -ude (from adjectives)', '-té, -esse, -ude (à partir d’un adjectif)'), b('feminine', 'féminin'), 'gratuit → la gratuité, gentil → la gentillesse, inquiet → l’inquiétude'],
        [b('-eur, -ise (from adjectives)', '-eur, -ise (à partir d’un adjectif)'), b('feminine', 'féminin'), 'lent → la lenteur, franc → la franchise'],
      ],
    },
    examples: [
      { fr: 'Le vieux pont a fermé. → **Fermeture** du vieux pont', note: b('Headlines usually drop the article: Fermeture, not La fermeture.', 'Un titre se passe en général d’article : Fermeture, et non La fermeture.') },
      { fr: 'Les pluies sont rares. → **Rareté** des pluies', note: b('An adjective gives a noun too: rare → la rareté.', 'Un adjectif donne aussi un nom : rare → la rareté.') },
    ],
  },
  steps: [
    {
      kind: 'match', frBoth: true, prompt: b('Imane starts at a newspaper in Casablanca. Match each piece of news with its headline.', 'Imane débute dans un journal de Casablanca. Associez chaque nouvelle à son titre.'),
      pairs: [
        ['L’aéroport a fermé.', 'Fermeture de l’aéroport'],
        ['Le train est arrivé.', 'Arrivée du train'],
        ['La ministre est partie.', 'Départ de la ministre'],
        ['Les prix baissent.', 'Baisse des prix'],
        ['La police a arrêté deux hommes.', 'Arrestation de deux hommes'],
        ['On a arrêté les travaux.', 'Arrêt des travaux'],
        ['Un tableau a disparu.', 'Disparition d’un tableau'],
      ],
      learn: b('One verb, two nouns: the police make **une arrestation**, a bus or a machine makes **un arrêt**.', 'Un verbe, deux noms : la police procède à **une arrestation**, un bus ou une machine marque **un arrêt**.'),
    },
    {
      kind: 'categorize', prompt: b('Before writing, check the gender. Let the ending help you.', 'Avant d’écrire, vérifiez le genre. Aidez-vous de la terminaison.'),
      buckets: ['le, un', 'la, une'],
      items: [
        { text: 'démarrage', bucket: 0 }, { text: 'fermeture', bucket: 1 }, { text: 'changement', bucket: 0 }, { text: 'lenteur', bucket: 1 },
        { text: 'refus', bucket: 0 }, { text: 'gratuité', bucket: 1 }, { text: 'sauvetage', bucket: 0 }, { text: 'hausse', bucket: 1 },
        { text: 'lancement', bucket: 0 }, { text: 'richesse', bucket: 1 }, { text: 'choix', bucket: 0 }, { text: 'traversée', bucket: 1 },
      ],
      explain: b('Masculine: -age, -ment. Feminine: -ure, -eur, -té, -esse, -ée. Without an ending, learn the article: **le refus, le choix, la hausse**.', 'Masculin : -age, -ment. Féminin : -ure, -eur, -té, -esse, -ée. Sans terminaison, apprenez l’article : **le refus, le choix, la hausse**.'),
      learn: b('**-eur** is feminine for a quality (**la lenteur, la largeur**), masculine for a person or a machine (**le chanteur, un ordinateur**). But: **le bonheur**.', '**-eur** est féminin pour une qualité (**la lenteur, la largeur**), masculin pour une personne ou une machine (**le chanteur, un ordinateur**). Mais : **le bonheur**.'),
    },
    {
      kind: 'table', prompt: b('Finish the headlines with the noun that comes from the verb.', 'Terminez les titres avec le nom qui vient du verbe.'),
      cols: [b('What happened', 'Ce qui s’est passé'), b('Headline', 'Titre'), b('Noun', 'Nom')],
      rows: [
        ['On a signé l’accord.', '… de l’accord', { a: ['signature', 'la signature'] }],
        ['On a découvert une épave.', '… d’une épave', { a: ['découverte', 'la découverte'] }],
        ['On remplace le directeur.', '… du directeur', { a: ['remplacement', 'le remplacement'] }],
        ['On va construire un stade.', '… d’un stade', { a: ['construction', 'la construction'] }],
        ['On a vendu un palais.', '… d’un palais', { a: ['vente', 'la vente'] }],
        ['On protège les dauphins.', '… des dauphins', { a: ['protection', 'la protection'] }],
        ['Un avion a atterri en urgence.', '… en urgence d’un avion', { a: ['atterrissage', 'l’atterrissage'] }],
      ],
      why: b('Same family, then an ending: sign**ature**, remplace**ment**, construc**tion**, atterriss**age**. Vendre → **la vente** and découvrir → **la découverte** are to be learned.', 'La même famille, puis une terminaison : sign**ature**, remplace**ment**, construc**tion**, atterriss**age**. Vendre → **la vente** et découvrir → **la découverte** s’apprennent.'),
      learn: b('Many nouns are past participles in the feminine: pris → **la prise**, mis → **la mise**, venu → **la venue**, découvert → **la découverte**.', 'Beaucoup de noms sont des participes passés au féminin : pris → **la prise**, mis → **la mise**, venu → **la venue**, découvert → **la découverte**.'),
    },
    {
      kind: 'cloze', look: 'page', prompt: b('Tomorrow’s front page is almost ready. Choose the right nouns.', 'La une de demain est presque prête. Choisissez les bons noms.'),
      text: '**À la une**\n\n___ du tramway le dimanche : les élus votent ce soir.\n\n___ des boulangers : la farine coûte de plus en plus cher.\n\n___ d’un dromadaire sur l’autoroute : deux heures de bouchon.\n\nForte ___ des ventes de parapluies après un mois sans pluie.\n\nRetard dans la ___ des résultats du concours : les candidats attendent depuis mai.\n\n« Je n’ai rien préparé » : la ___ du maire surprend les journalistes.',
      gaps: [
        { a: 'Gratuité', o: ['Gratuité', 'Gratitude', 'Gratuitement'], why: b('**Gratuit** → **la gratuité**: free of charge. La gratitude is what you feel when you are thankful.', '**Gratuit** → **la gratuité** : on ne paie pas. La gratitude est la reconnaissance.') },
        { a: 'Inquiétude', o: ['Inquiétude', 'Inquiétance', 'Inquiet'], why: b('**Inquiet** → **l’inquiétude**, with -ude as in la solitude.', '**Inquiet** → **l’inquiétude**, avec -ude comme dans la solitude.') },
        { a: 'Passage', o: ['Passage', 'Passement', 'Passation'], why: b('**Passer** → **le passage**. La passation is used for powers, as between two presidents.', '**Passer** → **le passage**. On parle de passation pour des pouvoirs, entre deux présidents par exemple.') },
        { a: 'baisse', o: ['baisse', 'bassesse', 'baissement'], why: b('**Baisser** → **la baisse**, without an ending. Une bassesse is a mean act.', '**Baisser** → **la baisse**, sans terminaison particulière. Une bassesse est une action méprisable.') },
        { a: 'publication', o: ['publication', 'publiation', 'publiage'], why: b('**Publier** → **la publication**, with a c, as in modifier → la modification.', '**Publier** → **la publication**, avec un c, comme modifier → la modification.') },
        { a: 'franchise', o: ['franchise', 'franchissement', 'franchitude'], why: b('**Franc** → **la franchise**: he says what is true. Le franchissement comes from franchir, to cross.', '**Franc** → **la franchise** : il dit la vérité. Le franchissement vient de franchir, passer un obstacle.') },
      ],
      learn: b('**La publicité** is advertising. For a book, a study or results, say **la publication** or **la parution**.', '**La publicité** fait vendre. Pour un livre, une étude ou des résultats, on dit **la publication** ou **la parution**.'),
    },
    {
      kind: 'odd', prompt: b('Endings can lie. Three nouns have the same gender: which one is different?', 'Les terminaisons sont parfois trompeuses. Trois noms ont le même genre : lequel est différent ?'),
      rounds: [
        { words: ['image', 'sondage', 'tournage', 'chômage'], why: b('**Une image**. Nouns in -age that come from a verb are masculine: sonder, un sondage.', '**Une image**. Les noms en -age tirés d’un verbe sont masculins : sonder, un sondage.') },
        { words: ['lycée', 'arrivée', 'durée', 'entrée'], why: b('**Un lycée**, like un musée. Arriver, durer, entrer give feminine nouns.', '**Un lycée**, comme un musée. Arriver, durer, entrer donnent des noms féminins.') },
        { words: ['côté', 'santé', 'liberté', 'égalité'], why: b('**Un côté**. Nouns in -té that name a quality or a state are feminine.', '**Un côté**. Les noms en -té qui désignent une qualité ou un état sont féminins.') },
        { words: ['silence', 'absence', 'violence', 'urgence'], why: b('**Un silence**. The other three are feminine, like almost every noun in -ence.', '**Un silence**. Les trois autres sont féminins, comme presque tous les noms en -ence.') },
      ],
      learn: b('Learn the rebels as a team: **un silence, un lycée, un musée, un côté**, and on the other side **une image, une plage, une page**.', 'Retenez les rebelles ensemble : **un silence, un lycée, un musée, un côté**, et en face **une image, une plage, une page**.'),
    },
    {
      kind: 'hunt', look: 'article', prompt: b('Imane’s first article. Find and correct its seven mistakes before it is printed.', 'Le premier article d’Imane. Trouvez et corrigez ses sept erreurs avant l’impression.'),
      text: 'Le Vénus rallume ses projecteurs\n\nTrois ans après [[son]] fermeture, le cinéma Vénus prépare sa réouverture. [[La changement]] de propriétaire a tout accéléré. La [[rénovement]] de la façade est terminée, malgré un [[retardage]] de six mois.\n\nÀ l’intérieur, [[le beauté]] des fauteuils rouges fait oublier l’odeur de peinture. Les voisins, eux, parlent surtout de la [[gentilité]] de l’équipe, qui leur a offert des places.\n\nL’[[ouvrement]] des portes est prévue samedi à 19 heures. Au programme : un film muet, avec un vrai pianiste.',
      errors: [
        { o: ['sa', 'ses', 'leur'], why: b('Nouns in **-ure** are feminine: **sa** fermeture.', 'Les noms en **-ure** sont féminins : **sa** fermeture.') },
        { o: ['Le changement', 'Le change', 'La change'], why: b('Nouns in **-ment** are masculine: **le** changement.', 'Les noms en **-ment** sont masculins : **le** changement.') },
        { o: ['rénovation', 'rénovage', 'rénovure'], why: b('**Rénover** → la **rénovation**, as in innover → l’innovation.', '**Rénover** → la **rénovation**, comme innover → l’innovation.') },
        { o: ['retard', 'retardeur', 'tard'], why: b('**Retarder** → **un retard**, without an ending, as in refuser → un refus.', '**Retarder** → **un retard**, sans terminaison, comme refuser → un refus.') },
        { o: ['la beauté', 'le beau', 'la beautesse'], why: b('Nouns in **-té** made from an adjective are feminine: **la** beauté.', 'Les noms en **-té** tirés d’un adjectif sont féminins : **la** beauté.') },
        { o: ['gentillesse', 'gentilleté', 'gentil'], why: b('**Gentil** → la **gentillesse**.', '**Gentil** → la **gentillesse**.') },
        { o: ['ouverture', 'ouvrage', 'ouvrure'], why: b('**Ouvrir** → l’**ouverture**. Un ouvrage is a piece of work or a book.', '**Ouvrir** → l’**ouverture**. Un ouvrage est un travail ou un livre.') },
      ],
      learn: b('Before a vowel, sa becomes **son**: **son ouverture**. The noun is still feminine, and an adjective shows it: **sa prochaine ouverture**.', 'Devant une voyelle, sa devient **son** : **son ouverture**. Le nom reste féminin, et un adjectif le montre : **sa prochaine ouverture**.'),
    },
    {
      kind: 'rewrite', prompt: b('Turn each piece of news into a headline, starting as shown.', 'Transformez chaque nouvelle en titre, avec le début proposé.'),
      rounds: [
        { from: 'Deux écoles **vont fermer** en juin.', start: 'Fermeture', answers: ['de deux écoles en juin', 'en juin de deux écoles'], why: b('**Fermer** → la fermeture, then **de**.', '**Fermer** → la fermeture, puis **de**.') },
        { from: 'Les loyers **augmentent fortement**.', start: 'Forte', answers: ['augmentation des loyers', 'hausse des loyers', 'montée des loyers'], why: b('Fortement → **forte**, and de + les = **des** loyers.', 'Fortement → **forte**, et de + les = **des** loyers.') },
        { from: 'Le ministre **est parti rapidement**.', start: 'Départ', answers: ['rapide du ministre'], why: b('Rapidement → **rapide**, and de + le = **du** ministre.', 'Rapidement → **rapide**, et de + le = **du** ministre.') },
        { from: 'Le projet est abandonné, car les habitants **ont refusé**.', start: 'Projet abandonné après le', answers: ['refus des habitants'], why: b('**Refuser** → le **refus**.', '**Refuser** → le **refus**.') },
      ],
      learn: b('Pairs worth keeping: **une forte hausse, une légère baisse, une nette amélioration**. These adjectives usually stand before the noun.', 'Des alliances à retenir : **une forte hausse, une légère baisse, une nette amélioration**. L’adjectif se place en général devant le nom.'),
    },
    {
      kind: 'talk', who: 'Valentin, rédacteur en chef', prompt: b('Ten minutes before printing, Valentin tests Imane. Answer for her.', 'Dix minutes avant l’impression, Valentin teste Imane. Répondez à sa place.'),
      scene: b('Valentin runs the paper and hates long headlines.', 'Valentin dirige la rédaction et déteste les titres trop longs.'),
      turns: [
        { them: '« Les loyers ont légèrement baissé » : trop long. Un titre ?' },
        { say: ['Légère baisse des loyers.', 'Léger baisse des loyers.', 'Légère baisse les loyers.'], why: b('**La baisse** is feminine: **légère**. Then **de** + les loyers: **des** loyers.', '**La baisse** est féminin : **légère**. Puis **de** + les loyers : **des** loyers.') },
        { them: 'Et le voleur de la médina, que la police a attrapé hier ?' },
        { say: ['Arrestation du voleur de la médina.', 'Arrêt du voleur de la médina.', 'Arrêtement du voleur de la médina.'], why: b('The police arrest someone: **une arrestation**. Un arrêt is for a bus, or for work.', 'La police arrête quelqu’un : **une arrestation**. Un arrêt concerne un bus ou un travail.') },
        { them: 'Le concert de ce soir est annulé à cause de l’orage.' },
        { say: ['Annulation du concert en raison de l’orage.', 'Annulement du concert en raison de l’orage.', 'Annulage du concert en raison de l’orage.'], why: b('**Annuler** → **l’annulation**, feminine.', '**Annuler** → **l’annulation**, au féminin.') },
        { them: 'Le maire est absent depuis lundi, et personne ne sait pourquoi. Il me faut du mystère.' },
        { say: ['L’étrange absence du maire.', 'L’étrange absentement du maire.', 'L’étrange absent du maire.'], why: b('**Absent** → **l’absence**, as in présent → la présence.', '**Absent** → **l’absence**, comme présent → la présence.') },
        { them: 'Vous êtes prête. Et ma retraite, à la fin du mois, vous la titrez comment ?' },
        { say: ['Départ de Valentin : grande tristesse à la rédaction.', 'Départ de Valentin : grand tristesse à la rédaction.', 'Départ de Valentin : grande tristeur à la rédaction.'], why: b('**Triste** → **la tristesse**, feminine: **grande** tristesse.', '**Triste** → **la tristesse**, au féminin : **grande** tristesse.') },
      ],
      learn: b('A headline often has no article: **Fermeture du pont**. In a sentence, it comes back: **La** fermeture du pont a surpris tout le monde.', 'Un titre se passe souvent d’article : **Fermeture du pont**. Dans une phrase, il revient : **La** fermeture du pont a surpris tout le monde.'),
    },
  ],
  exam: {
    model: 'tef', seconds: 270,
    questions: [
      { task: 'gap', level: 'B2', fr: 'La direction a confirmé ___ de deux usines avant la fin de l’année.', options: ['la fermeture', 'la fermeté', 'la fermentation', 'le fermoir'], point: b('Nouns made from verbs', 'Les noms tirés des verbes'), why: b('**Fermer** → **la fermeture**. La fermeté comes from the adjective ferme, firm.', '**Fermer** → **la fermeture**. La fermeté vient de l’adjectif ferme : solide, qui ne cède pas.') },
      { task: 'same', level: 'B2', fr: '**Comme les prix baissent**, les clients reviennent.', options: ['Grâce à la baisse des prix', 'Malgré la baisse des prix', 'Faute de baisse des prix', 'Avant la baisse des prix'], point: b('From the clause to the noun', 'De la proposition au nom'), why: b('Comme gives the cause, and it is good for the customers: **grâce à** + noun.', 'Comme donne la cause, favorable ici : **grâce à** + nom.') },
      { task: 'gap', level: 'B2', fr: 'Les voyageurs se plaignent de ___ du service.', options: ['la lenteur', 'le lenteur', 'la lentesse', 'la lentille'], point: b('Nouns made from adjectives', 'Les noms tirés des adjectifs'), why: b('**Lent** → **la lenteur**, feminine like la largeur. Une lentille is a lens or a lentil.', '**Lent** → **la lenteur**, féminin comme la largeur. Une lentille est un légume sec ou un verre optique.') },
      { task: 'error', level: 'B2', fr: '[[Le développement]] du quartier [[passe par]] [[le rénovation]] [[des immeubles anciens]].', answer: 2, fix: 'la rénovation', point: b('Gender and endings', 'Le genre et les terminaisons'), why: b('Nouns in **-tion** are feminine: **la** rénovation.', 'Les noms en **-tion** sont féminins : **la** rénovation.') },
      { task: 'gap', level: 'B2', fr: 'La météo annonce une nette ___ des températures pour mardi.', options: ['hausse', 'haussement', 'relèvement', 'réchauffement'], point: b('Gender and endings', 'Le genre et les terminaisons'), why: b('**Une nette** needs a feminine noun: **hausse**. The other three, in -ment, are masculine.', '**Une nette** demande un nom féminin : **hausse**. Les trois autres, en -ment, sont masculins.') },
      { task: 'situation', level: 'B2', fr: 'Un tableau a été volé au musée. Vous écrivez le titre de l’article :', options: ['Vol d’un tableau au musée', 'Volage d’un tableau au musée', 'Vol un tableau au musée', 'Volement d’un tableau au musée'], point: b('Writing a headline', 'Écrire un titre'), why: b('**Voler** → **le vol**, joined to what follows by **de**.', '**Voler** → **le vol**, relié à la suite par **de**.') },
    ],
  },
};

export default drill;
