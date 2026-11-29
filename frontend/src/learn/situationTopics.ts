import { b, type CategoryMeta } from './types';

type SituationTopic = Pick<CategoryMeta, 'id' | 'slug' | 'name' | 'description' | 'image'>;

export const SITUATION_TOPICS: Record<string, SituationTopic> = {
  sport: {
    id: 'sport', slug: { en: 'sports-french', fr: 'sport' },
    name: b("Sport & Teamwork", "Sport et esprit d’équipe"),
    description: b("Practise French at training, on match day and in the life of a club.", "Pratiquez le français à l’entraînement, les jours de match et dans la vie d’un club."),
    image: 'course-scene-referee',
  },
  business: {
    id: 'business', slug: { en: 'business-french', fr: 'entreprise' },
    name: b("Business & the Workplace", "Entreprise et vie professionnelle"),
    description: b("Communicate clearly from first-day introductions to negotiations and company announcements.", "Communiquez avec clarté du premier jour aux négociations et aux annonces d’entreprise."),
    image: 'course-scene-late-invoice',
  },
  culture: {
    id: 'culture', slug: { en: 'culture-in-french', fr: 'culture-et-arts' },
    name: b("Culture & the Arts", "Culture et arts"),
    description: b("Find your way through museums, workshops, archives, theatre and criticism.", "Trouvez vos mots au musée, en atelier, aux archives et face à une critique de spectacle."),
    image: 'course-scene-archive-photo',
  },
  travel: {
    id: 'travel', slug: { en: 'travel-in-french', fr: 'voyages-et-mobilite' },
    name: b("Travel & Mobility", "Voyages et mobilité"),
    description: b("Find departures, navigate disruptions and understand the choices behind a journey.", "Repérez les départs, gérez les imprévus et analysez les choix qui orientent un voyage."),
    image: 'course-scene-delayed-baggage',
  },
  environment: {
    id: 'environment', slug: { en: 'environment-in-french', fr: 'environnement' },
    name: b("Environment & Daily Choices", "Environnement et gestes du quotidien"),
    description: b("Discuss daily habits, shared resources and the evidence behind environmental decisions.", "Parlez des gestes du quotidien, des ressources partagées et des données qui éclairent les décisions environnementales."),
    image: 'course-scene-courtyard-compost',
  },
  food: {
    id: 'food', slug: { en: 'food-in-french', fr: 'alimentation-et-accueil' },
    name: b("Food & Hospitality", "Alimentation et accueil"),
    description: b("Order, compare flavours and explain how food reaches the table.", "Commandez, comparez les saveurs et expliquez le parcours des aliments jusqu’à la table."),
    image: 'course-scene-food-waste-kitchen',
  },
  technology: {
    id: 'technology', slug: { en: 'technology-in-french', fr: 'vie-numerique' },
    name: b("Technology & Digital Life", "Technologie et vie numérique"),
    description: b("Get help with everyday devices and ask better questions about digital systems.", "Trouvez de l’aide avec vos appareils et posez des questions précises sur les systèmes numériques."),
    image: 'course-scene-group-mute',
  },
  wellbeing: {
    id: 'wellbeing', slug: { en: 'wellbeing-in-french', fr: 'sante-et-bien-etre' },
    name: b("Health & Wellbeing", "Santé et bien-être"),
    description: b("Express practical needs, make clear requests and interpret claims about wellbeing.", "Exprimez vos besoins, formulez des demandes précises et interprétez les discours sur le bien-être."),
    image: 'course-scene-screen-breaks',
  },
  community: {
    id: 'community', slug: { en: 'community-in-french', fr: 'vie-de-quartier' },
    name: b("Neighbourhood & Civic Life", "Quartier et vie citoyenne"),
    description: b("Handle everyday exchanges and take part in decisions about your neighbourhood.", "Gérez les échanges du quotidien et participez aux décisions de votre quartier."),
    image: 'course-scene-tenant-repair',
  },
  study: {
    id: 'study', slug: { en: 'study-in-french', fr: 'etudes-et-recherche' },
    name: b("Learning & Research", "Études et recherche"),
    description: b("Work with classmates, evaluate sources and discuss how knowledge is shared.", "Travaillez avec vos camarades, évaluez vos sources et discutez de la transmission des savoirs."),
    image: 'course-scene-oral-rehearsal',
  },
};

export const SITUATION_CATEGORIES: CategoryMeta[] = Object.values(SITUATION_TOPICS)
  .filter(topic => topic.id !== 'business')
  .map(topic => ({
    ...topic,
    tag: b('A1 to C2', 'A1 à C2'),
    tagline: topic.description,
    topic: 'online',
  }));

