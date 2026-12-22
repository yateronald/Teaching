// C1 vocabulary, a workshop: politics and public life, around a council vote.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'le-debat',
  memo: {
    title: b('Following a vote, from the campaign to the result', 'Suivre un vote, de la campagne au résultat'),
    body: b(
      '**Before**: a candidate **brigue un mandat** and announces **une mesure phare**, the flagship of the programme. Each side tries to **rallier** the undecided.\n\n**During**: the council debates. A member **dépose une motion** or **un amendement**. Then the council must **trancher**, that is, decide. **Le scrutin** is the vote itself: secret, or by a show of hands (à main levée).\n\n**After**: the text is **adopté** or **rejeté**. Some **s’abstiennent**. Some **font volte-face**, others **campent sur leurs positions**.\n\n**Un clivage** is a lasting divide between two groups: the opposite of **un consensus**.',
      '**Avant** : un candidat **brigue un mandat** et annonce **une mesure phare**, la plus visible de son programme. Chaque camp cherche à **rallier** les indécis.\n\n**Pendant** : le conseil débat. Un élu **dépose une motion** ou **un amendement**. Puis il faut **trancher**, c’est-à-dire décider. **Le scrutin** est le vote lui-même : secret ou à main levée.\n\n**Après** : le texte est **adopté** ou **rejeté**. Certains **s’abstiennent**. D’autres **font volte-face** ou **campent sur leurs positions**.\n\n**Un clivage** est une séparation durable entre deux groupes : le contraire d’**un consensus**.',
    ),
    table: {
      head: [b('Looks like', 'Ça se ressemble'), b('Meaning', 'Sens')],
      rows: [
        ['rallier', b('to win over to a cause', 'gagner à une cause')],
        ['relier', b('to connect two things', 'mettre deux choses en communication')],
        ['railler', b('to mock', 'se moquer de')],
        ['un scrutin', b('a vote, an election', 'un vote, une élection')],
        ['un sondage', b('an opinion poll', 'une enquête d’opinion')],
      ],
    },
    examples: [
      { fr: 'Il faut **trancher** ce soir.', note: b('Cut the knot: decide once and for all.', 'Décider une bonne fois, comme on coupe un nœud.') },
      { fr: 'La gratuité des bus est sa **mesure phare**.', note: b('Un phare is a lighthouse: seen from far away. Some writers add a hyphen: mesure-phare.', 'Un phare se voit de loin. On écrit aussi mesure-phare, avec un trait d’union.') },
      { fr: 'Elle **brigue** un second mandat.', note: b('More formal than être candidate à.', 'Plus soutenu que être candidate à.') },
    ],
  },
  steps: [
    {
      kind: 'rank', prompt: b('Should the market square be closed to cars? Five residents of Fontvive give their opinion. Sort them.', 'Faut-il interdire la place du Marché aux voitures ? Cinq habitants de Fontvive donnent leur avis. Classez-les.'),
      ends: [b('Fully in favour', 'Tout à fait pour'), b('Fully against', 'Tout à fait contre')],
      items: [
        { fr: 'J’y suis entièrement favorable.', tr: 'I am entirely in favour of it.' },
        { fr: 'J’y suis plutôt favorable.', tr: 'I am rather in favour of it.' },
        { fr: 'Je suis partagé.', tr: 'I am in two minds.' },
        { fr: 'J’émets de sérieuses réserves.', tr: 'I have serious reservations.' },
        { fr: 'J’y suis farouchement opposée.', tr: 'I am fiercely opposed to it.' },
      ],
      why: b('**Être partagé**: to hesitate between two opinions. **Émettre des réserves**: to disagree politely, without closing the door.', '**Être partagé** : hésiter entre deux avis. **Émettre des réserves** : désapprouver avec prudence, sans fermer la porte.'),
      learn: b('Favorable **à**, opposé **à**: with a thing already named, use **y**. Le projet ? J’**y** suis favorable. Je m’**y** oppose.', 'Favorable **à**, opposé **à** : pour une chose déjà nommée, employez **y**. Le projet ? J’**y** suis favorable. Je m’**y** oppose.'),
    },
    {
      kind: 'match', frBoth: true, prompt: b('Before you go to the council, learn who and what you will hear about.', 'Avant d’aller au conseil, retenez les mots que vous y entendrez.'),
      pairs: [
        ['un quorum', 'le nombre minimal de présents pour voter'],
        ['un amendement', 'une modification proposée à un texte'],
        ['un tollé', 'une vague de protestations'],
        ['un remaniement', 'un changement de ministres'],
        ['une volte-face', 'un changement d’avis soudain'],
        ['la langue de bois', 'des paroles creuses, pour ne pas répondre'],
        ['un mandat', 'la fonction confiée à un élu pour quelques années'],
      ],
      learn: b('In France, **un projet de loi** comes from the government, **une proposition de loi** from members of Parliament.', 'En France, **un projet de loi** vient du gouvernement, **une proposition de loi** vient des députés ou des sénateurs.'),
    },
    {
      kind: 'cloze', look: 'article', prompt: b('The local paper announces the evening. Choose the right words.', 'Le journal annonce la soirée. Choisissez les bons mots.'),
      text: 'La place du Marché sans voitures ?\n\nFontvive, près de Dijon. Le conseil municipal devra ___ ce soir : faut-il fermer la place aux voitures ? C’est la mesure ___ du programme de la maire, Simone Faber.\n\nL’opposition a déposé une ___ pour demander le report du vote.\n\nCurieusement, le ___ ne passe pas entre la gauche et la droite, mais entre ceux qui ont un garage et ceux qui n’en ont pas.\n\nToute la semaine, chaque camp a tenté de ___ les indécis à sa cause. Le ___ aura lieu à main levée. À deux heures du vote, l’issue reste ___.',
      gaps: [
        { a: 'trancher', o: ['trancher', 'couper', 'découper'], why: b('**Trancher**, with no object: to make a final decision.', '**Trancher**, sans complément : prendre une décision définitive.') },
        { a: 'phare', o: ['phare', 'lampe', 'lumière'], why: b('**Une mesure phare**: the flagship measure.', '**Une mesure phare** : la plus importante, celle que tout le monde voit.') },
        { a: 'motion', o: ['motion', 'mention', 'mission'], why: b('**Déposer une motion**: to put a text to the vote of an assembly.', '**Déposer une motion** : soumettre un texte au vote d’une assemblée.') },
        { a: 'clivage', o: ['clivage', 'virage', 'clavier'], why: b('**Un clivage**: a deep divide between two groups.', '**Un clivage** : une séparation profonde entre deux groupes.') },
        { a: 'rallier', o: ['rallier', 'relier', 'railler'], why: b('**Rallier quelqu’un à sa cause**: to win someone over. Relier is to connect, railler is to mock.', '**Rallier quelqu’un à sa cause** : le gagner à ses idées. Relier, c’est mettre en communication, railler, c’est se moquer.') },
        { a: 'scrutin', o: ['scrutin', 'scrupule', 'script'], why: b('**Le scrutin**: the vote. Un scrupule is a moral doubt.', '**Le scrutin** : le vote. Un scrupule est un doute moral.') },
        { a: 'incertaine', o: ['incertaine', 'inachevée', 'imprécise'], why: b('**L’issue est incertaine**: nobody knows the result.', '**L’issue est incertaine** : personne ne connaît le résultat.') },
      ],
      learn: b('Who leads a town? **Un** or **une maire** in France, **un maire** or **une mairesse** in Québec, **un** or **une bourgmestre** in Belgium and Luxembourg.', 'Qui dirige la commune ? **Un** ou **une maire** en France, **un maire** ou **une mairesse** au Québec, **un** ou **une bourgmestre** en Belgique et au Luxembourg.'),
    },
    {
      kind: 'categorize', prompt: b('Where does each person stand?', 'Dans quel camp est chacun ?'),
      buckets: [b('In favour', 'Pour'), b('Against', 'Contre'), b('Taking no side', 'Sans prendre parti')],
      items: [
        { text: 'plébisciter une mesure', bucket: 0 }, { text: 'cautionner un projet', bucket: 0 }, { text: 'préconiser une réforme', bucket: 0 }, { text: 'se rallier à une proposition', bucket: 0 },
        { text: 'désavouer un ministre', bucket: 1 }, { text: 'fustiger une décision', bucket: 1 }, { text: 'rejeter un amendement', bucket: 1 }, { text: 'faire barrage à un candidat', bucket: 1 },
        { text: 's’abstenir', bucket: 2 }, { text: 'voter blanc', bucket: 2 }, { text: 'réserver son avis', bucket: 2 }, { text: 'ménager la chèvre et le chou', bucket: 2 },
      ],
      explain: b('**Plébisciter**: to approve by a large majority. **Cautionner**: to give your support. **Préconiser**: to recommend. **Désavouer**: to withdraw your support. **Fustiger**: to criticise harshly. **Ménager la chèvre et le chou**: to try to please both sides.', '**Plébisciter** : approuver à une très large majorité. **Cautionner** : apporter son soutien. **Préconiser** : recommander. **Désavouer** : retirer son soutien. **Fustiger** : critiquer durement. **Ménager la chèvre et le chou** : ne vouloir déplaire à personne.'),
      learn: b('**Voter blanc** is to go and vote without choosing anyone. **S’abstenir**, in an election, is not to vote at all.', '**Voter blanc**, c’est aller voter sans choisir personne. **S’abstenir**, lors d’une élection, c’est ne pas voter du tout.'),
    },
    {
      kind: 'flash', seconds: 8, prompt: b('A real answer, or empty words?', 'Réponse claire ou langue de bois ?'), choices: [b('Clear answer', 'Réponse claire'), b('Empty words', 'Langue de bois')],
      items: [
        { fr: 'La piscine fermera du 1er au 15 juillet.', a: 0 },
        { fr: 'Toutes les options sont sur la table.', a: 1, why: b('Translation: we have decided nothing.', 'Traduction : nous n’avons rien décidé.') },
        { fr: 'Nous sommes à l’écoute de toutes les sensibilités.', a: 1, why: b('**Les sensibilités**: here, shades of political opinion. Nobody knows what will be done.', '**Les sensibilités** : ici, les nuances d’opinion. On ne sait toujours pas ce qui sera fait.') },
        { fr: 'Je voterai contre ce budget.', a: 0 },
        { fr: 'Il faut remettre l’humain au cœur du projet.', a: 1, why: b('Who could disagree? A sentence nobody can refuse says nothing.', 'Qui dirait le contraire ? Une phrase que personne ne peut refuser ne dit rien.') },
        { fr: 'La taxe augmentera de 2 % en janvier.', a: 0 },
        { fr: 'Nous y travaillons dans un esprit constructif.', a: 1 },
        { fr: 'Le pont ne sera pas réparé cette année.', a: 0 },
        { fr: 'Le moment venu, chacun prendra ses responsabilités.', a: 1, why: b('Who, when, and to do what? Three questions without an answer.', 'Qui, quand, et pour faire quoi ? Trois questions sans réponse.') },
        { fr: 'Je démissionne ce soir.', a: 0 },
        { fr: 'C’est un signal fort envoyé à nos concitoyens.', a: 1 },
      ],
      learn: b('Against **la langue de bois**, ask for a fact: « À quelle date ? », « Combien ? », « Oui ou non ? » An answer with a number is hard to blur.', 'Contre **la langue de bois**, demandez un fait : « À quelle date ? », « Combien ? », « Oui ou non ? » Un chiffre laisse peu de place au flou.'),
    },
    {
      kind: 'talk', who: 'Fernand Soulier', prompt: b('The debate begins. Simone Faber defends her project: speak for her.', 'Le débat commence. Simone Faber défend son projet : parlez à sa place.'),
      scene: b('Fernand Soulier leads the opposition. Stay firm and courteous.', 'Fernand Soulier dirige l’opposition. Restez ferme et courtoise.'),
      turns: [
        { them: 'Votre place sans voitures va tuer nos commerces !' },
        { say: ['Je comprends votre crainte, mais les chiffres la démentent.', 'Je comprends votre crainte, mais les chiffres la mentent.', 'Je comprends votre crainte, mais les chiffres la démettent.'], why: b('**Démentir**: to prove that something is false. Mentir takes no direct object, démettre is to remove someone from a post.', '**Démentir** : montrer qu’une chose est fausse. Mentir n’a pas de complément direct, démettre, c’est retirer à quelqu’un son poste.') },
        { them: 'Quels chiffres ? Ceux de vos amis ?' },
        { say: ['Ceux du sondage que votre parti a commandé.', 'Ceux du scrutin que votre parti a commandé.', 'Ceux du mandat que votre parti a commandé.'], why: b('**Un sondage** asks people their opinion. Un scrutin is a real vote.', '**Un sondage** demande leur avis aux gens. Un scrutin est un véritable vote.') },
        { them: 'L’an dernier, vous défendiez pourtant le parking !' },
        { say: ['C’est vrai. J’ai changé d’avis, et je l’assume.', 'C’est vrai. J’ai changé d’avis, et je l’assomme.', 'C’est vrai. J’ai changé d’avis, et je l’assigne.'], why: b('**Assumer**: to accept something fully. Assommer is to knock out or bore, assigner is to allot, or to summon to court.', '**Assumer** : accepter pleinement ce qu’on a fait. Assommer, c’est étourdir ou ennuyer, assigner, c’est attribuer ou convoquer en justice.') },
        { them: 'Renoncez à ce projet, et mon groupe votera votre budget.' },
        { say: ['Non merci. Sur ce point, je campe sur mes positions.', 'Non merci. Sur ce point, je loge sur mes positions.', 'Non merci. Sur ce point, je plante sur mes positions.'], why: b('**Camper sur ses positions**: to refuse to give way.', '**Camper sur ses positions** : refuser de céder.') },
        { them: 'Et si les habitants vous donnent tort aux élections ?' },
        { say: ['Alors, je respecterai le verdict des urnes.', 'Alors, je respecterai le verdict des ondes.', 'Alors, je respecterai le verdict des affiches.'], why: b('**Les urnes** (the ballot boxes): the result of the vote.', '**Les urnes** reçoivent les bulletins : leur verdict est le résultat du vote.') },
      ],
      learn: b('To contradict without offending, give a little first: **Certes…, mais…**, **Je comprends votre crainte, mais…**, **Je vous l’accorde. Cependant…**', 'Pour contredire sans blesser, accordez d’abord un peu : **Certes…, mais…**, **Je comprends votre crainte, mais…**, **Je vous l’accorde. Cependant…**'),
    },
    {
      kind: 'order', prompt: b('Midnight: the result at last. Rebuild the headline. One word is not needed.', 'Minuit : le résultat, enfin. Reconstruisez la phrase du journal. Un mot est en trop.'),
      words: ['La motion', 'a été', 'rejetée', 'à', 'deux', 'voix', 'près'], extra: ['proche'], alt: [['à', 'deux', 'voix', 'près', 'La motion', 'a été', 'rejetée'], ['La motion', 'à', 'deux', 'voix', 'près', 'a été', 'rejetée'], ['La motion', 'a été', 'à', 'deux', 'voix', 'près', 'rejetée']], tr: 'The motion was rejected by just two votes.',
      explain: b('**À deux voix près**: the difference was only two votes. The opposition’s motion fails, so the council can vote on the project.', '**À deux voix près** : l’écart n’est que de deux voix. La motion de l’opposition échoue, le conseil peut donc se prononcer sur le projet.'),
      learn: b('**À + a number + près** measures how close you were: à une minute **près**, à un euro **près**. **Près** never changes.', '**À + un nombre + près** mesure un petit écart : à une minute **près**, à un euro **près**. **Près** ne change jamais.'),
    },
    {
      kind: 'rewrite', prompt: b('Write it like a political journalist. The first letters are given.', 'Écrivez comme un journaliste politique. Les premières lettres sont données.'),
      rounds: [
        { from: 'La maire **est candidate à** un second mandat. (bri…)', start: 'La maire', answers: ['brigue un second mandat'], why: b('**Briguer** un mandat, un poste: to seek it with ambition.', '**Briguer** un mandat, un poste : chercher à l’obtenir avec ambition.') },
        { from: 'Trois élus **n’ont voté ni pour ni contre**. (abs…)', start: 'Trois élus se sont', answers: ['abstenus', 'abstenus de voter'], why: b('**S’abstenir**, then **l’abstention**. With se, the participle agrees here: ils se sont abstenu**s**.', '**S’abstenir** donne **l’abstention**. Le participe s’accorde ici avec le sujet : ils se sont abstenu**s**.') },
        { from: 'Le lendemain, M. Soulier a **changé brusquement d’avis**. (volte-…)', start: 'Le lendemain, M. Soulier a', answers: ['fait volte-face', 'fait une volte-face', 'opéré une volte-face'], why: b('**Faire volte-face**, with no article: to turn round completely.', '**Faire volte-face**, le plus souvent sans article : se retourner complètement.') },
        { from: 'Le président **met fin au mandat des députés avant la date prévue**. (dis… l’As…)', start: 'Le président', answers: ['dissout l’Assemblée', 'dissout l’Assemblée nationale'], why: b('**Dissoudre**, il **dissout**: the noun is **la dissolution**.', '**Dissoudre**, il **dissout** : le nom est **la dissolution**.') },
      ],
      learn: b('The life of **un mandat**: you **brigue** it, you **exerce** it, you may seek **un second mandat**, and it **arrive à échéance**.', 'La vie d’**un mandat** : on le **brigue**, on l’**exerce**, on en demande parfois **un second**, puis il **arrive à échéance**.'),
    },
  ],
  exam: {
    model: 'tef', seconds: 270,
    questions: [
      { task: 'gap', level: 'C1', fr: 'Aucun candidat n’ayant obtenu la majorité absolue, un second ___ aura lieu dimanche.', options: ['tour', 'trajet', 'passage', 'voyage'], point: b('Elections', 'Les élections'), why: b('**Le second tour**: the second round of an election.', '**Le second tour** : la deuxième étape de l’élection, entre les candidats arrivés en tête.') },
      { task: 'same', level: 'C1', fr: 'Devant la colère des habitants, le maire a **fait machine arrière**.', options: ['renoncé à son projet', 'accéléré les travaux', 'haussé le ton', 'quitté la réunion'], point: b('Changing one’s mind', 'Changer d’avis'), why: b('**Faire machine arrière**: to go back on a decision.', '**Faire machine arrière** : revenir sur une décision.') },
      { task: 'gap', level: 'C1', fr: 'Seuls neuf élus sur vingt-sept sont là : faute de ___, le conseil ne peut pas délibérer.', options: ['quorum', 'mandat', 'scrutin', 'forum'], point: b('The life of an assembly', 'La vie d’une assemblée'), why: b('Too few members are present: there is no **quorum**.', 'Trop peu d’élus sont présents : le **quorum** n’est pas atteint.') },
      { task: 'error', level: 'C1', fr: '[[En une semaine,]] [[la candidate a relié]] [[plusieurs syndicats]] [[à sa cause]].', answer: 1, fix: 'la candidate a rallié', point: b('Words that look alike', 'Les mots qui se ressemblent'), why: b('**Rallier** quelqu’un à sa cause. Relier connects two places or two ideas.', '**Rallier** quelqu’un à sa cause. On relie deux lieux ou deux idées.') },
      { task: 'same', level: 'C1', fr: 'Interrogée sur les impôts, la ministre **s’est bien gardée de** donner un chiffre.', options: ['a évité de', 'a oublié de', 'a accepté de', 's’est dépêchée de'], point: b('What a politician does not say', 'Ce que l’on ne dit pas'), why: b('**Se garder de** + infinitive: to be careful not to.', '**Se garder de** + infinitif : prendre soin de ne pas faire.') },
      { task: 'situation', level: 'C1', fr: 'Dans un débat, votre adversaire vous interrompt sans cesse. Vous lui dites, avec courtoisie :', options: ['Permettez-moi d’aller au bout de mon propos.', 'Permettez-moi de vous couper la parole.', 'Allez-vous enfin vous taire ?', 'Je vous en prie, prenez donc ma place.'], point: b('Speaking in a debate', 'Prendre la parole'), why: b('**Aller au bout de son propos**: to finish what you are saying. The third answer is rude.', '**Aller au bout de son propos** : finir ce que l’on dit. La troisième réponse est impolie.') },
    ],
  },
};

export default drill;
