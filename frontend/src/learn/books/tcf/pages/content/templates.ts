// The six templates of Task 3. In bold: the words to write as they are.
// {n}: a box to fill in. `boxes`: its name, and what the four-day week puts in it.
import type { Template } from '../../types';

export const TEMPLATES: Template[] = [
  {
    id: 'A', name: ['Le face-à-face', 'The head-to-head'], use: 'It works for every topic. Document 1 first, then document 2 against it.',
    parts: [{ label: ['Partie 1', 'Part 1'], text: '{0} **divise l’opinion. Selon le premier document,** {1}, **car** {2}. **En revanche, l’auteur du second texte estime que** {3}, **puisque** {4}.' }],
    boxes: [
      { name: ['sujet', 'topic'], fill: 'La semaine de quatre jours' },
      { name: ['idée du document 1', 'idea of document 1'], fill: 'elle améliore la vie des salariés' },
      { name: ['argument', 'argument'], fill: 'elle leur laisse plus de temps pour leur famille' },
      { name: ['idée du document 2', 'idea of document 2'], fill: 'c’est une fausse bonne idée' },
      { name: ['argument', 'argument'], fill: 'les journées deviennent épuisantes' },
    ],
    en: 'The four-day week divides opinion. According to the first document, it improves the lives of employees, because it leaves them more time for their families. On the other hand, the author of the second text believes that it only seems a good idea, since the days become exhausting.',
  },
  {
    id: 'B', name: ['Les deux camps', 'The two camps'], use: 'For a question answered by yes or no: *Faut-il… ? Doit-on… ?*',
    parts: [{ label: ['Partie 1', 'Part 1'], text: '**Faut-il** {0} ? **Pour les uns, comme l’auteur du document 1,** {1}, **notamment parce que** {2}. **Pour les autres, au contraire,** {3} : {4}.' }],
    boxes: [
      { name: ['question', 'question'], fill: 'généraliser la semaine de quatre jours' },
      { name: ['position', 'position'], fill: 'c’est un vrai progrès' },
      { name: ['argument', 'argument'], fill: 'les équipes deviennent plus efficaces' },
      { name: ['position opposée', 'opposite position'], fill: 'cette organisation est un piège' },
      { name: ['argument du document 2', 'argument of document 2'], fill: 'les journées sont trop longues' },
    ],
    en: 'Should the four-day week become the rule? For some, like the author of document 1, it is real progress, notably because teams become more efficient. For others, on the contrary, this arrangement is a trap: the days are too long.',
  },
  {
    id: 'C', name: ['Le constat', 'The observation'], use: 'For a trend, a change in society. Short and elegant.',
    parts: [{ label: ['Partie 1', 'Part 1'], text: '**Aujourd’hui,** {0}. **Si le premier document se réjouit de** {1}, **le second, lui, dénonce** {2}.' }],
    boxes: [
      { name: ['constat sur le sujet', 'observation about the topic'], fill: 'de plus en plus d’entreprises passent à la semaine de quatre jours' },
      { name: ['avantage', 'advantage'], fill: 'ce temps libre retrouvé' },
      { name: ['inconvénient', 'drawback'], fill: 'des journées trop longues' },
    ],
    en: 'Today, more and more companies are moving to a four-day week. While the first document welcomes this newly found free time, the second denounces days that are too long.',
  },
  {
    id: 'D', name: ['Je suis pour', 'I am in favour'], use: 'Agree with one author, give two arguments with an example, and end with a condition.',
    parts: [
      { label: ['Position', 'Position'], text: '**Pour ma part, je rejoins l’avis de** {0} : {1}.' },
      { label: ['Arguments', 'Arguments'], text: '**Tout d’abord,** {2}. **En effet,** {3}. **Par exemple,** {4}. **De plus,** {5}, **ce qui** {6}.' },
      { label: ['Conclusion', 'Conclusion'], text: '**En définitive,** {7}, **à condition que** {8}.' },
    ],
    boxes: [
      { name: ['auteur du document', 'author of the document'], fill: 'Sophie' },
      { name: ['reformulation de votre position', 'your position, in other words'], fill: 'travailler quatre jours rend la vie plus équilibrée' },
      { name: ['argument 1', 'argument 1'], fill: 'trois jours de repos permettent de mieux récupérer' },
      { name: ['explication', 'explanation'], fill: 'on revient au travail moins stressé' },
      { name: ['exemple', 'example'], fill: 'mon frère n’est presque plus jamais malade' },
      { name: ['argument 2', 'argument 2'], fill: 'les salariés sont plus motivés' },
      { name: ['conséquence positive', 'positive consequence'], fill: 'profite aussi à l’entreprise' },
      { name: ['position', 'position'], fill: 'je suis favorable à cette organisation' },
      { name: ['condition au subjonctif', 'condition, in the subjunctive'], fill: 'chacun puisse choisir' },
    ],
    en: 'For my part, I share Sophie’s view: working four days makes life more balanced. First of all, three days of rest let people recover better. Indeed, they come back to work less stressed. For example, my brother is now almost never ill. What is more, employees are more motivated, which benefits the company too. All in all, I am in favour of this arrangement, provided that everyone can choose.',
  },
  {
    id: 'E', name: ['Je suis contre', 'I am against'], use: 'Politely reject one author’s view, give two arguments, and offer another solution.',
    parts: [
      { label: ['Position', 'Position'], text: '**Personnellement, je ne partage pas l’enthousiasme de** {0} : {1}.' },
      { label: ['Arguments', 'Arguments'], text: '**D’une part,** {2}. **Ainsi,** {3}. **D’autre part,** {4}. **Or,** {5}.' },
      { label: ['Conclusion', 'Conclusion'], text: '**C’est pourquoi il me semble préférable de** {6}.' },
    ],
    boxes: [
      { name: ['auteur', 'author'], fill: 'Sophie' },
      { name: ['votre position', 'your position'], fill: 'cette organisation crée plus de problèmes qu’elle n’en règle' },
      { name: ['argument 1', 'argument 1'], fill: 'travailler dix heures par jour est épuisant' },
      { name: ['exemple', 'example'], fill: 'une infirmière ne peut pas rester concentrée aussi longtemps' },
      { name: ['argument 2', 'argument 2'], fill: 'certains services doivent fonctionner toute la semaine' },
      { name: ['fait qui renforce l’argument', 'a fact that supports the argument'], fill: 'un hôpital ne ferme jamais' },
      { name: ['solution alternative', 'another solution'], fill: 'garder cinq jours, avec des horaires plus souples' },
    ],
    en: 'Personally, I do not share Sophie’s enthusiasm: this arrangement creates more problems than it solves. On the one hand, working ten hours a day is exhausting. A nurse, for instance, cannot stay focused for that long. On the other hand, some services have to run all week. And a hospital never closes. That is why it seems better to me to keep five days, with more flexible hours.',
  },
  {
    id: 'F', name: ['Une position nuancée', 'A balanced position'], use: 'Admit an advantage, show a limit with an example, then suggest a compromise. It is often the most convincing: it shows that you can weigh both sides.',
    parts: [
      { label: ['Position', 'Position'], text: '**À mon avis, les deux points de vue se défendent, mais** {0}.' },
      { label: ['Arguments', 'Arguments'], text: '**Certes,** {1}. **Néanmoins,** {2}. **Par exemple,** {3}. **Il faudrait donc** {4}.' },
      { label: ['Conclusion', 'Conclusion'], text: '**En somme, tout dépend de** {5} : {6}.' },
    ],
    boxes: [
      { name: ['votre position principale', 'your main position'], fill: 'chaque métier a ses contraintes' },
      { name: ['avantage reconnu', 'an advantage you admit'], fill: 'un week-end de trois jours fait du bien à tout le monde' },
      { name: ['limite importante', 'an important limit'], fill: 'ce rythme ne convient pas à tous les services' },
      { name: ['exemple', 'example'], fill: 'un magasin doit rester ouvert le samedi' },
      { name: ['solution de compromis', 'a compromise'], fill: 'laisser chaque équipe s’organiser' },
      { name: ['critère', 'criterion'], fill: 'la nature du travail' },
      { name: ['conclusion', 'conclusion'], fill: 'une règle unique serait injuste' },
    ],
    en: 'In my opinion, both points of view can be defended, but every job has its constraints. Admittedly, a three-day weekend does everyone good. Nevertheless, this rhythm does not suit every department. For example, a shop has to stay open on Saturdays. Each team should therefore be free to organise itself. In short, it all depends on the kind of work: a single rule would be unfair.',
  },
];
