import { tcfLab } from '../tcfLab';

const course = tcfLab('repair', {
  voice: 'f2',
  audio: 'J’étais venue pour faire réparer une lampe. Finalement, c’est moi qui l’ai réparée, avec les conseils d’un bénévole. Ce qui m’a plu, c’est de repartir capable de le refaire seule.',
  phrase: 'Je ne pensais pas pouvoir y arriver.',
  contrast: [
    ['Attente initiale', 'Confier la lampe à un spécialiste', 'Laisser quelqu’un d’autre faire le travail'],
    ['Expérience réelle', 'Rester aux côtés de la bénévole', 'Comprendre la panne'],
  ],
  listening: [
    'Quelle est la principale satisfaction de la participante ?',
    'Avoir appris à se débrouiller seule', 'Avoir acheté une lampe neuve', 'Avoir été servie rapidement', 'Avoir recruté un bénévole',
    '« Ce qui m’a plu » désigne le bénéfice personnel. Elle repart avec un savoir-faire.',
  ],
  look: 'article',
  passage: 'Au café réparation, personne ne promet de remettre chaque appareil en marche. Les bénévoles montrent comment repérer une panne et laissent les visiteurs essayer. Samedi, une radio est repartie muette. Son propriétaire savait enfin quelle pièce chercher.',
  reading: [
    'Pourquoi le cas de la radio illustre-t-il le but de l’atelier ?',
    'Le propriétaire a compris la panne malgré l’échec de la réparation.', 'La radio fonctionne à nouveau.', 'Un bénévole a acheté une pièce.', 'L’atelier rembourse les appareils irréparables.',
    'La radio reste muette, mais le visiteur sait quelle pièce chercher. L’apprentissage est un résultat en soi.',
  ],
  usage: [
    'La lampe que j’ai ___ fonctionne de nouveau.',
    'réparée', 'réparé', 'réparer',
    '« Que » reprend « la lampe », complément direct placé avant « ai réparée ». Le participe prend un e.',
  ],
  extension: [
    'Quelle conclusion transforme un récit d’atelier en recommandation argumentée ?',
    'Essayez cet atelier, vous apprendrez à diagnostiquer une panne.', 'La salle avait trois fenêtres.', 'J’y suis arrivée à midi.', 'Le bénévole portait un tablier.',
    'L’impératif s’adresse aux lecteurs et la suite précise le bénéfice attendu.',
  ],
  task: 'Pour le blogue du quartier, racontez votre visite au café réparation. Décrivez une difficulté, expliquez comment vous avez progressé et donnez votre avis aux lecteurs.',
  model: 'Samedi dernier, je suis entrée au café réparation avec une lampe qui ne s’allumait plus. Je comptais la laisser sur place et revenir une heure plus tard. À ma surprise, une bénévole m’a proposé de rester à ses côtés. Au début, je ne savais même pas comment décrire la panne. Elle m’a posé quelques questions et nous avons trouvé la cause du problème ensemble. Quand la lampe s’est enfin allumée, tout le monde a applaudi. Je suis surtout fière de pouvoir expliquer maintenant ce qui ne fonctionnait pas. Si vous avez un objet en panne, je vous conseille de tenter l’expérience. Même si vous repartez sans avoir terminé la réparation, vous aurez rencontré des voisins prêts à partager leurs connaissances et vous saurez par où commencer.',
});

export const about = course.about;
export default course.lessons;
