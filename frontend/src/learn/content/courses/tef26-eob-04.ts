import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, hear, lesson, mc, ord, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Master TEF Expression Orale Section B at B2 level on workplace training, mentoring, coworking, and career transitions. In this 10-minute persuasion task, you pitch an offer from a document to a skeptical friend using tu, without ever reading the ad aloud verbatim. Learn to hook your friend in 60 seconds, validate imposter syndrome and time-crunch fears, and resolve doubts with realistic, low-risk next steps.',
    'Maîtrisez la section B de l’expression orale du TEF au niveau B2 autour de la formation, du mentorat, du cotravail et de la réorientation professionnelle. Pendant cette épreuve de 10 minutes, vous présentez un document à un ami sceptique en le tutoyant, sans jamais lire l’annonce mot à mot. Apprenez à capter son intérêt en 60 secondes, à désamorcer le syndrome de l’imposteur et le manque de temps, puis à proposer un essai concret sans risque.',
  ),
  outcomes: [
    b('Deliver a personalized 60-second opening pitch in tu without reading the ad verbatim', 'Lancer une accroche personnalisée de 60 secondes en tutoiement sans réciter le document'),
    b('Reframe imposter feelings and fear of career failure with B2 empathy and logic', 'Recadrer la peur de l’échec et le syndrome de l’imposteur avec empathie et méthode B2'),
    b('Counter scheduling and workload objections using flexible trials and peer support', 'Répondre aux objections de temps et de charge mentale grâce aux formules d’essai souples'),
    b('Guide a multi-turn persuasion role-play from hesitation to a concrete shared commitment', 'Mener un dialogue argumenté en plusieurs tours jusqu’à une solution réaliste acceptée par l’ami'),
  ],
};

const DOC_AD_MENTORAT: Doc = {
  look: 'ad',
  title: b('Annonce : Programme Relais Pro Montréal', 'Annonce : Programme Relais Pro Montréal'),
  text: 'PROGRAMME RELAIS PRO MONTRÉAL\nMentorat croisé et ateliers du soir pour professionnels en réflexion\n• Deux heures toutes les deux semaines, de 18 h 30 à 20 h 30 (en ligne ou centre-ville)\n• Gratuit sur dossier simple : pas de CV parfait exigé, motivation prioritaire\n• Binôme avec un mentor du secteur visé + atelier de prise de parole.',
};

const DOC_PAGE_COACHING_IA: Doc = {
  look: 'page',
  title: b('Portail formation : Carrefour des Métiers Lyon', 'Portail formation : Carrefour des Métiers Lyon'),
  text: 'ATELIER PRATIQUE : OUTILS NUMÉRIQUES ET IA AU QUOTIDIEN\nSamedi matin (9 h - 12 h 30) - Quatre séances progressives\nGroupes par niveau réel : grand débutant, intermédiaire ou avancé.\nFinancement CPF possible ou tarif solidaire pour les salariés en transition.\nAttestation pratique délivrée sans examen final stressant.',
};

const DOC_ARTICLE_RECONVERSION: Doc = {
  look: 'article',
  title: b('Brève carrière : Le co-développement après 35 ans', 'Brève carrière : Le co-développement après 35 ans'),
  source: b('Journal Écho Travail', 'Journal Écho Travail'),
  text: 'SE RÉORIENTER SANS TOUT PLAQUER DU JOUR AU LENDEMAIN\nContrairement aux idées reçues, huit professionnels sur dix qui changent de métier testent d’abord un micro-projet en parallèle de leur poste actuel. Les ateliers de co-développement en petit groupe réduisent l’isolement et permettent de vérifier ses compétences avant toute démission.',
};

const DOC_AD_COWORKING_LAB: Doc = {
  look: 'ad',
  title: b('Offre découverte : L’Atelier Partagé Québec', 'Offre découverte : L’Atelier Partagé Québec'),
  text: 'L’ATELIER PARTAGÉ - QUARTIER SAINT-ROCH, QUÉBEC\nEspace de cotravail calme, café inclus et midis-conférences carrière\n• Première semaine d’essai entièrement offerte et sans engagement\n• Relecture de CV et simulation d’entretien entre pairs le jeudi à midi\n• Abonnement souple à la carte (4 jours par mois) pour les indépendants ou salariés en télétravail.',
};

const DOC_EXAM_BILAN_COMPETENCES: Doc = {
  look: 'ad',
  title: b('Annonce type TEF : Cap Compétences & Mentorat', 'Annonce type TEF : Cap Compétences & Mentorat'),
  text: 'PARCOURS CAP COMPÉTENCES & MENTORAT (BORDEAUX / EN LIGNE)\nSix semaines en soirée (mardi 19 h - 20 h 30) pour clarifier votre projet professionnel.\n• Bilan personnalisé + jumelage avec un professionnel expérimenté de votre domaine\n• Petit groupe de huit participants maximum, ambiance bienveillante\n• Tarif réduit pour demandeurs d’emploi et prise en charge partielle entreprise.\nRéunion d’information gratuite sans obligation d’inscription.',
};

const C = 'tef26-eob-04';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-eob-04-l1-60s-career-hook', 'tef26-eob-04-l1-accroche-60s-formation-mentorat'],
    b('The 60-second career hook without reading the ad', 'L’accroche en 60 secondes sans lire l’annonce'),
    b('Master the 10-minute TEF Section B format and translate a mentoring ad into personal benefits for your friend.', 'Maîtriser le format de 10 minutes en section B et transformer une annonce de mentorat en bénéfices personnels pour un ami.'),
    [
      b('Understand the 10-minute TEF Section B friend-persuasion rules and informal tu register', 'Comprendre les règles de la section B (10 minutes, tutoiement, ami sceptique)'),
      b('Synthesize key offer details into a natural 60-second hook tailored to your friend', 'Résumer les atouts d’une annonce en une accroche naturelle de 60 secondes adaptée à votre ami'),
      b('Avoid the fatal B2 trap of reading bullet points aloud word for word', 'Éviter le piège B2 consistant à réciter les puces du document mot à mot'),
    ],
    12,
    [
      exam(
        b('TEF Speaking Section B: 10-Minute Friend Persuasion', 'TEF Expression Orale Section B : convaincre un ami en 10 minutes'),
        b(
          'In **Section B**, you have **no advance prep time** beyond scanning a short ad or article for a few seconds. You play a **close friend** using **tu** and must convince the examiner (playing a skeptical friend) to try the program, workshop, or club. Never read the text aloud verbatim: **hook your friend personally in 45-60 seconds**, state the core offer in your own words, and invite their reaction.',
          'En **section B**, vous parcourez brièvement un document puis vous échangez pendant **10 minutes** en **tutoyant** l’examinateur, qui joue un ami réticent. Règle absolue : ne lisez jamais l’annonce mot à mot. Résumez l’offre avec vos propres mots en **45 à 60 secondes**, reliez-la directement à ce que vit votre ami et demandez-lui ce qu’il en pense.',
        ),
      ),
      card(
        b('The 3-part B2 opening hook for career offers', 'L’accroche B2 en 3 temps pour une offre carrière'),
        b(
          'Instead of reciting dates and bullet points right away, connect the offer to your friend’s recent frustration:',
          'Au lieu d’énumérer les lignes de l’affiche, reliez tout de suite le programme au quotidien de votre ami :',
        ),
        {
          ex: [
            ['Dis donc, tu me disais justement la semaine dernière que tu voulais évoluer au boulot.', b('Hey, you were just telling me last week that you wanted to move forward at work.', 'Rappelle un besoin réel de l’ami avant de parler du programme.')],
            ['Je suis tombé sur un programme de mentorat super souple, deux heures tous les quinze jours.', b('I came across a super flexible mentoring program, two hours every two weeks.', 'Reformule l’offre simplement sans lire le titre officiel.')],
            ['Ce qui est top, c’est que tu n’as même pas besoin d’un CV parfait pour postuler.', b('What is great is that you do not even need a perfect resume to apply.', 'Met en avant le bénéfice rassurant adapté à ses doutes.')],
          ],
        },
      ),
      flash(
        b('Key B2 phrases for pitching career programs', 'Tournures B2 pour présenter une offre pro'),
        [
          ['tomber sur une annonce', b('to come across a listing / program', 'découvrir une offre par hasard et vouloir la partager')],
          ['en parler avec du recul', b('to talk about it with perspective', 'prendre de la distance pour mieux réfléchir')],
          ['un programme sur mesure', b('a tailored program', 'un accompagnement adapté au profil de chacun')],
          ['sans engagement', b('with no strings attached', 'possibilité d’arrêter librement sans obligation')],
          ['ce qui est rassurant, c’est que…', b('what is reassuring is that…', 'connecteur efficace pour lever une inquiétude')],
          ['tu ne risques rien à regarder', b('you lose nothing by checking it out', 'formule amicale pour proposer un premier pas')],
        ],
      ),
      doc(
        DOC_AD_MENTORAT,
        b('Your friend Camille feels stuck in her job and fears her resume looks messy. Which 60-second opening pitch best follows TEF Section B rules?', 'Votre amie Camille stagne dans son poste et trouve son CV brouillon. Quelle accroche respecte le mieux les règles de la section B ?'),
        [
          b('Écoute Camille, comme tu veux changer d’air au travail, j’ai repéré un mentorat du soir de deux heures tous les quinze jours où la motivation compte plus que le CV.', 'Écoute Camille, comme tu veux changer d’air au travail, j’ai repéré un mentorat du soir de deux heures tous les quinze jours où la motivation compte plus que le CV.'),
          b('Bonjour Camille, je vais te lire l’annonce : Programme Relais Pro Montréal, mentorat croisé et ateliers du soir, deux heures toutes les deux semaines.', 'Bonjour Camille, je vais te lire l’annonce : Programme Relais Pro Montréal, mentorat croisé et ateliers du soir, deux heures toutes les deux semaines.'),
          b('Excuse-moi Camille, vous devriez envoyer votre candidature au Programme Relais Pro Montréal parce que c’est gratuit sur dossier simple.', 'Excuse-moi Camille, vous devriez envoyer votre candidature au Programme Relais Pro Montréal parce que c’est gratuit sur dossier simple.'),
          b('Tu sais, il faut absolument que tu t’inscrives ce soir sinon tu vas rater ta carrière pour toujours.', 'Tu sais, il faut absolument que tu t’inscrives ce soir sinon tu vas rater ta carrière pour toujours.'),
        ],
        {
          timer: 40,
          explain: b('Option 1 paraphrases in natural tu, links directly to Camille’s goal, and highlights the reassuring « pas de CV parfait exigé » benefit without reading aloud.', 'La première réponse tutoie naturellement, évite la lecture mot à mot et cible la peur du CV imparfait.'),
        },
      ),
      hear(
        'Franchement, je ne sais pas trop, j’ai l’impression que ces programmes de mentorat sont réservés aux gens qui ont déjà un super réseau et beaucoup d’expérience.',
        b('What exact objection did your friend just raise?', 'Quelle objection précise votre ami vient-il de formuler ?'),
        [
          b('He feels underqualified and thinks mentoring is only for well-connected insiders.', 'Il craint de ne pas être au niveau et pense que le mentorat est réservé aux gens déjà très bien placés.'),
          b('He thinks the program fee is far too expensive for his current budget.', 'Il trouve que le tarif d’inscription dépasse largement son budget actuel.'),
          b('He cannot commute to downtown Montréal because he works night shifts.', 'Il ne peut pas se déplacer au centre-ville à cause de ses horaires de nuit.'),
          b('He already has two mentors and prefers working completely alone.', 'Il a déjà deux mentors et préfère travailler entièrement seul.'),
        ],
        {
          voice: 'm',
          timer: 30,
          explain: b('Listen for « réservés aux gens qui ont déjà un super réseau et beaucoup d’expérience »: that is an imposter/qualification doubt, not price or transport.', 'Il exprime un doute sur son niveau légitime et son réseau, pas un problème de prix ou de transport.'),
        },
      ),
      mc(
        P.best,
        [
          b('Justement, l’annonce précise qu’ils regardent surtout la motivation, pas le CV parfait.', 'Justement, l’annonce précise qu’ils regardent surtout la motivation, pas le CV parfait.'),
          b('Tu as tort de penser ça, c’est écrit noir sur blanc sur la feuille que tu dois lire.', 'Tu as tort de penser ça, c’est écrit noir sur blanc sur la feuille que tu dois lire.'),
          b('Vous trouverez sûrement un réseau si vous payez le tarif normal dès demain.', 'Vous trouverez sûrement un réseau si vous payez le tarif normal dès demain.'),
          b('De toute façon, si tu n’essayes pas, tu n’auras jamais aucun réseau professionnel.', 'De toute façon, si tu n’essayes pas, tu n’auras jamais aucun réseau professionnel.'),
        ],
        {
          fr: 'Comment rebondir avec tact quand ton ami dit que le mentorat n’est pas fait pour son profil ?',
          explain: b('« Justement… » validates and immediately pivots to the factual reassurance (« motivation prioritaire ») in warm tu.', '« Justement… » permet de rebondir en douceur sur un fait rassurant du document en gardant le tutoiement.'),
        },
      ),
      pairs(
        P.match,
        [
          ['faire le point sur sa carrière', b('to take stock of one’s career', 'réfléchir posément à son parcours et ses envies')],
          ['être jumelé avec un mentor', b('to be paired with a mentor', 'former un binôme avec une personne expérimentée')],
          ['avoir du mal à se lancer', b('to struggle to get started', 'hésiter avant de passer à l’action')],
          ['sur dossier simple', b('via a simple application', 'sans démarches lourdes ni tests complexes')],
          ['élargir son réseau', b('to broaden one’s network', 'rencontrer de nouveaux contacts professionnels')],
        ],
      ),
      gap(
        P.completeText,
        'Écoute, comme tu veux changer de poste, je suis ___ sur un mentorat très souple. Ce qui est ___ , c’est que tu avances ___ pression et sans CV parfait.',
        [['tombé'], ['rassurant'], ['sans']],
        {
          choices: [
            ['tombé', 'monté', 'oublié'],
            ['rassurant', 'exigeant', 'risqué'],
            ['sans', 'contre', 'malgré'],
          ],
          explain: b('« Je suis tombé sur » (I came across), « ce qui est rassurant, c’est que » (what is reassuring), and « sans pression ».', 'Tournures naturelles : « je suis tombé sur », « ce qui est rassurant, c’est que » et « sans pression ».'),
        },
      ),
      ord(
        P.order,
        'Justement , ce mentorat accueille les profils en transition sans exiger de parcours parfait .',
        {
          tr: b('Actually, this mentoring program welcomes people in career transition without requiring a perfect background.', 'Justement, ce mentorat accueille les profils en transition sans exiger de parcours parfait.'),
          extra: ['jamais'],
          explain: b('Start with connector « Justement , », then subject « ce mentorat », verb « accueille », and condition « sans exiger… ».', 'Commencez par « Justement , », puis le sujet « ce mentorat », le verbe « accueille » et le complément final.'),
        },
      ),
      conj(
        'convaincre',
        b('Present tense (key irregular stem in B2 persuasion: -c / -qu-)', 'Présent (verbe clé en B2 : attention au radical en -qu-)'),
        [
          ['je', 'convaincs'],
          ['tu', 'convaincs'],
          ['il / elle', 'convainc'],
          ['nous', 'convainquons'],
          ['vous', 'convainquez'],
          ['ils / elles', 'convainquent'],
        ],
        {
          given: [0, 3],
          explain: b('Singular ends in -cs / -c (je convaincs, il convainc); plural shifts to -qu- (nous convainquons, ils convainquent).', 'Au singulier -cs / -cs / -c ; au pluriel le radical prend -qu- : convainquons, convainquez, convainquent.'),
        },
      ),
      say(
        'Écoute, comme tu penses souvent à changer de voie, je suis tombé sur un mentorat super accessible qui ne demande pas un parcours parfait, juste ta motivation.',
        b('Listen, since you often think about changing paths, I came across a really approachable mentoring program that does not require a perfect track record, just your motivation.', 'Écoute, comme tu penses souvent à changer de voie, je suis tombé sur un mentorat super accessible qui ne demande pas un parcours parfait, juste ta motivation.'),
        { tip: b('Deliver this smoothly in one friendly breath, stressing "super accessible" and "juste ta motivation".', 'Parlez avec chaleur à un ami, sans ton scolaire ni récitation rapide.') },
      ),
    ],
    [
      b('Never read a Section B ad verbatim: summarize benefits in your own words within 45-60 seconds.', 'Ne lisez jamais l’annonce mot à mot : reformulez les avantages personnels en 45 à 60 secondes.'),
      b('Anchor your opening to a real need your friend has (« Comme tu me disais la semaine dernière… »).', 'Ancrez votre ouverture sur une situation concrète de votre ami (« Comme tu me disais… »).'),
      b('Keep informal tu throughout Section B while staying respectful and persuasive.', 'Maintenez le tutoiement du début à la fin tout en gardant un registre B2 structuré.'),
    ],
    [
      ['tomber sur une offre', b('to stumble across an offer', 'découvrir par hasard une proposition intéressante')],
      ['le mentorat croisé', b('peer or cross-sector mentoring', 'accompagnement mutuel entre professionnels')],
      ['faire le point', b('to take stock / pause and review', 'évaluer sa situation avec clarté')],
      ['sans engagement', b('no obligation / no lock-in', 'possibilité d’essayer puis d’arrêter librement')],
      ['douter de soi', b('to doubt oneself', 'manquer de confiance dans ses capacités')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-eob-04-l2-imposter-syndrome-fear', 'tef26-eob-04-l2-syndrome-imposteur-et-peur-echec'],
    b('Overcoming imposter syndrome & fear of failure', 'Désamorcer le syndrome de l’imposteur et la peur d’échouer'),
    b('Address a friend’s doubts about being "too old" or "not tech-savvy enough" using Acknowledge-Reframe-Resolve.', 'Répondre à la peur de ne pas être au niveau ou d’être trop âgé grâce à la méthode Reconnaître-Recadrer-Résoudre.'),
    [
      b('Spot why brushing off a friend’s fear loses persuasion points at B2', 'Comprendre pourquoi nier la peur de l’ami fait perdre des points au TEF B2'),
      b('Use the 3-step Acknowledge-Reframe-Resolve sequence naturally on career anxiety', 'Enchaîner Reconnaître, Recadrer et Résoudre face à la crainte d’échouer'),
      b('Contrast supportive framing with pushy or dismissive replies', 'Distinguer une reformulation empathique d’une réponse brusque ou moralisatrice'),
    ],
    12,
    [
      trap(
        b('B2 Exam Trap: Dismissing your friend’s insecurity', 'Piège B2 : balayer les craintes de votre ami d’un revers de main'),
        b(
          'When the examiner says *"Je suis trop nul en informatique"* or *"À mon âge, c’est ridicule de reprendre une formation"*, weak candidates reply *"Mais non, arrête, c’est facile !"* That sounds dismissive and stops dialogue. At B2+, **always validate the emotion first** before introducing reassuring evidence.',
          'Quand l’examinateur lance *"Je suis trop nul en informatique"* ou *"À mon âge, c’est ridicule de reprendre une formation"*, dire *"Mais non, c’est super facile !"* coupe la discussion. Au niveau B2+, **validez toujours son ressenti d’abord**, puis recadrez avec un fait concret.',
        ),
      ),
      tip(
        b('Acknowledge -> Reframe -> Resolve on self-doubt', 'Reconnaître -> Recadrer -> Résoudre face au doute'),
        b(
          'Use this three-beat B2 structure every time your friend doubts their skills: **1. Acknowledge**: *Je comprends que ça t’intimide…* **2. Reframe**: *En réalité, les groupes sont justement faits par niveau…* **3. Resolve**: *Au pire, tu viens juste à la première séance pour voir l’ambiance.*',
          'Appliquez ce rythme en trois temps dès qu’un ami doute de ses compétences : **1. Reconnaître** : *Je comprends que ça t’intimide…* **2. Recadrer** : *En fait, les groupes sont justement classés par niveau…* **3. Résoudre** : *Au pire, tu viens à la première séance juste pour observer.*',
        ),
      ),
      flash(
        b('Empathy & reframing expressions for self-doubt', 'Expressions d’empathie et de recadrage'),
        [
          ['le syndrome de l’imposteur', b('imposter syndrome', 'sentiment infondé de ne pas mériter sa place')],
          ['être intimidé(e) par…', b('to feel intimidated by…', 'avoir une appréhension face à quelque chose de nouveau')],
          ['c’est tout à fait normal de…', b('it is completely normal to…', 'formule de validation chaleureuse')],
          ['en réalité, c’est l’inverse', b('in reality, it is the opposite', 'pivot logique pour renverser une idée reçue')],
          ['il n’y a aucun examen piégeux', b('there is no tricky test', 'rassure sur l’absence d’évaluation stressante')],
          ['à ton rythme', b('at your own pace', 'sans pression ni comparaison avec les autres')],
        ],
      ),
      doc(
        DOC_PAGE_COACHING_IA,
        b('Your friend Luc is scared of feeling lost because he barely uses modern AI tools. Which detail from the Lyon workshop best reassures him?', 'Votre ami Luc craint d’être complètement perdu parce qu’il connaît mal les outils d’IA. Quel élément de l’annonce répond le mieux à sa peur ?'),
        [
          b('Participants are split by real skill level starting at true beginner, with no stressful final exam.', 'Les participants sont répartis par niveau réel dès grand débutant, sans examen final stressant.'),
          b('The workshop meets on Saturday mornings for four consecutive three-and-a-half-hour sessions.', 'L’atelier a lieu le samedi matin pendant quatre séances de trois heures et demie.'),
          b('It takes place at Carrefour des Métiers in Lyon.', 'L’atelier se déroule au Carrefour des Métiers à Lyon.'),
          b('Salaried workers in transition can use CPF funding.', 'Les salariés en transition peuvent mobiliser leur CPF.'),
        ],
        {
          timer: 40,
          explain: b('Level grouping (« grand débutant ») and « sans examen final stressant » directly neutralize his fear of being out of his depth.', 'Les groupes « grand débutant » et l’absence d’examen final lèvent directement la peur d’être dépassé.'),
        },
      ),
      hear(
        'Honnêtement, à quarante-deux ans, j’ai peur de me retrouver dans une salle avec des jeunes de vingt ans qui maîtrisent déjà tout et de passer pour un idiot.',
        b('Which reply follows Acknowledge -> Reframe -> Resolve best?', 'Quelle réponse suit le mieux Reconnaître -> Recadrer -> Résoudre ?'),
        [
          b('Je comprends vraiment cette crainte, mais c’est un atelier pour adultes en transition avec groupe grand débutant, et au pire on fait la première séance ensemble.', 'Je comprends vraiment cette crainte, mais c’est un atelier pour adultes en transition avec groupe grand débutant, et au pire on fait la première séance ensemble.'),
          b('Franchement à quarante-deux ans tu exagères, personne ne regarde ton âge aujourd’hui.', 'Franchement à quarante-deux ans tu exagères, personne ne regarde ton âge aujourd’hui.'),
          b('C’est dommage, parce que l’IA va remplacer tout le monde si tu ne suis pas ce cours.', 'C’est dommage, parce que l’IA va remplacer tout le monde si tu ne suis pas ce cours.'),
          b('Non, le cours coûte cher seulement si vous n’avez pas de CPF disponible.', 'Non, le cours coûte cher seulement si vous n’avez pas de CPF disponible.'),
        ],
        {
          voice: 'm2',
          timer: 35,
          explain: b('Acknowledges his fear warmly, reframes with beginner-only adult groups, and offers a shared low-risk step.', 'Valide son appréhension, recadre avec le groupe grand débutant pour salariés en transition et propose d’y aller ensemble.'),
        },
      ),
      mc(
        P.best,
        [
          b('C’est normal d’appréhender un nouveau domaine, d’autant plus qu’on n’a jamais pratiqué à l’école.', 'C’est normal d’appréhender un nouveau domaine, d’autant plus qu’on n’a jamais pratiqué à l’école.'),
          b('Tu as complètement tort d’avoir peur, c’est vraiment enfantin comme logiciel.', 'Tu as complètement tort d’avoir peur, c’est vraiment enfantin comme logiciel.'),
          b('Si tu refuses encore, je ne vais plus te parler de mes bons plans carrière.', 'Si tu refuses encore, je ne vais plus te parler de mes bons plans carrière.'),
          b('Il faut que tu oublies tes émotions et que tu signes immédiatement.', 'Il faut que tu oublies tes émotions et que tu signes immédiatement.'),
        ],
        {
          fr: 'Quelle phrase valide l’émotion de votre ami avec naturel avant de recadrer ?',
          explain: b('« C’est normal d’appréhender… d’autant plus que… » lowers defenses without judging or lecturing.', '« C’est normal d’appréhender… d’autant plus que… » désamorce la défense sans juger.'),
        },
      ),
      sort(
        b('Sort each reply into Empathetic B2 Persuasion vs Dismissive / Counterproductive.', 'Classez chaque réplique : Persuasion empathique B2 ou Réponse brusque à éviter.'),
        [b('Empathetic B2 persuasion', 'Persuasion empathique B2'), b('Dismissive / risky reply', 'Réponse brusque / à éviter')],
        [
          ['Je comprends que ça t’intimide un peu, moi aussi j’hésiterais seul.', 0],
          ['Arrête de te plaindre, tout le monde sait se servir de ces outils !', 1],
          ['Ce qui rassure, c’est qu’il y a un groupe débutant sans aucun examen.', 0],
          ['Si tu ne t’inscris pas maintenant, tu vas rester bloqué toute ta vie.', 1],
          ['On peut commencer par la séance découverte et voir comment tu te sens.', 0],
          ['C’est ridicule de douter à ton âge.', 1],
        ],
      ),
      gap(
        P.completeText,
        'Je ___ tout à fait que tu aies peur d’être perdu, ___ justement ils forment des groupes de niveau ___ .',
        [['comprends'], ['mais'], ['débutant']],
        {
          choices: [
            ['comprends', 'refuse', 'prouve'],
            ['mais', 'car', 'donc'],
            ['débutant', 'expert', 'final'],
          ],
          explain: b('Acknowledge (« Je comprends… ») + Reframe contrast (« mais justement… ») + specific fact (« niveau débutant »).', 'Enchaînement Reconnaître (« Je comprends… ») puis Recadrer (« mais justement… niveau débutant »).'),
        },
      ),
      ord(
        P.order,
        'C’est normal d’hésiter au début , mais tu vas apprendre à ton rythme sans aucun examen .',
        {
          tr: b('It is normal to hesitate at first, but you will learn at your own pace with no exam at all.', 'C’est normal d’hésiter au début, mais tu vas apprendre à ton rythme sans aucun examen.'),
          extra: ['toujours'],
          explain: b('Validation clause first (« C’est normal d’hésiter au début , ») followed by « mais tu vas apprendre à ton rythme sans aucun examen . ».', 'Validation d’abord, puis recadrage rassurant après « mais ».'),
        },
      ),
      conj(
        'douter',
        b('Present tense (expressing and overcoming doubt in B2 dialogue)', 'Présent (exprimer et lever le doute en dialogue B2)'),
        [
          ['je', 'doute'],
          ['tu', 'doutes'],
          ['il / elle', 'doute'],
          ['nous', 'doutons'],
          ['vous', 'doutez'],
          ['ils / elles', 'doutent'],
        ],
        {
          given: [0, 4],
          explain: b('Regular -er verb: pair with « de » (« Je comprends que tu doutes de tes bases, mais… »).', 'Verbe régulier en -er suivi de « de » : « Je comprends que tu doutes de toi, mais… ».'),
        },
      ),
      say(
        'Je comprends que ça te fasse un peu peur au départ, mais le groupe est vraiment fait pour les débutants et tu avances à ton rythme, sans stress.',
        b('I understand it feels a bit scary at first, but the group is genuinely built for beginners and you move at your own pace without stress.', 'Je comprends que ça te fasse un peu peur au départ, mais le groupe est vraiment fait pour les débutants et tu avances à ton rythme, sans stress.'),
        { tip: b('Keep a warm, reassuring tone on "Je comprends" and pause lightly before "mais".', 'Adoucissez la voix sur « Je comprends » puis marquez une courte pause avant « mais ». ') },
      ),
    ],
    [
      b('Never contradict an anxious friend with « C’est facile ! »; validate first with « Je comprends que… ».', 'Ne contredisez jamais sèchement ; commencez par « Je comprends que… » ou « C’est normal de… ».'),
      b('Turn specific ad features (beginner level, no exam, peer format) into answers to imposter syndrome.', 'Transformez chaque détail du texte (niveau débutant, sans examen) en réponse aux doutes de votre ami.'),
      b('Offer a shared or zero-pressure first step (« On va juste voir la première séance ? »).', 'Proposez toujours une première étape légère et sans pression.'),
    ],
    [
      ['appréhender quelque chose', b('to feel anxious about something', 'craindre une nouveauté avant de l’essayer')],
      ['être à la hauteur', b('to be up to the task', 'avoir les compétences nécessaires pour réussir')],
      ['à son rythme', b('at one’s own pace', 'sans devoir courir ni se comparer aux autres')],
      ['le financement CPF', b('French personal training account', 'compte personnel de formation utilisé en France')],
      ['une attestation pratique', b('a practical certificate of completion', 'document confirmant les savoir-faire acquis')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-eob-04-l3-time-crunch-roleplay', 'tef26-eob-04-l3-manque-de-temps-jeu-de-role'],
    b('Handling time-crunch excuses in live role-play', 'Répondre au manque de temps en jeu de rôle'),
    b('Practice a realistic friend conversation where workload and family obligations collide with career training.', 'S’exercer sur un échange réaliste où charge de travail et vie de famille bloquent un projet de formation.'),
    [
      b('Counter « I have zero time » by showing micro-steps instead of full career upheaval', 'Répondre au manque de temps en montrant le format micro-étapes plutôt qu’un grand bouleversement'),
      b('Navigate a multi-turn friendly tu persuasion dialogue without losing patience', 'Gérer plusieurs tours de dialogue amical sans perdre chaleur ni logique'),
      b('Use accurate B2 connectors like justement, d’autant plus que, and en parallèle', 'Utiliser avec justesse justement, d’autant plus que et en parallèle'),
    ],
    13,
    [
      card(
        b('Turning "no time" into "smart time investment"', 'Transformer « je n’ai pas le temps » en « gain de temps »'),
        b(
          'Friends rarely have spare evenings. When they say *"Entre le boulot et les enfants, c’est impossible"*, avoid pretending the training takes zero time. Instead, **zoom in on the tiny commitment** and **show how it saves wasted hours later**:',
          'Vos amis manquent réellement de temps. Face à *"Entre le travail et les enfants, c’est impossible"*, ne niez pas l’agenda chargé : **montrez la légèreté réelle du créneau** et **le temps gagné ensuite** :',
        ),
        {
          ex: [
            ['Justement, ce n’est pas une reconversion à temps plein, juste un micro-projet en parallèle.', b('Precisely, it is not a full-time career switch, just a micro-project alongside work.', 'Distingue l’essai progressif de la démission brutale.')],
            ['Au fond, passer deux heures guidé t’évite de tourner en rond pendant des mois tout seul.', b('Deep down, spending two guided hours saves you from spinning your wheels alone for months.', 'Prouve que l’atelier fait gagner du temps sur le long terme.')],
          ],
        },
      ),
      doc(
        DOC_ARTICLE_RECONVERSION,
        b('According to this short career article, why do most professionals manage a career change without quitting immediately?', 'D’après cette brève, comment la majorité des actifs réussissent-ils à tester une nouvelle voie sans tout arrêter ?'),
        [
          b('They test a small parallel project while keeping their job and lean on small peer co-development groups.', 'Ils testent un micro-projet en parallèle de leur poste actuel et s’appuient sur le co-développement en groupe.'),
          b('They resign first for six months to focus exclusively on full-time university degrees.', 'Ils démissionnent d’abord pendant six mois pour suivre un diplôme universitaire à temps plein.'),
          b('They rely strictly on solo online reading so nobody sees their doubts.', 'Ils se forment uniquement seuls en ligne afin de cacher leurs hésitations.'),
          b('They wait until retirement because switching after 35 is officially discouraged.', 'Ils attendent la retraite car se réorienter après 35 ans reste rare et risqué.'),
        ],
        {
          timer: 40,
          explain: b('The article states 8 in 10 test a micro-project alongside their job (« en parallèle ») and use small co-development groups before resigning.', 'Huit sur dix testent un micro-projet en parallèle de leur emploi grâce au co-développement avant toute démission.'),
        },
      ),
      hear(
        'Franchement, entre mes réunions qui débordent et la maison le soir, je n’ai ni l’énergie ni le temps de me lancer dans une grande reconversion cette année.',
        b('Which counter-argument fits this friend’s concern best?', 'Quel argument répond le mieux à l’inquiétude de votre ami ?'),
        [
          b('Justement, tu gardes ton emploi actuel et tu testes juste un petit créneau toutes les deux semaines, ça évite de tout plaquer.', 'Justement, tu gardes ton emploi actuel et tu testes juste un petit créneau toutes les deux semaines, ça évite de tout plaquer.'),
          b('Alors quitte ton travail demain matin comme ça tu auras toutes tes journées libres.', 'Alors quitte ton travail demain matin comme ça tu auras toutes tes journées libres.'),
          b('Tu devrais dormir deux heures de moins chaque nuit pour rattraper ton retard.', 'Tu devrais dormir deux heures de moins chaque nuit pour rattraper ton retard.'),
          b('Le mentorat est gratuit, donc le prix ne devrait vraiment pas te poser problème.', 'Le mentorat est gratuit, donc le prix ne devrait vraiment pas te poser problème.'),
        ],
        {
          voice: 'f',
          timer: 35,
          explain: b('Your friend fears a massive, exhausting career upheaval (« grande reconversion »). Reframe it as keeping the current job + light biweekly check-in.', 'Elle craint un bouleversement total ; rappelez qu’on garde son poste actuel avec un créneau très léger.'),
        },
      ),
      dlg(
        b('Role-play: persuading Samira despite her packed schedule', 'Jeu de rôle : convaincre Samira malgré son emploi du temps chargé'),
        b('Your friend Samira wants a new professional challenge but feels buried by work and family duties. Keep warm tu and guide her calmly.', 'Votre amie Samira rêve de changer d’air mais se sent débordée. Gardez le tutoiement chaleureux et trouvez une issue concrète.'),
        [['Vous', 'm'], ['Samira', 'f']],
        [
          [0, { options: ['Dis Samira, comme tu trouves que tu stagnes au bureau, j’ai repéré un atelier de co-développement très souple pour tester des idées sans quitter ton poste.', 'Samira, lisez avec moi l’article : huit professionnels sur dix font du co-développement après trente-cinq ans.', 'Tu dois absolument démissionner ce mois-ci et t’inscrire à une formation lourde.'], explain: b('Open with personal tu relevance and emphasize keeping her current job (« sans quitter ton poste »).', 'Ouvrez en tutoiement sur un bénéfice direct sans exiger qu’elle quitte son emploi.') }],
          [1, 'C’est gentil d’y penser, mais honnêtement, avec mes dossiers et les devoirs des enfants, je finis mes journées à vingt heures complètement vidée.', 'It is nice of you to think of it, but honestly with my files and the kids’ homework I finish at 8 p.m. completely drained.'],
          [0, { options: ['Je te comprends tellement, tu portes déjà beaucoup. Mais justement, ce ne sont que deux heures tous les quinze jours en visio depuis ton canapé, pas un cours tous les soirs.', 'Arrête d’être fatiguée, tout le monde travaille dur et trouve du temps le soir.', 'Alors reste dans ton poste ennuyeux pendant encore dix ans, tant pis pour toi.'], explain: b('Validate her exhaustion first, then zoom in on the tiny biweekly remote slot from home.', 'Reconnaissez d’abord sa fatigue puis montrez la légèreté du format à distance deux fois par mois.') }],
          [1, 'Deux heures tous les quinze jours en ligne, c’est vrai que c’est plus léger, mais est-ce que ça sert vraiment à quelque chose en si peu de temps ?', 'Two hours every two weeks online is lighter, true, but does it actually accomplish anything in so little time?'],
          [0, { options: ['Carrément, parce que tu es en petit groupe guidé, donc tu avances deux fois plus vite qu’en cherchant seule le dimanche soir. On regarde juste la fiche ce midi ?', 'Je ne sais pas vraiment, peut-être que ça ne sert à rien en effet.', 'C’est une obligation légale de participer pendant au moins deux ans.'], explain: b('Reframe the time efficiency of peer guidance and close with a zero-pressure next step.', 'Montrez l’efficacité du groupe guidé qui fait gagner du temps et proposez un essai sans contrainte.') }],
          [1, 'Vu comme ça, regarder la fiche ensemble ce midi autour d’un café ne m’engage à rien. Allez, envoie-moi le lien !', 'Seen like that, looking at the flyer together at lunch over coffee commits me to nothing. Go ahead, send me the link!'],
        ],
        false,
      ),
      dict(
        'Justement, tester un micro-projet en parallèle de ton emploi actuel t’évite de prendre un risque inutile.',
        {
          voice: 'm',
          hint: b('Watch the hyphen in « micro-projet » and the silent -s in « actuelle » vs « actuel ».', 'Attention au trait d’union dans « micro-projet » et à l’accord « ton emploi actuel ».'),
        },
      ),
      mc(
        P.best,
        [
          b('D’autant plus que tu peux suivre la séance en ligne sans perdre une heure dans les transports.', 'D’autant plus que tu peux suivre la séance en ligne sans perdre une heure dans les transports.'),
          b('Pourtant tu adores passer deux heures dans les embouteillages après le bureau.', 'Pourtant tu adores passer deux heures dans les embouteillages après le bureau.'),
          b('C’est pourquoi vous devrez annuler toutes vos soirées familiales pendant six mois.', 'C’est pourquoi vous devrez annuler toutes vos soirées familiales pendant six mois.'),
          b('Bien que la réunion soit gratuite, elle dure dix heures chaque samedi.', 'Bien que la réunion soit gratuite, elle dure dix heures chaque samedi.'),
        ],
        {
          fr: 'Quel argument renforce le gain de temps dans une discussion B2 ?',
          explain: b('« D’autant plus que… » adds a decisive secondary benefit (saving commute time via online attendance).', '« D’autant plus que… » ajoute un argument concret de gain de temps grâce au format en ligne.'),
        },
      ),
      gap(
        P.completeText,
        'Je sais que ton agenda est ___ , mais en ___ de ton poste, ces deux heures tous les quinze jours te font ___ du temps à long terme.',
        [['chargé'], ['parallèle'], ['gagner']],
        {
          choices: [
            ['chargé', 'vide', 'lent'],
            ['parallèle', 'retard', 'avance'],
            ['gagner', 'perdre', 'payer'],
          ],
          explain: b('« Agenda chargé » (packed schedule), « en parallèle de » (alongside), and « faire gagner du temps » (save time).', 'Expressions clés : « agenda chargé », « en parallèle de » et « faire gagner du temps ».'),
        },
      ),
      ord(
        P.order,
        'Passer deux heures en groupe t’évite de tourner en rond tout seul pendant des mois .',
        {
          tr: b('Spending two hours in a group keeps you from going in circles all alone for months.', 'Passer deux heures en groupe t’évite de tourner en rond tout seul pendant des mois.'),
          extra: ['jamais'],
          explain: b('Infinitive subject « Passer deux heures en groupe » + verb « t’évite de » + idiom « tourner en rond » + duration.', 'Sujet infinitif « Passer deux heures en groupe », suivi de « t’évite de tourner en rond… ».'),
        },
      ),
      conj(
        's’engager',
        b('Present tense (watch -ge- spelling before -ons: nous nous engageons)', 'Présent (attention au -ge- devant -ons : nous nous engageons)'),
        [
          ['je', 'm’engage'],
          ['tu', 't’engages'],
          ['il / elle', 's’engage'],
          ['nous', 'nous engageons'],
          ['vous', 'vous engagez'],
          ['ils / elles', 's’engagent'],
        ],
        {
          given: [0, 2],
          explain: b('Keep the soft g before -ons by writing « nous nous engageons » (never engagons).', 'Gardez le e après g à la 1re personne du pluriel : « nous nous engageons ».'),
        },
      ),
      pairs(
        P.match,
        [
          ['tourner en rond', b('to go round in circles', 'chercher seul sans avancer concrètement')],
          ['tout plaquer', b('to drop everything abruptly', 'quitter son emploi soudainement sans filet')],
          ['en parallèle de', b('alongside / in parallel with', 'en même temps que son activité actuelle')],
          ['un emploi du temps serré', b('a tight schedule', 'un agenda rempli avec peu de marge')],
          ['être vidé(e) le soir', b('to feel drained in the evening', 'être épuisé après une longue journée')],
        ],
      ),
      say(
        'Je sais que tes soirées sont déjà bien remplies, mais justement, ce créneau de deux heures tous les quinze jours en ligne t’évite de chercher seul pendant des mois.',
        b('I know your evenings are already packed, yet that very two-hour online slot every two weeks keeps you from searching alone for months.', 'Je sais que tes soirées sont déjà bien remplies, mais justement, ce créneau de deux heures tous les quinze jours en ligne t’évite de chercher seul pendant des mois.'),
        { tip: b('Keep a sympathetic rhythm on the first clause, then lift your energy cleanly on "mais justement".', 'Posez d’abord un ton complice, puis dynamisez légèrement sur « mais justement ». ') },
      ),
    ],
    [
      b('Contrast « quitting everything » with testing a light parallel step (« en parallèle de ton poste »).', 'Opposez le grand saut risqué à l’essai léger « en parallèle de ton emploi ».'),
      b('Turn a tiny time investment (e.g. 2 hours biweekly) into long-term time saved via peer feedback.', 'Montrez qu’un créneau court en groupe évite de perdre des mois à hésiter seul.'),
      b('Close difficult scheduling rounds with a zero-commitment step like checking the program over lunch.', 'Proposez toujours une micro-action réaliste sans engagement immédiat.'),
    ],
    [
      ['en parallèle de', b('alongside / alongside one’s job', 'mené en même temps qu’une autre activité')],
      ['tourner en rond', b('to spin one’s wheels', 'stagner malgré des efforts dispersés')],
      ['tout plaquer', b('to drop everything / quit abruptly', 'abandonner brutalement son poste actuel')],
      ['le co-développement', b('peer co-development group', 'groupe d’entraide structuré entre professionnels')],
      ['un créneau léger', b('a light time slot', 'moment court et facile à caser dans l’agenda')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-eob-04-l4-low-risk-trial-workshop', 'tef26-eob-04-l4-atelier-essai-sans-risque'],
    b('Guided workshop: turning doubts into low-risk trials', 'Atelier guidé : transformer les doutes en essai sans risque'),
    b('Practice handling two consecutive friend refusals on coworking and career networking using low-risk offers.', 'S’entraîner à surmonter deux refus successifs d’un ami autour du cotravail grâce aux offres d’essai sans risque.'),
    [
      b('Handle double pushbacks calmly without sounding pushy or repeating the exact same sentence', 'Gérer deux refus successifs sans radoter ni devenir insistant'),
      b('Pitch a free trial week and peer CV clinics as concrete, reversible tests', 'Présenter une semaine d’essai offerte et l’entraide entre pairs comme des tests réversibles'),
      b('Practice three distinct spoken persuasion moves aloud in natural B2 French', 'Pratiquer à voix haute trois étapes clés de persuasion B2 avec naturel'),
    ],
    13,
    [
      tip(
        b('Never repeat the same argument after a pushback', 'Ne répétez jamais le même argument après un refus'),
        b(
          'If your friend rejects your first point (for instance, *"J’ai déjà un bureau à la maison"*), repeating *"Mais c’est un super bureau !"* stalls the exam. Instead, **pivot to a new angle** from the ad: social isolation, free coffee, peer CV feedback, or the **free zero-commitment trial week**.',
          'Si votre ami rejette votre premier argument (*"J’ai déjà un bureau chez moi"*), répéter la même chose bloque la note. **Pivotez tout de suite vers un autre levier** du document : sortir de l’isolement, relire son CV entre pairs, ou tester la **semaine d’essai gratuite sans engagement**.',
        ),
      ),
      doc(
        DOC_AD_COWORKING_LAB,
        b('Your friend Thomas works remotely from his kitchen and complains he never gets callbacks on his resume, yet refuses to pay for an office. Which feature unlocks his hesitation?', 'Votre ami Thomas télétravaille depuis sa cuisine et se plaint de n’avoir aucun retour sur son CV, mais refuse de payer un bureau. Quel atout du document le débloque ?'),
        [
          b('The free first trial week with zero commitment plus peer resume reviews on Thursday noon.', 'La première semaine d’essai entièrement offerte sans engagement et la relecture de CV entre pairs le jeudi midi.'),
          b('The fact that the space is located in Saint-Roch neighborhood in Québec City.', 'Le fait que l’espace se trouve dans le quartier Saint-Roch à Québec.'),
          b('Mandatory full-time monthly contracts for every remote employee.', 'Des contrats mensuels obligatoires à temps plein pour tous les télétravailleurs.'),
          b('Daily silent work rules prohibiting anyone from speaking during lunch.', 'Un silence strict interdisant toute discussion même pendant la pause déjeuner.'),
        ],
        {
          timer: 40,
          explain: b('The free no-commitment trial removes financial risk, and Thursday CV peer review directly solves his callback problem.', 'La semaine offerte supprime le risque financier et la relecture de CV répond directement à son besoin d’emploi.'),
        },
      ),
      mc(
        P.best,
        [
          b('Écoute, je ne te demande pas de signer à l’année : profite juste de la semaine offerte jeudi pour faire relire ton CV gratuitement.', 'Écoute, je ne te demande pas de signer à l’année : profite juste de la semaine offerte jeudi pour faire relire ton CV gratuitement.'),
          b('Tu dois payer l’abonnement de quatre jours avant même de visiter le quartier Saint-Roch.', 'Tu dois payer l’abonnement de quatre jours avant même de visiter le quartier Saint-Roch.'),
          b('Si tu restes dans ta cuisine, tu n’es vraiment pas sérieux dans ta recherche d’emploi.', 'Si tu restes dans ta cuisine, tu n’es vraiment pas sérieux dans ta recherche d’emploi.'),
          b('Le café est inclus, donc tous tes problèmes de CV vont disparaître automatiquement.', 'Le café est inclus, donc tous tes problèmes de CV vont disparaître automatiquement.'),
        ],
        {
          fr: 'Comment proposer un essai sans risque après un refus sur le budget ?',
          explain: b('Clarifies he does NOT need to commit long-term and bundles the free trial with concrete Thursday CV feedback.', 'Précise qu’il ne s’engage pas à l’année et relie l’essai gratuit à la relecture concrète du CV.'),
        },
      ),
      sort(
        b('Sort each argument into Pivot to a New Benefit vs Stalled Repetition / Pressure.', 'Classez : Pivot vers un nouvel avantage ou Répétition / pression inutile.'),
        [b('Pivot to a new benefit', 'Pivot vers un nouvel avantage'), b('Stalled repetition / pressure', 'Répétition / pression inutile')],
        [
          ['Au-delà du bureau, le jeudi midi ils relisent les CV entre pairs.', 0],
          ['Je te répète que les locaux sont vraiment jolis, écoute-moi !', 1],
          ['Tu as une semaine entière offerte, donc tu peux partir sans rien payer.', 0],
          ['Tout le monde paie un abonnement aujourd’hui, fais un effort.', 1],
          ['Justement, l’abonnement à la carte te laisse venir seulement quatre jours par mois.', 0],
          ['Tu as tort, travailler chez soi est toujours mauvais.', 1],
        ],
      ),
      dlg(
        b('Tough workshop role-play: convincing Thomas after two refusals', 'Jeu de rôle exigeant : convaincre Thomas après deux refus'),
        b('Thomas pushes back twice (no money for an office, then fear of forced small talk). Pivot smoothly each time.', 'Thomas refuse deux fois de suite (pas de budget pour un bureau, puis peur du réseautage forcé). Pivotez avec tact.'),
        [['Vous', 'f'], ['Thomas', 'm']],
        [
          [0, { options: ['Salut Thomas ! Comme tu en as marre de bosser seul dans ta cuisine et de bloquer sur ton CV, j’ai repéré un espace de cotravail super calme avec semaine d’essai offerte.', 'Thomas, lis cette affiche : L’Atelier Partagé Québec, abonnement quatre jours par mois.', 'Tu devrais louer un bureau cher à Saint-Roch dès lundi matin.'], explain: b('Connects directly to Thomas’s frustration (loneliness + CV struggles) and leads with the free trial.', 'Relie d’emblée l’offre aux frustrations de Thomas et met en avant la semaine offerte.') }],
          [1, 'Franchement, payer un abonnement juste pour poser mon ordinateur alors que j’ai déjà Internet chez moi, ça ne rentre pas dans mon budget.', 'Honestly, paying a membership just to set down my laptop when I already have Internet at home does not fit my budget.'],
          [0, { options: ['Je comprends tout à fait pour le budget ! Mais justement, la première semaine est gratuite sans engagement, et surtout le jeudi midi ils font des relectures de CV entre pairs.', 'Mais tu dois payer seulement quatre jours, donc ce n’est pas cher du tout pour toi.', 'Si tu n’as pas d’argent pour un bureau, tu ne trouveras jamais de meilleur poste.'], explain: b('Validates budget, then pivots away from « paying for a desk » toward free trial + Thursday CV help.', 'Valide le budget, puis pivote vers la semaine gratuite et l’atelier CV du jeudi midi.') }],
          [1, 'Ouais, mais je n’aime pas les événements où il faut se forcer à faire du réseautage artificiel avec des inconnus.', 'Yeah, but I dislike events where you have to force artificial networking with strangers.'],
          [0, { options: ['Tu as raison, le réseautage forcé c’est pénible. Là-bas l’espace reste calme pour travailler dans ton coin, et tu échanges seulement si tu en as envie au café ou au midi-conférence. On teste juste jeudi ensemble ?', 'Justement, tout le monde doit parler pendant deux heures obligatoires pour se présenter.', 'Alors reste isolé chez toi si tu détestes parler aux autres !'], explain: b('Agrees with his dislike of forced networking, reframes the space as calm + optional exchange, and proposes trying Thursday together.', 'Rejoint son avis sur le réseautage forcé, rassure sur le calme du lieu et propose d’y aller ensemble jeudi.') }],
          [1, 'Ah, si on peut bosser tranquille et juste tester la relecture de CV jeudi sans s’abonner derrière, je veux bien venir avec toi !', 'Oh, if we can work quietly and just try the CV review on Thursday without subscribing afterward, I am willing to come with you!'],
        ],
        false,
      ),
      gap(
        P.completeText,
        'Je ne te ___ pas de signer pour six mois : profite juste de l’essai ___ pour voir si l’ambiance te ___ vraiment.',
        [['demande'], ['gratuit'], ['convient']],
        {
          choices: [
            ['demande', 'promets', 'refuse'],
            ['gratuit', 'cher', 'lourd'],
            ['convient', 'manque', 'coûte'],
          ],
          explain: b('« Je ne te demande pas de… » + « essai gratuit » + « si l’ambiance te convient ».', 'Tournures fluides pour rassurer : « je ne te demande pas », « essai gratuit », « te convient ».'),
        },
      ),
      ord(
        P.order,
        'Au pire , tu viens jeudi tester la relecture de CV sans rien payer derrière .',
        {
          tr: b('At worst, you come on Thursday to test the resume review without paying anything afterward.', 'Au pire, tu viens jeudi tester la relecture de CV sans rien payer derrière.'),
          extra: ['obligé'],
          explain: b('Colloquial B2 closer « Au pire , » + action « tu viens jeudi tester… » + zero-risk reassurance « sans rien payer derrière . ».', 'Ouverture orale « Au pire , », suivie de la proposition concrète et de la garantie sans frais.'),
        },
      ),
      conj(
        'essayer',
        b('Present tense (watch -y- to -i- option: j’essaie / j’essaye)', 'Présent (alternance y/i possible devant un e muet : j’essaie / j’essaye)'),
        [
          ['j’', 'essaie'],
          ['tu', 'essaies'],
          ['il / elle', 'essaie'],
          ['nous', 'essayons'],
          ['vous', 'essayez'],
          ['ils / elles', 'essaient'],
        ],
        {
          given: [0, 3],
          explain: b('In modern French, « j’essaie, tu essaies, ils essaient » keeps -i- before silent endings while « nous essayons, vous essayez » keeps -y-.', 'Forme la plus fréquente aujourd’hui : « j’essaie, tu essaies » au singulier et « essayons, essayez » avec nous/vous.'),
        },
      ),
      say(
        'Écoute, comme tu cherches à relancer tes candidatures sans rester isolé, j’ai trouvé un espace de cotravail super calme avec une semaine offerte.',
        b('Listen, since you want to reboot your job applications without staying isolated, I found a really quiet coworking space with a free week.', 'Écoute, comme tu cherches à relancer tes candidatures sans rester isolé, j’ai trouvé un espace de cotravail super calme avec une semaine offerte.'),
        { tip: b('Step 1 (Hook): Speak smoothly and emphasize "sans rester isolé" and "une semaine offerte".', 'Étape 1 (Accroche) : mettez en valeur « sans rester isolé » et « une semaine offerte ». ') },
      ),
      say(
        'Je comprends que tu n’aies pas envie de réseautage forcé, mais là-bas chacun bosse tranquille dans son coin et tu participes seulement si tu veux.',
        b('I understand you do not want forced networking, yet over there everyone works quietly on their own and you only join in if you want to.', 'Je comprends que tu n’aies pas envie de réseautage forcé, mais là-bas chacun bosse tranquille dans son coin et tu participes seulement si tu veux.'),
        { tip: b('Step 2 (Acknowledge & Pivot): Notice the natural B2 subjunctive after "Je comprends que tu n’aies pas envie…".', 'Étape 2 (Valider et pivoter) : soignez le subjonctif naturel « que tu n’aies pas envie ». ') },
      ),
      say(
        'Au pire, on passe juste jeudi midi pour la relecture de CV gratuite, ça ne t’engage absolument à rien pour la suite.',
        b('At worst, we just drop by Thursday at noon for the free resume review; it commits you to absolutely nothing afterward.', 'Au pire, on passe juste jeudi midi pour la relecture de CV gratuite, ça ne t’engage absolument à rien pour la suite.'),
        { tip: b('Step 3 (Resolve): Close with a friendly, low-pressure invitation.', 'Étape 3 (Résoudre) : concluez sur un ton léger qui rend l’accord facile.') },
      ),
    ],
    [
      b('When a friend rejects angle A (desk cost), pivot immediately to angle B (peer CV clinic + free trial).', 'Si votre ami rejette l’argument A (prix du bureau), pivotez vers B (relecture de CV + semaine offerte).'),
      b('Use « Je comprends que tu n’aies pas envie de… » (subjunctive) to validate feelings with B2 precision.', 'Employez « Je comprends que tu n’aies pas… » pour nuancer avec élégance au niveau B2.'),
      b('Close stubborn rounds with a specific, reversible first step (« jeudi midi ensemble, sans suite obligée »).', 'Proposez une action datée et réversible (« jeudi midi ensemble, sans engagement »).'),
    ],
    [
      ['le réseautage forcé', b('forced networking', 'discussions artificielles imposées entre inconnus')],
      ['la relecture entre pairs', b('peer review', 'retours bienveillants d’autres professionnels')],
      ['à la carte', b('pay-as-you-go / flexible plan', 'formule souple adaptée au besoin réel')],
      ['relancer ses candidatures', b('to reboot one’s job search', 'reprendre ses démarches d’emploi avec un regard neuf')],
      ['ne rien engager derrière', b('to entail no follow-on commitment', 'rester libre d’arrêter après l’essai')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-eob-04-l5-devoir-note-tef', 'tef26-eob-04-l5-devoir-note-tef'],
    b('Graded TEF Assignment: EO Section B Career Pitch', 'Devoir noté type TEF : convaincre sur un bilan et mentorat'),
    b('Complete your graded B2 TEF Section B assignment: pitch a 6-week mentoring track and handle imposter, time, and fee pushbacks.', 'Réussir votre devoir noté type TEF Section B (B2) : présenter un parcours de mentorat et lever les freins d’un ami sceptique.'),
    [
      b('Turn a dense career program ad into a natural 60-second friend pitch without reading verbatim', 'Transformer une annonce carrière complète en accroche orale naturelle sans lecture littérale'),
      b('Apply Acknowledge-Reframe-Resolve to sequential objections on fear of failure, time, and cost', 'Appliquer Reconnaître-Recadrer-Résoudre face aux craintes d’échec, de temps et de budget'),
      b('Sustain a full multi-turn tu role-play and deliver a confident B2 spoken closing', 'Mener le dialogue complet en tutoiement et prononcer une conclusion persuasive au niveau B2'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: EO Section B (B2 Career Growth)', 'Devoir noté type TEF : EO Section B (B2 Parcours carrière)'),
        b(
          '**Exam Protocol**: Read the new **Cap Compétences & Mentorat** notice once, complete the 7 timed evaluation and structure items (zero penalty on MCQs), then persuade your skeptical friend **Nadia** in the full interactive role-play before delivering your spoken closer. Keep **tu** throughout, never read lines verbatim, and pivot cleanly after every objection.',
          '**Protocole d’examen** : lisez une fois l’annonce **Cap Compétences & Mentorat**, réussissez les 7 exercices notés (écoute, stratégie, grammaire, dictée), puis convainquez votre amie **Nadia** dans le jeu de rôle complet avant votre conclusion orale. Gardez le **tutoiement**, évitez de réciter le texte et pivotez après chaque objection.',
        ),
      ),
      doc(
        DOC_EXAM_BILAN_COMPETENCES,
        b('You have 10 seconds before speaking with Nadia, who fears wasting money and getting judged in a huge crowd. Which two points from the ad belong in your opening paraphrase?', 'Vous avez quelques secondes avant de parler à Nadia, qui craint de gaspiller son argent et d’être jugée dans une grande salle. Quels deux atouts retenir pour votre accroche ?'),
        [
          b('Small supportive groups of eight max and a free no-obligation info meeting with reduced/covered pricing options.', 'Des petits groupes bienveillants de huit personnes maximum et une réunion d’information gratuite sans obligation, avec aides financières.'),
          b('Reading out the city name Bordeaux and the exact Tuesday clock times word for word.', 'Lire à haute voix Bordeaux et les horaires exacts du mardi mot à mot.'),
          b('Telling her the program lasts six months full time during business hours.', 'Lui annoncer que la formation dure six mois à temps plein en journée.'),
          b('Saying she must pay the full price tonight before knowing who her mentor is.', 'Lui dire qu’elle doit payer plein tarif ce soir avant même de connaître le programme.'),
        ],
        {
          timer: 45,
          explain: b('Prioritize what solves Nadia’s specific anxieties: small safe group (8 max), reduced/company funding, and free no-obligation info session.', 'Sélectionnez les arguments qui répondent à ses craintes précises : petit groupe de 8, tarifs aidés et séance d’info gratuite sans engagement.'),
        },
      ),
      hear(
        'Honnêtement, je n’ai pas envie de payer cher pour m’entendre dire que mon parcours est trop décousu et que je n’ai pas le profil pour changer de métier.',
        b('Choose the strongest B2 Acknowledge-Reframe-Resolve response.', 'Choisissez la réponse B2 la plus efficace selon Reconnaître-Recadrer-Résoudre.'),
        [
          b('Je comprends que tu redoutes un jugement, mais justement il y a un vrai mentor de ton secteur dans un petit groupe de huit, et la réunion d’info est gratuite pour tester l’esprit.', 'Je comprends que tu redoutes un jugement, mais justement il y a un vrai mentor de ton secteur dans un petit groupe de huit, et la réunion d’info est gratuite pour tester l’esprit.'),
          b('Mais non, ton parcours n’est pas décousu, tu te fais des idées inutiles depuis des mois.', 'Mais non, ton parcours n’est pas décousu, tu te fais des idées inutiles depuis des mois.'),
          b('Le prix n’est jamais un problème si vous utilisez votre carte bancaire ce soir.', 'Le prix n’est jamais un problème si vous utilisez votre carte bancaire ce soir.'),
          b('C’est dommage, alors reste dans ton emploi actuel même s’il ne te plaît plus du tout.', 'C’est dommage, alors reste dans ton emploi actuel même s’il ne te plaît plus du tout.'),
        ],
        {
          voice: 'f2',
          timer: 35,
          explain: b('Validates fear of judgment, reframes with supportive 8-person peer group + mentor pairing, and resolves with free info meeting.', 'Valide la peur d’être jugée, recadre avec le petit groupe bienveillant et résout via la séance gratuite.'),
        },
      ),
      hear(
        'Six semaines le mardi soir, ça veut dire bloquer tous mes mardis et payer plein pot alors que mon entreprise ne participe peut-être même pas.',
        b('How do you counter BOTH the Tuesday commitment and the funding doubt?', 'Comment répondre à la fois au doute sur les six mardis et sur le financement ?'),
        [
          b('C’est juste une heure trente le mardi, et avant de payer quoi que ce soit tu vérifies gratuitement à la réunion d’info si ton entreprise peut financer une partie.', 'C’est juste une heure trente le mardi, et avant de payer quoi que ce soit tu vérifies gratuitement à la réunion d’info si ton entreprise peut financer une partie.'),
          b('Oui, c’est six mardis complets toute la journée sans pause déjeuner ni remboursement.', 'Oui, c’est six mardis complets toute la journée sans pause déjeuner ni remboursement.'),
          b('Si ton entreprise refuse, tu n’as absolument aucun autre moyen de te former en France.', 'Si ton entreprise refuse, tu n’as absolument aucun autre moyen de te former en France.'),
          b('Tu devrais mentir à ton chef pour obtenir deux heures libres chaque mardi.', 'Tu devrais mentir à ton chef pour obtenir deux heures libres chaque mardi.'),
        ],
        {
          voice: 'f2',
          timer: 35,
          explain: b('Clarifies the light 90-minute evening length and turns the free info session into a smart way to verify funding before committing.', 'Précise la durée courte d’une heure trente et utilise la séance gratuite pour vérifier la prise en charge avant tout paiement.'),
        },
      ),
      mc(
        P.best,
        [
          b('Ce qui me plaît surtout dans cette formule, c’est le jumelage avec quelqu’un qui connaît vraiment la réalité du secteur que tu vises.', 'Ce qui me plaît surtout dans cette formule, c’est le jumelage avec quelqu’un qui connaît vraiment la réalité du secteur que tu vises.'),
          b('Voici le texte exact du titre : Parcours Cap Compétences et Mentorat, Bordeaux ou en ligne.', 'Voici le texte exact du titre : Parcours Cap Compétences et Mentorat, Bordeaux ou en ligne.'),
          b('Vous devez absolument faire ce bilan personnalisé parce que c’est écrit dans la deuxième puce.', 'Vous devez absolument faire ce bilan personnalisé parce que c’est écrit dans la deuxième puce.'),
          b('J’ai lu l’annonce vite fait et je ne sais pas trop ce qu’ils proposent en vrai.', 'J’ai lu l’annonce vite fait et je ne sais pas trop ce qu’ils proposent en vrai.'),
        ],
        {
          timer: 30,
          fr: 'Quelle phrase montre à l’examinateur que vous synthétisez au lieu de réciter ?',
          explain: b('« Ce qui me plaît surtout… » signals personal evaluation and tailored synthesis in natural tu.', '« Ce qui me plaît surtout… » montre une vraie appropriation personnelle de l’offre pour son amie.'),
        },
      ),
      gap(
        P.completeText,
        'Je ___ que six semaines te paraissent longues, ___ comme il n’y a que huit participants, tu profites vraiment d’un suivi ___ avant même de t’engager.',
        [['comprends'], ['mais'], ['personnalisé']],
        {
          choices: [
            ['comprends', 'conteste', 'doute'],
            ['mais', 'donc', 'sinon'],
            ['personnalisé', 'anonyme', 'identique'],
          ],
          explain: b('« Je comprends que… » (empathy) + « mais » (pivot) + « suivi personnalisé » (targeted benefit).', 'Structure B2 : validation (« Je comprends »), pivot (« mais ») et avantage ciblé (« suivi personnalisé »).'),
        },
      ),
      ord(
        P.order,
        'Au pire , on va ensemble à la réunion gratuite juste pour poser tes questions sans engagement .',
        {
          tr: b('At worst, we go together to the free meeting just to ask your questions with no commitment.', 'Au pire, on va ensemble à la réunion gratuite juste pour poser tes questions sans engagement.'),
          extra: ['payer'],
          explain: b('Friendly opener « Au pire , » + joint action « on va ensemble à la réunion gratuite » + low-risk purpose.', '« Au pire , » suivi de la proposition commune et du but rassurant « sans engagement ».'),
        },
      ),
      conj(
        'progresser',
        b('Present tense (positive career growth verb)', 'Présent (verbe clé pour parler d’évolution professionnelle)'),
        [
          ['je', 'progresse'],
          ['tu', 'progresses'],
          ['il / elle', 'progresse'],
          ['nous', 'progressons'],
          ['vous', 'progressez'],
          ['ils / elles', 'progressent'],
        ],
        {
          given: [0, 3],
          explain: b('Regular -er verb: « Avec un bon binôme, tu progresses deux fois plus vite sans te sentir seule. »', 'Verbe régulier en -er : « Grâce au mentorat, tu progresses sereinement ».'),
        },
      ),
      dict(
        'Ce qui compte avant tout, c’est de vérifier gratuitement si cette approche correspond vraiment à tes besoins.',
        {
          voice: 'f',
          hint: b('Watch the apostrophe in « c’est » and the adverb ending « gratuitement ».', 'Attention à l’apostrophe dans « c’est » et à l’adverbe « gratuitement ».'),
        },
      ),
      dlg(
        b('Capstone TEF EO-B Role-Play: Persuading Nadia', 'Jeu de rôle noté TEF EO-B : convaincre Nadia'),
        b('Play out the full Section B persuasion with skeptical friend Nadia from personalized hook to agreed next step.', 'Menez l’échange complet en section B avec votre amie Nadia, de l’accroche initiale à la décision finale.'),
        [['Vous', 'm'], ['Nadia', 'f']],
        [
          [0, { options: ['Dis Nadia, toi qui hésites sur la suite de ta carrière, j’ai repéré un parcours de six semaines en soirée avec mentorat et petit groupe de huit, plus une réunion d’info gratuite.', 'Nadia, je vais lire chaque mot : Parcours Cap Compétences et Mentorat, mardi 19 h à 20 h 30.', 'Madame Nadia, vous devez absolument vous inscrire à ce bilan de compétences dès ce soir.'], explain: b('Natural tu hook linking directly to Nadia’s career question, summarizing group size and free info session.', 'Accroche naturelle en tutoiement résumant petit groupe, mentorat et séance gratuite.') }],
          [1, 'Mouais, c’est sympa, mais je n’ai pas envie de me sentir jugée sur mon parcours un peu chaotique devant plein d’inconnus.', 'Yeah, that is nice, but I do not want to feel judged on my somewhat messy path in front of tons of strangers.'],
          [0, { options: ['Je comprends totalement cette crainte, personne n’aime se dévoiler devant une foule. Mais justement c’est limité à huit personnes bienveillantes, et tu peux tout suivre en ligne de chez toi.', 'Tu exagères beaucoup, personne ne te juge jamais dans un bilan de compétences.', 'C’est écrit dans l’annonce que l’ambiance est bienveillante, donc ne pose plus la question.'], explain: b('Validates vulnerability, highlights small 8-person supportive circle and online comfort.', 'Valide sa crainte puis met en avant le petit groupe bienveillant de huit et l’option en ligne.') }],
          [1, 'D’accord, huit personnes ça va encore, mais six mardis soirs plus le prix, j’ai peur de regretter si ça ne mène à rien.', 'Okay, eight people is manageable, yet six Tuesday evenings plus the cost, I am afraid of regretting it if it leads nowhere.'],
          [0, { options: ['Justement, tu ne prends aucun risque maintenant : la réunion d’information est gratuite et sans obligation, et tu pourras même vérifier si ton entreprise prend une partie en charge. On s’y connecte mardi juste pour voir ?', 'Alors paie tout de suite et tu verras bien dans six semaines si tu as des regrets.', 'De toute façon les regrets font partie de la vie professionnelle, lance-toi sans réfléchir.'], explain: b('Resolves both money and regret fears using the free info session + potential employer funding, plus a friendly shared invite.', 'Lève les doutes financiers et la peur du regret via la réunion gratuite sans engagement.') }],
          [1, 'Franchement, si on regarde juste la réunion gratuite ensemble sans rien payer ni signer, ça me rassure déjà beaucoup. Banco pour mardi !', 'Honestly, if we just check out the free meeting together without paying or signing anything, that already reassures me a lot. Count me in for Tuesday!'],
        ],
        false,
      ),
      say(
        'Alors c’est décidé, on assiste juste ensemble à la séance d’information gratuite mardi soir, et après tu décideras librement sans aucune pression.',
        b('So it is settled, we just attend the free information session together Tuesday evening, and afterward you will decide freely with zero pressure.', 'Alors c’est décidé, on assiste juste ensemble à la séance d’information gratuite mardi soir, et après tu décideras librement sans aucune pression.'),
        { tip: b('Finish with warmth and certainty, confirming the mutual plan clearly.', 'Terminez sur un ton chaleureux et posé qui confirme l’accord trouvé ensemble.') },
      ),
    ],
    [
      b('Follow the full B2 Section B arc: Personalized Hook -> Acknowledge -> Reframe -> Low-Risk Step.', 'Suivez l’arc complet : Accroche ciblée -> Validation -> Recadrage -> Essai sans risque.'),
      b('Maintain consistent informal tu, natural spoken connectors, and zero verbatim reading.', 'Gardez le tutoiement constant, des connecteurs oraux naturels et aucune lecture mot à mot.'),
      b('Every objection gives you a chance to highlight a fresh benefit from the document.', 'Chaque objection est l’occasion de valoriser un nouvel atout concret du document.'),
    ],
    [
      ['un parcours décousu', b('a fragmented / non-linear career path', 'un cheminement professionnel varié sans ligne unique')],
      ['être jugé(e) par les autres', b('to be judged by others', 'craindre le regard critique d’un groupe')],
      ['une prise en charge', b('financial coverage / sponsorship', 'aide financière versée par un organisme ou employeur')],
      ['sans obligation d’inscription', b('with no obligation to sign up', 'libre de ne pas poursuivre après la découverte')],
      ['payer plein pot', b('to pay full price', 'régler le tarif maximal sans aucune réduction')],
    ],
  ),
];

export default lessons;
