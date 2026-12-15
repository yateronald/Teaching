import { tcfLab } from '../tcfLab';

const course = tcfLab('algorithm', {
  voice: 'f',
  audio: 'Ce que je reproche à la recommandation automatique, ce n’est pas de se tromper sur mes goûts. C’est de tomber si souvent juste que je finis par prendre pour les limites de ma curiosité celles du catalogue qu’on a bien voulu me présenter.',
  phrase: 'La pertinence peut appauvrir la découverte.',
  contrast: [
    ['Bénéfice envisagé', 'Visibilité des petits éditeurs', 'Rencontre avec un titre confidentiel'],
    ['Limite soulevée', 'Exclusion invisible de certains livres', 'Curiosité réduite au profil établi'],
  ],
  listening: [
    'En quoi la critique du système de recommandation est-elle paradoxale ?',
    'La justesse des suggestions peut enfermer le lecteur dans une offre limitée.', 'L’algorithme ne tient aucun compte de ses goûts.', 'Le catalogue est trop vaste pour être consulté.', 'Les recommandations sont toutes inexactes.',
    'La tournure « ce n’est pas… c’est… » déplace la critique de l’erreur vers la réussite répétée du système.',
  ],
  look: 'article',
  passage: 'Texte 1. Face à des milliers de titres, le classement personnalisé donne aux petits éditeurs une chance de rencontrer leurs lecteurs. Sans ce filtre, les ouvrages les plus visibles occuperaient tout l’espace.\n\nTexte 2. Il arrive que le filtre déniche une merveille. Il reste que nous ignorons quels livres, écartés en amont, auraient pu nous surprendre. L’enjeu tient moins au goût du lecteur qu’au pouvoir de définir ses choix possibles.',
  reading: [
    'Quelle proposition pourrait convenir aux deux auteurs ?',
    'Un filtre peut faire découvrir un ouvrage peu connu.', 'Tout classement garantit la diversité.', 'Il faudrait supprimer toute sélection.', 'Les grands éditeurs ne profitent jamais de la visibilité.',
    'Le second texte accorde au filtre une capacité de découverte sans lui abandonner la définition du champ des possibles.',
  ],
  usage: [
    'Si pertinente qu’elle ___, une sélection réduit le champ visible.',
    'soit', 'est', 'sera',
    'La concession « si + adjectif + que » se construit ici avec le subjonctif.',
  ],
  extension: [
    'Quelle transition restitue le point de désaccord sur les recommandations sans opposer mécaniquement les auteurs ?',
    'La découverte fait consensus comme possibilité, mais son coût en choix invisibles divise.', 'Le premier aime les livres, le second les refuse.', 'La personnalisation est unanimement rejetée.', 'Les deux auteurs excluent toute découverte fortuite.',
    'La concession partagée porte sur une possibilité. Le désaccord tient au hors-champ de la sélection.',
  ],
  task: 'Pour une revue culturelle, restituez les deux points de vue sur la recommandation de livres, puis proposez une façon de préserver la découverte sans renoncer à la sélection.',
  model: 'Pour le premier auteur, la personnalisation corrige une inégalité de visibilité en mettant certains titres confidentiels à la portée de leurs lecteurs. Le second lui reconnaît ce mérite ponctuel, mais s’interroge sur le pouvoir de soustraire au regard des œuvres dont personne ne soupçonnera ensuite l’absence.\n\nJe conserverais les suggestions personnalisées, à condition que le lecteur puisse momentanément se défaire du portrait que le site a dressé de lui. Une librairie pourrait, par exemple, juxtaposer à la sélection habituelle une étagère confiée chaque semaine à une bibliothèque différente, sans tenir compte des achats antérieurs. Il ne suffirait pourtant pas de compter les clics pour juger cette expérience. Un livre déconcertant peut rester longtemps sur une liste avant de trouver son lecteur. Demandons plutôt aux abonnés quels auteurs ils auraient été incapables de chercher par leur nom.',
});

export const about = course.about;
export default course.lessons;
