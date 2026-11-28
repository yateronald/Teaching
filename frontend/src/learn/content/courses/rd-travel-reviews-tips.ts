import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, dlg, doc, flash, gap, lesson, mc, ord, pairs, sort, tip, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'French travellers often write polite, measured reviews where a warm compliment hides a real warning. Learn to separate genuine strengths from subtle caveats across hotel reviews, holiday flat listings, and rail forum tips.',
    'Les voyageurs francophones rédigent souvent des avis nuancés où un compliment poli cache une vraie réserve. Apprenez à distinguer les atouts réels des avertissements discrets dans les avis d’hôtels, locations et forums de train.',
  ),
  outcomes: [
    b('Read between the lines of lukewarm hotel phrases like correct sans plus and un bémol', 'Décoder les formules réservées comme correct sans plus ou un petit bémol'),
    b('Spot dealbreakers hidden in flat ads and guest reviews (floor, stairs, paid parking)', 'Repérer les contraintes cachées dans les annonces de location (étage, escalier, stationnement)'),
    b('Understand French train-forum advice on tight transfers, quiet cars, and seat reservations', 'Comprendre les conseils de trajet sur les correspondances serrées et les voitures calmes'),
    b('Write a balanced traveller review highlighting one strength and one polite reserve', 'Rédiger un avis équilibré présentant un point fort et une réserve mesurée'),
  ],
};

const HOTEL_REVIEWS: Doc = {
  look: 'article',
  title: b('Verified guest reviews – Hôtel du Port', 'Avis vérifiés – Hôtel du Port'),
  text: 'Avis 1 – Claire M. (4/5)\n« Emplacement idéal à deux pas du port et du tram. Le personnel est aux petits soins dès l’arrivée. Seul bémol : les chambres côté rue restent bruyantes le samedi soir, et la salle de bain paraît un peu datée. Petit-déjeuner correct sans plus. »\n\nAvis 2 – Antoine R. (3/5)\n« Propre et calme côté cour intérieure ! En revanche, pas de climatisation sous les toits en juillet, et Wi-Fi capricieux au 4e étage. Dommage pour le prix. »',
};

const FLAT_REVIEW: Doc = {
  look: 'ad',
  title: b('Old-town studio – Listing & Guest note', 'Studio centre historique – Annonce et avis'),
  text: 'Annonce : « Studio lumineux et plein de charme, cœur piéton, literie neuve, cuisine équipée. »\n\nAvis d’une voyageuse (Sophie L.) :\n« L’appartement est conforme aux photos et très propre. Attention toutefois : il est situé au 4e étage sans ascenseur, avec un escalier raide et étroit ! Le quartier est vivant mais le stationnement est payant partout autour. Pratique sans grosse valise. »',
};

const RAIL_FORUM: Doc = {
  look: 'sms',
  title: b('Rail forum – Paris to Marseille', 'Forum train – Paris à Marseille'),
  text: 'Marc_38 : Je fais Paris → Nice vendredi. Mieux vaut prendre le TGV direct ou changer à Lyon Part-Dieu avec 12 min de correspondance ?\n\nNadine_Voyage : Évite la correspondance de 12 min à Part-Dieu ! La gare est immense et les quais sont souvent loin. Prends le train direct ou garde au moins 25 min entre deux trains.\n\nLucas_SNCF : D’accord avec Nadine ! Et si tu travailles à bord, choisis « espace calme » (voiture 2) plutôt que la voiture-bar, beaucoup plus agitée. Pense aussi à composter ou valider ton billet papier avant de monter.',
};

const C = 'rd-travel-reviews-tips';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['decoding-hotel-reviews', 'decoder-les-avis-d-hotels'],
    b('Decoding hotel reviews', 'Décoder les avis d’hôtels'),
    b('Spot polite French understatement and separate true hotel strengths from quiet warnings.', 'Distinguer véritables qualités et réserves polies dans les avis d’hôtels français.'),
    [
      b('Recognise cautious phrases like correct sans plus and un peu daté', 'Reconnaître des formules réservées comme correct sans plus et un peu daté'),
      b('Read praise cues like à deux pas de and aux petits soins', 'Repérer des éloges sincères comme à deux pas de et aux petits soins'),
      b('Identify room-choice advice (street side vs courtyard side)', 'Comprendre les conseils de chambre (côté rue ou côté cour)'),
    ],
    13,
    [
      card(
        b('Polite French criticism in reviews', 'La réserve polie dans les avis'),
        b(
          'French reviewers rarely use all-caps rage. Instead, they signal disappointment gently: **correct sans plus** (passable, nothing special), **un peu daté** (old/worn), **seul bémol** (the one downside), **capricieux** (unreliable), and **dommage pour le prix** (too expensive for what you get).',
          'Les voyageurs francophones nuancent souvent leurs critiques : **correct sans plus** (passable, sans charme), **un peu daté** (vieillot), **seul bémol** (seul défaut), **capricieux** (qui marche par intermittence) et **dommage pour le prix** (trop cher pour la prestation).',
        ),
        {
          ex: [
            ['L’hôtel est à deux pas du port.', 'The hotel is steps away from the harbour.'],
            ['Le personnel est aux petits soins.', 'The staff is super attentive.'],
            ['Le petit-déjeuner reste correct sans plus.', 'Breakfast is just okay, nothing special.'],
          ],
        },
      ),
      flash(
        b('Review code words', 'Les codes des avis'),
        [
          ['à deux pas de', b('just steps away from', 'tout près à pied')],
          ['aux petits soins', b('very attentive and helpful', 'très attentionné')],
          ['un bémol', b('a drawback / downside', 'un point négatif')],
          ['correct sans plus', b('average / nothing special', 'passable mais banal')],
          ['un peu daté', b('somewhat outdated / worn', 'un peu ancien ou démodé')],
          ['côté cour', b('facing the inner courtyard (quieter)', 'donnant sur la cour intérieure')],
        ],
      ),
      doc(
        HOTEL_REVIEWS,
        b('According to Claire, which rooms can be noisy on Saturday night?', 'Selon Claire, quelles chambres sont bruyantes le samedi soir ?'),
        [
          b('The rooms facing the street', 'Les chambres donnant sur la rue'),
          b('The rooms overlooking the courtyard', 'Les chambres côté cour intérieure'),
          b('All rooms on the 4th floor', 'Toutes les chambres du 4e étage'),
          b('The rooms next to the breakfast hall', 'Les chambres près de la salle du petit-déjeuner'),
        ],
        {
          explain: b('Claire warns: « les chambres côté rue restent bruyantes le samedi soir ».', 'Claire précise : « les chambres côté rue restent bruyantes le samedi soir ».'),
        },
      ),
      doc(
        HOTEL_REVIEWS,
        b('What problem did Antoine mention for a hot July stay on the 4th floor?', 'Quel problème Antoine signale-t-il en juillet au 4e étage ?'),
        [
          b('No air conditioning and unreliable Wi-Fi', 'Pas de climatisation et un Wi-Fi instable'),
          b('Noisy tram outside the courtyard window', 'Un tramway très bruyant côté cour'),
          b('Rude staff and dirty towels', 'Un personnel désagréable et des draps sales'),
          b('No breakfast served on weekends', 'Aucun petit-déjeuner servi le week-end'),
        ],
        {
          explain: b('Antoine notes « pas de climatisation sous les toits en juillet » and « Wi-Fi capricieux ».', 'Antoine signale l’absence de climatisation sous les toits et un Wi-Fi capricieux.'),
        },
      ),
      sort(
        b('Sort each phrase into Genuine Praise or Polite Warning.', 'Classez chaque phrase : compliment réel ou réserve polie ?'),
        [b('Genuine praise', 'Compliment réel'), b('Polite warning', 'Réserve polie')],
        [
          ['Emplacement idéal à deux pas du port', 0],
          ['Personnel aux petits soins', 0],
          ['Propre et calme côté cour', 0],
          ['Petit-déjeuner correct sans plus', 1],
          ['Salle de bain un peu datée', 1],
          ['Wi-Fi capricieux au 4e étage', 1],
        ],
      ),
      pairs(
        P.match,
        [
          ['en revanche', b('on the other hand', 'par contre')],
          ['sous les toits', b('top floor / under the eaves', 'au dernier étage sous le toit')],
          ['dommage pour le prix', b('a shame given the price', 'décevant vu le tarif')],
          ['côté rue', b('street-facing', 'donnant sur la rue')],
        ],
      ),
      gap(
        P.complete,
        'L’emplacement est parfait, mais le seul ___ est le bruit ___ rue.',
        [['bémol'], ['côté']],
        {
          choices: [
            ['bémol', 'port', 'tram'],
            ['côté', 'sous', 'sans'],
          ],
          explain: b('Seul bémol = only downside; côté rue = facing the street.', 'Seul bémol indique le point faible ; côté rue indique l’orientation.'),
        },
      ),
      ord(
        P.order,
        'La chambre côté cour est calme mais un peu datée.',
        {
          tr: 'The courtyard-facing room is quiet but a bit outdated.',
          extra: ['bruyante'],
          explain: b('La chambre côté cour + est calme + mais un peu datée.', 'La chambre côté cour + est calme + mais un peu datée.'),
        },
      ),
    ],
    [
      b('correct sans plus, un peu daté, and capricieux signal polite disappointment.', 'correct sans plus, un peu daté et capricieux annoncent une déception polie.'),
      b('côté cour usually means quieter than côté rue.', 'côté cour est en général beaucoup plus calme que côté rue.'),
      b('seul bémol / en revanche introduce the main catch right after praise.', 'seul bémol et en revanche introduisent la réserve juste après les éloges.'),
    ],
    [
      ['un bémol', b('a downside', 'un point faible')],
      ['correct sans plus', b('passable / nothing special', 'moyen sans éclat')],
      ['capricieux', b('temperamental / unreliable', 'qui fonctionne de façon irrégulière')],
      ['aux petits soins', b('very attentive', 'très attentif aux clients')],
    ],
  ),

  lesson(
    C,
    2,
    ['vacation-flat-tips-and-warnings', 'avis-sur-les-locations-de-vacances'],
    b('Holiday flat ads & guest comments', 'Locations de vacances et avis d’hôtes'),
    b('Cross-check glowing flat listings against real guest comments on stairs, noise, and parking.', 'Comparer l’annonce flatteuse d’un logement et les avis précis sur l’escalier, le bruit ou le parking.'),
    [
      b('Read housing features like literie neuve, lumineux, and conforme aux photos', 'Comprendre les atouts d’annonce comme literie neuve et conforme aux photos'),
      b('Spot practical caveats like sans ascenseur, escalier raide, and stationnement payant', 'Repérer les limites pratiques : sans ascenseur, escalier raide, stationnement payant'),
      b('Infer what “quartier vivant” often hints at for light sleepers', 'Comprendre ce que « quartier vivant » implique souvent la nuit'),
    ],
    13,
    [
      tip(
        b('Ad language vs guest reality', 'Langage d’annonce contre réalité terrain'),
        b(
          'Listings highlight **plein de charme** (full of character) and **quartier vivant** (lively neighbourhood). Guest reviews translate that into practical detail: **sans ascenseur** (no lift), **escalier raide** (steep stairs), or noise at night. **Conforme aux photos** confirms the photos are honest!',
          'Les annonces vantent un logement **plein de charme** dans un **quartier vivant**. Les avis traduisent cela en détails concrets : **sans ascenseur**, **escalier raide** ou bruit nocturne. **Conforme aux photos** confirme au moins que les images sont fidèles !',
        ),
      ),
      doc(
        FLAT_REVIEW,
        b('What makes this flat awkward if you travel with a heavy suitcase?', 'Qu’est-ce qui rend ce studio difficile avec une grosse valise ?'),
        [
          b('It is on the 4th floor with no lift and steep, narrow stairs.', 'Il est au 4e étage sans ascenseur avec un escalier raide et étroit.'),
          b('The flat looks completely different from the photos.', 'Le studio ne correspond pas du tout aux photos.'),
          b('The kitchen has no fridge or cooking plates.', 'La cuisine n’a ni réfrigérateur ni plaques.'),
          b('Cars are banned from the entire city.', 'Les voitures sont interdites dans toute la ville.'),
        ],
        {
          explain: b('Sophie highlights 4e étage sans ascenseur + escalier raide et étroit, concluding « Pratique sans grosse valise ».', 'Sophie signale 4e étage sans ascenseur et escalier raide, d’où « Pratique sans grosse valise ».'),
        },
      ),
      doc(
        FLAT_REVIEW,
        b('What can you expect if you arrive by car?', 'À quoi faut-il s’attendre si vous venez en voiture ?'),
        [
          b('You will have to pay for parking in the area.', 'Il faudra payer pour se garer dans le quartier.'),
          b('Free private parking is included below the flat.', 'Une place privée gratuite est incluse en bas.'),
          b('You can drive straight to the door inside the pedestrian zone.', 'On peut rouler jusqu’à la porte dans la rue piétonne.'),
          b('Parking is free on weekday evenings only.', 'Le stationnement est gratuit en semaine le soir.'),
        ],
        {
          explain: b('The listing is in a cœur piéton and Sophie adds: « le stationnement est payant partout autour ».', 'L’annonce est au cœur piéton et Sophie précise que le stationnement est payant partout autour.'),
        },
      ),
      flash(
        b('Rental review vocabulary', 'Vocabulaire des locations'),
        [
          ['conforme aux photos', b('true to the photos', 'fidèle aux images de l’annonce')],
          ['la literie', b('bedding / mattress quality', 'matelas et linge de lit')],
          ['sans ascenseur', b('no elevator / walk-up', 'accès uniquement par les escaliers')],
          ['raide et étroit', b('steep and narrow', 'pentu et peu large')],
          ['stationnement payant', b('paid parking', 'parking non gratuit')],
        ],
      ),
      pairs(
        P.match,
        [
          ['lumineux', b('bright / sunlit', 'qui reçoit beaucoup de lumière')],
          ['cœur piéton', b('pedestrian centre', 'zone réservée aux piétons')],
          ['attention toutefois', b('however, watch out', 'il faut tout de même noter')],
          ['quartier vivant', b('lively area', 'quartier animé')],
        ],
      ),
      gap(
        P.complete,
        'Le studio est ___ aux photos, mais l’escalier ___ reste fatigant avec des valises.',
        [['conforme'], ['raide']],
        {
          choices: [
            ['conforme', 'payant', 'piéton'],
            ['raide', 'neuf', 'lumineux'],
          ],
          explain: b('Conforme aux photos = accurate photos; escalier raide = steep staircase.', 'Conforme aux photos = fidèle aux images ; escalier raide = marches abruptes.'),
        },
      ),
      dlg(
        b('Comparing two holiday flats', 'Comparer deux locations de vacances'),
        b('Camille and Léo decide between two flats after reading guest reviews.', 'Camille et Léo comparent deux studios d’après les avis.'),
        [['Camille', 'f'], ['Léo', 'm']],
        [
          [0, 'Le studio du centre a l’air super sur les photos ! On réserve ?', 'The downtown studio looks great in the photos! Shall we book?'],
          [1, {
            options: [
              'Attends : les avis disent qu’il est au 4e sans ascenseur et qu’il n’y a pas de parking gratuit.',
              'Oui, le stationnement est inclus dans le cœur piéton.',
              'Non, les avis disent que la literie est très sale.',
            ],
            explain: b('Guest reviews flagged 4th floor walk-up and paid parking nearby.', 'Les avis signalent un 4e étage sans ascenseur et du stationnement payant.'),
          }],
          [0, 'Ah oui, avec nos grosses valises, ce serait galère ! Regardons celui près du parc alors.', 'Oh right, with our big suitcases that would be tough! Let’s check the one near the park then.'],
          [1, 'Bonne idée : là-bas la rue est calme et la place de parking est incluse.', 'Good idea: over there the street is quiet and a parking spot is included.'],
        ],
      ),
      ord(
        P.order,
        'Attention le quartier reste très animé le soir.',
        {
          tr: 'Watch out, the neighbourhood stays very lively in the evening.',
          extra: ['calme'],
          explain: b('Attention + le quartier + reste très animé + le soir.', 'Attention + le quartier + reste très animé + le soir.'),
        },
      ),
    ],
    [
      b('Cross-check listing promises (plein de charme, vivant) against guest specifics.', 'Comparez toujours les formules flatteuses aux remarques pratiques des voyageurs.'),
      b('conforme aux photos = honest photos; sans ascenseur = walk-up.', 'conforme aux photos = images fidèles ; sans ascenseur = pas d’ascenseur.'),
      b('Watch for hidden car or luggage friction: cœur piéton and escalier raide.', 'Repérez les contraintes pratiques : cœur piéton, escalier raide, parking payant.'),
    ],
    [
      ['conforme aux photos', b('matches the photos', 'fidèle aux photos publiées')],
      ['la literie', b('bed and mattress', 'matelas, oreillers et draps')],
      ['sans ascenseur', b('walk-up / no lift', 'sans élévateur')],
      ['stationnement payant', b('paid parking', 'parking payant dans la rue ou en parc')],
    ],
  ),

  lesson(
    C,
    3,
    ['train-and-route-forum-tips', 'conseils-de-trajet-et-forums'],
    b('Train & route forum tips', 'Conseils de trajet et forums'),
    b('Read traveller forum advice on transfers, quiet cars, and ticket validation.', 'Lire les conseils d’habitués sur les correspondances, les voitures calmes et les billets.'),
    [
      b('Evaluate transfer time warnings like 12 min de correspondance', 'Évaluer les alertes sur les correspondances courtes'),
      b('Identify train car tips such as espace calme vs voiture-bar', 'Repérer les conseils de placement : espace calme ou voiture-bar'),
      b('Write a balanced traveller review combining one pro and one warning', 'Écrire un avis de voyageur nuancé avec un atout et une mise en garde'),
    ],
    13,
    [
      card(
        b('Reading French rail & route forums', 'Lire les forums de voyageurs'),
        b(
          'On French travel forums, locals warn you about **correspondances serrées** (tight train connections) at huge hubs like Lyon Part-Dieu. They also recommend **espace calme** (quiet zone) over **voiture-bar** (dining car, often noisy) and remind riders to **valider / composter** paper tickets before boarding.',
          'Sur les forums ferroviaires, les habitués préviennent contre les **correspondances serrées** dans les grandes gares comme Lyon Part-Dieu. Ils conseillent l’**espace calme** plutôt que la **voiture-bar** (plus bruyante) et rappellent de **valider / composter** un billet papier avant de monter.',
        ),
        {
          ex: [
            ['Douze minutes de correspondance, c’est trop juste !', 'Twelve minutes for a transfer is too tight!'],
            ['Choisis la voiture calme pour travailler tranquillement.', 'Pick the quiet car to work in peace.'],
            ['Garde au moins vingt-cinq minutes entre deux trains.', 'Keep at least twenty-five minutes between two trains.'],
          ],
        },
      ),
      doc(
        RAIL_FORUM,
        b('Why does Nadine advise Marc against the 12-minute connection in Lyon?', 'Pourquoi Nadine déconseille-t-elle la correspondance de 12 min à Lyon ?'),
        [
          b('The station is huge and platforms can be far apart.', 'La gare est immense et les quais sont souvent éloignés.'),
          b('There are no direct trains between Paris and Nice.', 'Il n’existe aucun train direct entre Paris et Nice.'),
          b('The ticket desk closes 25 minutes before departure.', 'Le guichet ferme 25 minutes avant le départ.'),
          b('The 12-minute connection costs twice as much.', 'La correspondance de 12 minutes coûte deux fois plus cher.'),
        ],
        {
          explain: b('Nadine explains: « La gare est immense et les quais sont souvent loin ».', 'Nadine explique que la gare est immense et les quais souvent éloignés.'),
        },
      ),
      doc(
        RAIL_FORUM,
        b('Which advice does Lucas give if Marc wants to work on the train?', 'Quel conseil Lucas donne-t-il si Marc veut travailler dans le train ?'),
        [
          b('Book the quiet area in car 2 rather than near the bar car.', 'Choisir l’espace calme en voiture 2 plutôt que la voiture-bar.'),
          b('Sit right inside the bar car to use free Wi-Fi.', 'S’installer dans la voiture-bar pour avoir le Wi-Fi gratuit.'),
          b('Wait until after Lyon to validate his paper ticket.', 'Attendre après Lyon pour valider son billet papier.'),
          b('Take the slower regional train instead of the TGV.', 'Prendre un train régional plus lent au lieu du TGV.'),
        ],
        {
          explain: b('Lucas recommends « espace calme (voiture 2) » and calls the bar car « beaucoup plus agitée ».', 'Lucas conseille l’« espace calme » (voiture 2), la voiture-bar étant bien plus agitée.'),
        },
      ),
      sort(
        b('Sort each forum note into Recommended Tip or Risk / Warning.', 'Classez chaque conseil du forum : bonne pratique ou risque à éviter ?'),
        [b('Recommended tip', 'Conseil utile'), b('Risk / warning', 'Risque ou alerte')],
        [
          ['Prendre un train direct', 0],
          ['Garder au moins 25 min de correspondance', 0],
          ['Choisir l’espace calme (voiture 2)', 0],
          ['Correspondance de 12 min à Part-Dieu', 1],
          ['S’installer près de la voiture-bar pour travailler', 1],
        ],
      ),
      pairs(
        P.match,
        [
          ['le quai', b('train platform', 'bord où s’arrête le train')],
          ['la correspondance', b('transfer / connection', 'changement de train')],
          ['la voiture-bar', b('café / dining car', 'voiture où l’on achète à boire')],
          ['composter / valider', b('to stamp / validate a ticket', 'valider son billet avant le départ')],
        ],
      ),
      gap(
        P.complete,
        'Évite les ___ trop courtes dans une grande gare et préfère un train ___ si possible.',
        [['correspondances'], ['direct']],
        {
          choices: [
            ['correspondances', 'voitures', 'quais'],
            ['direct', 'bruyant', 'daté'],
          ],
          explain: b('Avoid short connections (correspondances) and prefer a direct train.', 'On évite les correspondances trop courtes et on choisit un train direct.'),
        },
      ),
      mc(
        P.meaning,
        [
          b('much busier and noisier', 'beaucoup plus animée et bruyante'),
          b('completely empty and quiet', 'entièrement vide et silencieuse'),
          b('closed for repairs', 'fermée pour travaux'),
          b('reserved for first-class passengers', 'réservée à la première classe'),
        ],
        {
          fr: 'la voiture-bar, beaucoup plus agitée',
          explain: b('Agitée describes a lively, restless, noisy space with people walking through.', 'Agitée désigne un espace animé, bruyant, avec beaucoup de passage.'),
        },
      ),
      write(
        b('Write a balanced travel review', 'Rédigez un avis de voyageur nuancé'),
        b('Write 30–55 words reviewing a hotel, flat, or train trip. Include at least one clear strength and one polite warning (using mais, seul bémol, or attention toutefois).', 'Écrivez 30 à 55 mots pour donner votre avis sur un hôtel, une location ou un train. Incluez au moins un vrai point fort et une réserve polie (avec mais, seul bémol ou attention toutefois).'),
        30,
        55,
        [
          b('Mention one genuine positive feature', 'Citer un point positif concret'),
          b('Add one polite caveat or practical warning', 'Ajouter une réserve polie ou une alerte pratique'),
          b('Offer a helpful tip for future travellers', 'Donner un conseil utile aux prochains voyageurs'),
        ],
        'Hôtel très bien placé à deux pas de la gare, avec un personnel aux petits soins. Seul bémol : les chambres côté rue sont un peu bruyantes le soir. Demandez une chambre côté cour pour bien dormir !',
      ),
    ],
    [
      b('A 12-minute correspondance in a major French hub is often risky when platforms are far apart.', 'Une correspondance de 12 min en grande gare est risquée si les quais sont éloignés.'),
      b('espace calme = quiet car; voiture-bar = noisier café car.', 'espace calme = zone silencieuse ; voiture-bar = voiture plus animée.'),
      b('Pense à + infinitive is the classic forum phrasing for friendly practical advice.', 'Pense à + infinitif introduit les conseils pratiques sur les forums.'),
    ],
    [
      ['la correspondance', b('connection / transfer', 'changement d’un train à un autre')],
      ['le quai', b('platform', 'quai d’embarquement')],
      ['la voiture-bar', b('bar / buffet car', 'voiture restauration')],
      ['agité', b('restless / noisy', 'animé et bruyant')],
    ],
  ),
];

export default lessons;
