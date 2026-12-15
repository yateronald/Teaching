import { tcfLab } from '../tcfLab';

const course = tcfLab('night', {
  voice: 'm',
  audio: 'Les couchettes partent en quelques heures et pourtant le train circule à moitié vide. Le paradoxe n’est qu’apparent : ce qui reste en vente, ce sont des places assises pour un trajet de onze heures. La demande existe, mais pas pour ce qu’on lui propose.',
  phrase: 'L’offre ne correspond guère à la demande.',
  contrast: [
    ['Observable dans les ventes', 'Couchettes épuisées', 'Places assises invendues'],
    ['À vérifier auprès des voyageurs', 'Choix de l’avion', 'Abandon du déplacement'],
  ],
  listening: [
    'Comment la personne explique-t-elle les nombreuses places libres dans le train ?',
    'Les places restantes ne répondent pas au besoin de dormir.', 'Les voyageurs ignorent que les couchettes sont en vente.', 'Le trajet a été raccourci.', 'Les places assises sont plus chères que les couchettes.',
    'L’opposition entre deux types de places résout le paradoxe apparent du train à moitié vide.',
  ],
  look: 'article',
  passage: 'Le comité recommande la suppression du train de nuit. Les sièges inoccupés, écrit-il, constituent autant de preuves que le public lui préfère désormais l’avion. Curieusement, le rapport ne dit mot des voyageurs qui, faute de couchette, renoncent au déplacement. On les aura sans doute comptés parmi les passagers aériens.',
  reading: [
    'De quelle hypothèse l’auteur se moque-t-il en évoquant les passagers aériens ?',
    'Toute personne absente du train aurait choisi l’avion.', 'Les couchettes seraient plus nombreuses que les sièges.', 'Le comité aurait renoncé à son rapport.', 'Les avions circuleraient uniquement la nuit.',
    'Le futur antérieur conjectural « on les aura comptés » ridiculise l’effacement d’une troisième possibilité, celle de ne pas partir.',
  ],
  usage: [
    '___ couchette disponible, elle a renoncé au voyage.',
    'Faute de', 'Grâce à la', 'À force de',
    '« Faute de » introduit le manque qui empêche l’action. « À force de » marquerait plutôt la répétition.',
  ],
  extension: [
    'Quelle observation mettrait le plus directement à l’épreuve l’argument du comité ferroviaire ?',
    'Le choix réel des personnes qui ne trouvent pas de couchette', 'La capacité totale des avions du pays', 'Le tarif moyen des repas servis à bord', 'La fréquence des annonces en gare',
    'Seul le comportement de ce groupe permet de tester l’hypothèse d’un report sur l’avion.',
  ],
  task: 'Rédigez une brève réponse au comité. Identifiez son présupposé, proposez une autre explication et indiquez une donnée utile.',
  model: 'Le rapport suppose que tout siège vide correspond à un client gagné par une compagnie aérienne. Or une personne qui ne trouve pas de couchette peut tout aussi bien renoncer à voyager. Avant de supprimer la ligne, examinons les demandes de couchettes non satisfaites et interrogeons les voyageurs concernés sur la solution qu’ils ont réellement retenue.',
});

export const about = course.about;
export default course.lessons;
