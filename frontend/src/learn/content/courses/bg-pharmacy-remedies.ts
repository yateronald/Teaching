import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Feel calm and prepared at a French-speaking pharmacy at A2 level. Describe mild symptoms with depuis, choose over-the-counter remedies clearly, signal allergies, and understand dosage instructions without guessing.',
    'Exprimez-vous sereinement à la pharmacie au niveau A2. Décrivez vos symptômes légers avec depuis, demandez un soin sans ordonnance, signalez toute allergie et comprenez la posologie exacte.',
  ),
  outcomes: [
    b('Describe mild symptoms accurately: fever, cough, sore throat, blocked nose, nausea', 'Décrire des symptômes légers : fièvre, toux, mal de gorge, nez bouché, nausées'),
    b('Specify duration naturally using depuis + present tense', 'Préciser la durée d’un symptôme avec depuis + présent'),
    b('Ask for over-the-counter items (sans ordonnance): syrup, lozenges, cream, bandages', 'Demander un soin sans ordonnance : sirop, pastilles, crème, pansements'),
    b('Follow dosage instructions and safety warnings from the pharmacist', 'Comprendre la posologie et les précautions indiquées par le pharmacien'),
  ],
};

const C = 'bg-pharmacy-remedies';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['explaining-mild-symptoms', 'expliquer-symptomes-legers'],
    b('Explaining mild symptoms', 'Expliquer ses symptômes légers'),
    b('Say where it hurts, name common cold or stomach symptoms, and state how long they have lasted.', 'Dire où vous avez mal, nommer les symptômes courants et préciser depuis quand ils durent.'),
    [
      b('Locate pain with avoir mal à (au, à la, à l’, aux)', 'Localiser une douleur avec avoir mal à (au, à la, à l’, aux)'),
      b('Name common symptoms: fièvre, toux, rhume, nez bouché, allergie', 'Nommer les symptômes fréquents : fièvre, toux, rhume, nez bouché, allergie'),
      b('Use depuis + present tense to say when symptoms started', 'Utiliser depuis + présent pour indiquer le début des symptômes'),
    ],
    13,
    [
      card(
        b('Telling the pharmacist what’s wrong', 'Décrire ce qui ne va pas'),
        b(
          'Combine three clear patterns to explain mild symptoms: 1) **avoir mal à** + body part (**J’ai mal à la gorge**, **J’ai mal au ventre**); 2) **avoir** + noun (**J’ai de la fièvre**, **J’ai le nez bouché**, **J’ai un rhume**); 3) simple verbs like **je tousse** (I cough) and **j’éternue** (I sneeze). Add **depuis** + duration to show it is still going on!',
          'Pour expliquer un souci léger, combinez trois structures : 1) **avoir mal à** + partie du corps (**J’ai mal à la gorge**, **J’ai mal au ventre**) ; 2) **avoir** + nom (**J’ai de la fièvre**, **J’ai le nez bouché**, **J’ai un rhume**) ; 3) des verbes directs comme **je tousse** et **j’éternue**. Ajoutez **depuis** + durée !',
        ),
        {
          table: {
            head: [b('Symptom', 'Symptôme'), b('Meaning', 'Sens')],
            rows: [
              ['avoir mal à la gorge / à la tête', b('to have a sore throat / headache', 'douleur à la gorge / tête')],
              ['avoir de la fièvre', b('to have a fever', 'avoir une température élevée')],
              ['avoir le nez bouché / qui coule', b('to have a stuffy / runny nose', 'nez bloqué / qui coule')],
              ['tousser / éternuer', b('to cough / to sneeze', 'toux / éternuement')],
              ['se sentir faible / fatigué', b('to feel weak / tired', 'manquer d’énergie')],
            ],
          },
          ex: [
            ['J’ai mal à la gorge et je tousse un peu depuis deux jours.', 'I have had a sore throat and a slight cough for two days.'],
            ['Elle n’a pas de fièvre, mais elle a le nez bouché depuis hier.', 'She doesn’t have a fever, but she has had a stuffy nose since yesterday.'],
          ],
        },
      ),
      tip(
        b('Use depuis + present—not pour!', 'Depuis + présent, jamais pour !'),
        b(
          'In English you say “I have been coughing *for* three days.” In French, if you are **still** coughing right now, ALWAYS use **depuis** + **present tense**: **Je tousse depuis trois jours**, **J’ai mal à la tête depuis ce matin**.',
          'Pour un symptôme qui a commencé plus tôt et continue **encore maintenant**, utilisez TOUJOURS **depuis + présent** : **Je tousse depuis trois jours**, **J’ai mal à la tête depuis ce matin** (jamais *pour trois jours*).',
        ),
      ),
      flash(
        b('Common mild symptoms', 'Symptômes courants'),
        [
          ['avoir mal à la gorge', b('to have a sore throat', 'douleur en avalant')],
          ['avoir de la fièvre', b('to have a fever', 'température au-dessus de 38 °C')],
          ['avoir le nez bouché', b('to have a blocked/stuffy nose', 'respiration nasale gênée')],
          ['tousser', b('to cough', 'avoir de la toux')],
          ['depuis deux jours', b('for two days (and still now)', 'commencé il y a deux jours')],
        ],
      ),
      sort(
        b('Sort into Symptoms with avoir or Verbs/être.', 'Classez : Expressions avec avoir ou Verbes / être.'),
        [b('avec avoir', 'avec avoir'), b('verbe ou être', 'verbe ou être')],
        [
          ['de la fièvre', 0],
          ['je tousse', 1],
          ['mal à la gorge', 0],
          ['je suis fatigué', 1],
          ['le nez bouché', 0],
          ['j’éternue', 1],
        ],
      ),
      mc(
        P.best,
        [
          'depuis lundi',
          'pour lundi',
          'pendant lundi',
          'dans lundi',
        ],
        {
          fr: 'J’ai très mal au dos ___, et ça fait encore mal aujourd’hui.',
          explain: b('An ongoing symptom since a starting point uses depuis + day/duration.', 'Un symptôme toujours présent depuis un moment précis utilise depuis.'),
        },
      ),
      pairs(
        P.match,
        [
          ['avoir un rhume', b('to have a cold', 'rhinite légère')],
          ['avoir mal au ventre', b('to have a stomach ache', 'douleur abdominale')],
          ['avoir de la fièvre', b('to have a fever', 'température élevée')],
          ['avoir une allergie', b('to have an allergy', 'réaction au pollen ou aliment')],
          ['une brûlure légère', b('a minor burn', 'petite brûlure sur la peau')],
        ],
      ),
      gap(
        P.complete,
        'Bonjour ! J’ai ___ à la tête et j’ai le nez ___ depuis hier, mais je n’ai pas ___ fièvre.',
        [['mal'], ['bouché'], ['de']],
        {
          choices: [
            ['mal', 'froid', 'toux'],
            ['bouché', 'chaud', 'cassé'],
            ['de', 'de la', 'des'],
          ],
          tr: 'Hello! I have had a headache and a blocked nose since yesterday, but I don’t have a fever.',
          explain: b('mal à la tête, le nez bouché, and negative pas de fièvre.', 'avoir mal à la tête, le nez bouché, et négation pas de fièvre.'),
        },
      ),
      ord(
        P.order,
        'J’ai mal à la gorge et je tousse depuis lundi.',
        {
          tr: 'I have had a sore throat and been coughing since Monday.',
          extra: ['pendant'],
          explain: b('Ongoing symptom since Monday uses depuis lundi.', 'Symptôme commencé lundi et toujours actif → depuis lundi.'),
        },
      ),
    ],
    [
      b('Body pain uses avoir mal à (au dos, à la gorge, à l’estomac, aux dents).', 'Douleurs localisées : avoir mal à + au / à la / à l’ / aux.'),
      b('Ongoing symptoms take depuis + present tense: Je tousse depuis trois jours.', 'Durée en cours : depuis + présent (Je tousse depuis trois jours).'),
      b('Negative symptoms drop the partitive article: Je n’ai pas de fièvre.', 'À la négation, pas de remplace de la : Je n’ai pas de fièvre.'),
    ],
    [
      ['avoir mal à la gorge', b('to have a sore throat', 'gorge irritée ou douloureuse')],
      ['avoir de la fièvre', b('to have a fever', 'fièvre supérieure à 38 °C')],
      ['avoir le nez bouché', b('to have a stuffy nose', 'nez encombré')],
      ['tousser', b('to cough', 'avoir des quintes de toux')],
      ['depuis deux jours', b('for two days (ongoing)', 'depuis avant-hier')],
    ],
  ),

  lesson(
    C,
    2,
    ['over-the-counter-remedies', 'remedes-et-soins-sans-ordonnance'],
    b('Over-the-counter remedies', 'Soins et remèdes sans ordonnance'),
    b('Ask a pharmacist for lozenges, syrup, tablets, or bandages and mention any allergies.', 'Demander pastilles, sirop, comprimés ou pansements sans ordonnance et signaler ses allergies.'),
    [
      b('Ask politely for something against a symptom (quelque chose contre…)', 'Demander poliment un soin adapté (quelque chose contre…)'),
      b('Name common remedies: comprimés, sirop, pastilles, spray nasal, crème, pansements', 'Nommer les produits courants : comprimés, sirop, pastilles, spray, crème, pansements'),
      b('Specify over-the-counter (sans ordonnance) and mention allergies (je suis allergique à)', 'Préciser sans ordonnance et signaler une allergie'),
    ],
    13,
    [
      card(
        b('At the pharmacy counter', 'Au comptoir de la pharmacie'),
        b(
          'In France, pharmacists are trained health professionals you can consult directly under the **croix verte** (green cross). Ask: **Vous avez quelque chose contre…** (Do you have something for…?) + the symptom, and specify **sans ordonnance** (over the counter, without a prescription). Common remedies include **des comprimés** (tablets), **un sirop** (syrup), **des pastilles pour la gorge** (throat lozenges), **une crème apaisante**, and **des pansements** (bandages/plasters).',
          'En France, repérez la **croix verte** et demandez directement conseil au pharmacien : **Vous avez quelque chose contre…** + votre symptôme, et précisez **sans ordonnance**. Produits courants : **des comprimés**, **un sirop**, **des pastilles pour la gorge**, **une crème apaisante** et **des pansements**.',
        ),
        {
          ex: [
            ['Auriez-vous quelque chose sans ordonnance contre le mal de gorge ?', 'Would you have something over the counter for a sore throat?'],
            ['Je suis allergique à l’aspirine : quel médicament puis-je prendre ?', 'I’m allergic to aspirin: which medication can I take?'],
          ],
        },
      ),
      culture(
        b('What stays behind the pharmacy counter', 'Pourquoi tout est chez le pharmacien'),
        b(
          'Unlike many countries where ibuprofen or nasal sprays sit in supermarket aisles, in France **even basic painkillers and cough syrups are sold only in pharmacies**! Your pharmacist will always ask about **allergies** and **other medicines** before handing you a box.',
          'Contrairement à d’autres pays où l’on trouve des antalgiques au supermarché, en France **tous les médicaments sont vendus uniquement en pharmacie**. Le pharmacien vérifie toujours vos **allergies** et traitements en cours.',
        ),
      ),
      flash(
        b('Over-the-counter remedies', 'Produits sans ordonnance'),
        [
          ['sans ordonnance', b('over the counter / no prescription', 'disponible sans papier du médecin')],
          ['des comprimés', b('tablets / pills', 'cachets à avaler avec de l’eau')],
          ['un sirop contre la toux', b('cough syrup', 'liquide contre la toux')],
          ['des pastilles', b('throat lozenges', 'bonbons médicaux à sucer')],
          ['des pansements', b('bandages / plasters', 'pour protéger une coupure ou ampoule')],
        ],
      ),
      mc(
        P.best,
        [
          'des pastilles pour la gorge',
          'des pansements pour les pieds',
          'une crème solaire',
          'un thermomètre',
        ],
        {
          fr: 'Vous avez la gorge irritée et sèche pendant une réunion. Que vous conseille le pharmacien ?',
          explain: b('Soothing throat lozenges are des pastilles pour la gorge.', 'Pour adoucir la gorge rapidement, on utilise des pastilles pour la gorge.'),
        },
      ),
      pairs(
        P.match,
        [
          ['une ordonnance', b('a medical prescription', 'document signé par le médecin')],
          ['un spray nasal', b('a nasal spray', 'spray pour déboucher le nez')],
          ['une crème apaisante', b('soothing cream', 'pommade contre irritation ou piqûre')],
          ['du désinfectant', b('antiseptic / disinfectant', 'liquide pour nettoyer une plaie')],
          ['allergique à', b('allergic to', 'intolérant à une substance')],
        ],
      ),
      mc(
        P.best,
        [
          'contre',
          'pour avoir',
          'avec',
          'chez',
        ],
        {
          fr: 'Bonjour madame, je cherche quelque chose ___ les maux de tête, sans ordonnance.',
          explain: b('Say quelque chose contre + symptom (something against/for a symptom).', 'On demande toujours quelque chose contre + symptôme (contre la toux, contre la douleur).'),
        },
      ),
      gap(
        P.complete,
        'Je voudrais un ___ contre la toux ___ ordonnance. Attention, je suis ___ à la pénicilline.',
        [['sirop'], ['sans'], ['allergique']],
        {
          choices: [
            ['sirop', 'pansement', 'thermomètre'],
            ['sans', 'avec', 'contre'],
            ['allergique', 'malade', 'bouché'],
          ],
          tr: 'I would like an over-the-counter cough syrup. Careful, I am allergic to penicillin.',
          explain: b('un sirop contre la toux, sans ordonnance (OTC), allergique à (allergic to).', 'un sirop contre la toux, sans ordonnance, être allergique à.'),
        },
      ),
      ord(
        P.order,
        'Je voudrais des pastilles pour la gorge sans ordonnance.',
        {
          tr: 'I would like some over-the-counter throat lozenges.',
          extra: ['ordonner'],
          explain: b('Je voudrais + des pastilles pour la gorge + sans ordonnance.', 'Je voudrais + des pastilles pour la gorge + sans ordonnance.'),
        },
      ),
    ],
    [
      b('Ask with: Vous avez quelque chose contre… sans ordonnance ?', 'Question type : Vous avez quelque chose contre… sans ordonnance ?'),
      b('Remedies: des comprimés, un sirop, des pastilles, un spray nasal, une crème, des pansements.', 'Soins : comprimés, sirop, pastilles, spray nasal, crème, pansements.'),
      b('Safety check: Je suis allergique à… (or Je n’ai aucune allergie).', 'Sécurité : Je suis allergique à… (ou Je n’ai aucune allergie).'),
    ],
    [
      ['sans ordonnance', b('over the counter', 'sans prescription médicale')],
      ['des comprimés', b('tablets / pills', 'médicaments solides à avaler')],
      ['un sirop', b('syrup', 'médicament liquide en flacon')],
      ['des pastilles', b('lozenges', 'comprimés à sucer pour la gorge')],
      ['des pansements', b('bandages / plasters', 'protection adhésive pour plaies')],
    ],
  ),

  lesson(
    C,
    3,
    ['dosage-and-pharmacist-dialogue', 'posologie-et-conseils-pharmacien'],
    b('Dosage advice & pharmacy dialogue', 'Posologie et dialogue au comptoir'),
    b('Understand how often and when to take medication, read label warnings, and talk smoothly with a pharmacist.', 'Comprendre fréquence, moments de prise et précautions d’emploi, et échanger avec le pharmacien.'),
    [
      b('Understand dosage frequency: matin et soir, trois fois par jour, toutes les six heures', 'Comprendre les fréquences : matin et soir, trois fois par jour, toutes les six heures'),
      b('Distinguish pendant (duration of treatment) from depuis (since when)', 'Distinguer pendant (durée du traitement) et depuis (début du symptôme)'),
      b('Write a clear request to a pharmacist explaining symptoms and asking for dosage advice', 'Rédiger une demande claire au pharmacien avec symptômes, durée et posologie'),
    ],
    13,
    [
      card(
        b('Reading dosage instructions (la posologie)', 'Comprendre la posologie'),
        b(
          'On the box, the pharmacist often writes **la posologie** (the dosage): **1 comprimé matin et soir** (1 tablet morning and night), **à prendre pendant les repas** (take with meals), **pendant cinq jours maximum** (for up to five days), and **ne pas dépasser trois par jour** (do not exceed three a day). If symptoms continue, **consultez un médecin** (see a doctor).',
          'Sur la boîte, le pharmacien note **la posologie** : **1 comprimé matin et soir**, **à prendre pendant les repas**, **pendant cinq jours maximum** et **ne pas dépasser trois par jour**. Si ça ne passe pas, **consultez un médecin**.',
        ),
        {
          table: {
            head: [b('Instruction', 'Consigne'), b('Meaning', 'Sens')],
            rows: [
              ['matin, midi et soir', b('morning, noon, and evening (3×/day)', 'trois prises dans la journée')],
              ['toutes les six heures', b('every six hours', 'intervalle de six heures entre deux prises')],
              ['au moment des repas', b('with meals', 'en mangeant')],
              ['pendant cinq jours', b('for five days (duration)', 'durée du traitement')],
              ['si les symptômes persistent', b('if symptoms persist', 'si les troubles continuent')],
            ],
          },
          ex: [
            ['Prenez un comprimé au moment des repas, matin et soir, pendant quatre jours.', 'Take one tablet with meals, morning and evening, for four days.'],
            ['Ne dépassez pas quatre comprimés par jour et buvez beaucoup d’eau.', 'Do not exceed four tablets per day and drink plenty of water.'],
          ],
        },
      ),
      trap(
        b('Depuis (symptom) vs. pendant (treatment)!', 'Depuis (symptôme) ou pendant (traitement) ?'),
        b(
          'Keep these two time words crystal clear: use **depuis** for how long you have been ill (**Je tousse depuis trois jours**), and use **pendant** for how long you must take the medicine (**Prenez ce sirop pendant cinq jours**).',
          'Distinguez bien : **depuis** indique depuis quand vous êtes malade (**Je tousse depuis trois jours**), tandis que **pendant** indique la durée prévue du traitement (**Prenez ce sirop pendant cinq jours**).',
        ),
      ),
      mc(
        b('The pharmacist writes: « 1 comprimé toutes les 8 heures, au moment des repas, ne pas dépasser 3 par jour. » What does this mean?', 'Le pharmacien note : « 1 comprimé toutes les 8 heures, au moment des repas, ne pas dépasser 3 par jour. » Que devez-vous faire ?'),
        [
          b('Take 1 tablet every 8 hours with food, max 3 per day.', 'Prendre 1 comprimé toutes les 8 heures en mangeant, sans dépasser 3 par jour.'),
          b('Take 3 tablets every morning before breakfast.', 'Prendre 3 comprimés chaque matin à jeun.'),
          b('Take 8 tablets at once before sleeping.', 'Prendre 8 comprimés d’un coup avant de dormir.'),
          b('Stop eating meals for three days.', 'Ne rien manger pendant trois jours.'),
        ],
        {
          explain: b('toutes les 8 heures = every 8h; au moment des repas = with meals; ne pas dépasser = max.', 'toutes les 8 heures = intervalle ; au moment des repas = en mangeant ; ne pas dépasser = maximum.'),
        },
      ),
      pairs(
        P.match,
        [
          ['la posologie', b('dosage instructions', 'dose et fréquence du médicament')],
          ['à jeun', b('on an empty stomach', 'avant de manger')],
          ['au coucher', b('at bedtime', 'juste avant de dormir')],
          ['ne pas dépasser', b('do not exceed', 'maximum autorisé')],
          ['consulter un médecin', b('to see a doctor', 'prendre rendez-vous médical')],
        ],
      ),
      dlg(
        b('Asking advice at the pharmacy', 'Demander conseil à la pharmacie'),
        b('You visit the pharmacy for a sore throat and mild cough.', 'Vous allez à la pharmacie pour un mal de gorge et une petite toux.'),
        [['Pharmacienne', 'f'], ['Vous', 'm']],
        [
          [0, 'Bonjour monsieur, je peux vous aider ?', 'Hello sir, can I help you?'],
          [1, {
            options: [
              'Bonjour madame. J’ai mal à la gorge et je tousse depuis trois jours.',
              'Bonjour. J’ai la gorge pendant trois jours sans médicament.',
              'Oui, donnez-moi trois ordonnances toutes les six heures.',
            ],
            explain: b('Describe ongoing symptoms with J’ai mal à la gorge et je tousse depuis trois jours.', 'Décrivez les symptômes en cours avec depuis : J’ai mal à la gorge et je tousse depuis trois jours.'),
          }],
          [0, 'D’accord. Vous avez de la fièvre ou des allergies ?', 'Okay. Do you have a fever or any allergies?'],
          [1, {
            options: [
              'Non, je n’ai pas de fièvre et je ne suis allergique à rien.',
              'Oui, je prends pendant deux heures de fièvre.',
              'Non, j’ai mal à l’allergie sans ordonnance.',
            ],
            explain: b('Answer clearly: Non, je n’ai pas de fièvre et je ne suis allergique à rien.', 'Répondez clairement : Non, je n’ai pas de fièvre et je ne suis allergique à rien.'),
          }],
          [0, 'Parfait. Je vous donne ces pastilles : prenez-en une trois fois par jour pendant cinq jours. Si ça continue, consultez un médecin.', 'Perfect. I’ll give you these lozenges: take one three times a day for five days. If it continues, see a doctor.'],
          [1, 'C’est bien noté, merci beaucoup pour vos conseils !', 'Got it, thank you very much for your advice!'],
        ],
      ),
      gap(
        P.complete,
        'Prenez une cuillère de sirop ___ et soir ___ cinq jours. Si les symptômes ___, consultez un médecin.',
        [['matin'], ['pendant'], ['persistent']],
        {
          choices: [
            ['matin', 'midi', 'tard'],
            ['pendant', 'depuis', 'sans'],
            ['persistent', 'allergiques', 'dépassent'],
          ],
          tr: 'Take one spoonful of syrup morning and evening for five days. If symptoms persist, see a doctor.',
          explain: b('matin et soir (morning & evening), pendant cinq jours (treatment duration), si les symptômes persistent.', 'matin et soir, pendant cinq jours (durée), si les symptômes persistent.'),
        },
      ),
      ord(
        P.order,
        'Prenez un comprimé matin et soir pendant cinq jours.',
        {
          tr: 'Take one tablet morning and evening for five days.',
          extra: ['depuis'],
          explain: b('Use pendant (not depuis) for a treatment duration: pendant cinq jours.', 'La durée d’un traitement prend toujours pendant : pendant cinq jours.'),
        },
      ),
      write(
        b('Ask the pharmacist for help', 'Expliquez votre besoin au pharmacien'),
        b('Write 3–4 sentences (25–55 words) to a pharmacist: state at least two mild symptoms and since when (depuis), mention allergies (or none), and ask for an over-the-counter remedy and dosage advice.', 'Écrivez 3 à 4 phrases (25–55 mots) adressées à un pharmacien : citez au moins deux symptômes légers avec depuis, précisez si vous avez des allergies et demandez un soin sans ordonnance ainsi que la posologie.'),
        25,
        55,
        [
          b('Mention two symptoms + depuis (e.g. depuis deux jours)', 'Citer deux symptômes + depuis'),
          b('State whether you have any allergies', 'Préciser l’absence ou la présence d’allergies'),
          b('Ask politely for an OTC remedy (sans ordonnance) and dosage (posologie)', 'Demander un produit sans ordonnance et la posologie'),
        ],
        'Bonjour madame. J’ai mal à la gorge et je tousse beaucoup depuis trois jours, mais je n’ai pas de fièvre. Je ne suis allergique à aucun médicament. Pouvez-vous me conseiller un sirop ou des pastilles sans ordonnance et m’indiquer la posologie, s’il vous plaît ?',
        { phrases: ['J’ai mal à', 'depuis', 'je n’ai pas de fièvre', 'allergique', 'sans ordonnance', 'posologie'] },
      ),
    ],
    [
      b('Dosage benchmarks: matin et soir, trois fois par jour, toutes les 6 heures, au moment des repas.', 'Posologie : matin et soir, trois fois par jour, toutes les 6 heures, au moment des repas.'),
      b('Use pendant for treatment duration (pendant cinq jours) and depuis for ongoing symptom start.', 'pendant = durée du traitement ; depuis = début du symptôme toujours actif.'),
      b('Standard safety note: Ne pas dépasser la dose ; si les symptômes persistent, consultez un médecin.', 'Précaution clé : Ne pas dépasser ; si les symptômes persistent, consultez un médecin.'),
    ],
    [
      ['la posologie', b('dosage instructions', 'mode et rythme de prise')],
      ['pendant cinq jours', b('for five days', 'durée d’un traitement')],
      ['au moment des repas', b('with meals', 'en mangeant')],
      ['ne pas dépasser', b('do not exceed', 'ne pas prendre davantage')],
      ['consulter un médecin', b('to see a doctor', 'prendre avis médical')],
    ],
  ),
];

export default lessons;
