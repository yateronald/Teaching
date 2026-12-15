import { tcfLab } from '../tcfLab';

const course = tcfLab('silence', {
  voice: 'm',
  audio: 'On a beaucoup commenté le silence qui a suivi ma question. À l’antenne, il avait tout d’un aveu. Ce que l’auditeur ignorait, et que j’aurais dû préciser sur le moment, c’est que mon invitée attendait la fin de la traduction dans son casque. Le montage a fait le reste.',
  phrase: 'Le montage a prêté à confusion.',
  contrast: [
    ['Accessible au public de l’extrait', 'Durée de la pause', 'Question du journaliste'],
    ['Absent de la bande diffusée', 'Fin de la traduction', 'Voix de l’interprète'],
  ],
  listening: [
    'Pourquoi le journaliste revient-il sur le silence de son invitée ?',
    'Il reconnaît avoir laissé s’installer une interprétation trompeuse.', 'Il admet avoir oublié de poser sa question.', 'Il confirme que son invitée avait décidé de se taire.', 'Il dénonce une erreur de traduction.',
    'Le journaliste distingue l’impression d’aveu du temps nécessaire à la traduction. « J’aurais dû » marque sa responsabilité.',
  ],
  look: 'article',
  passage: 'Dans la version intégrale, on entend l’interprète achever sa phrase. Dans l’extrait diffusé, cette piste sonore disparaît, tandis que les secondes d’attente restent intactes. Le réalisateur affirme n’avoir raccourci aucun silence. La défense est exacte, ce qui ne la rend pas pertinente.',
  reading: [
    'Pourquoi la dernière phrase concède-t-elle l’exactitude de la défense ?',
    'Pour montrer qu’une durée fidèle peut masquer une altération du contexte', 'Pour valider la neutralité du réalisateur', 'Pour établir que la traduction était erronée', 'Pour accuser l’invitée d’avoir volontairement ralenti sa réponse',
    'Le reproche concerne la piste retirée, pas la longueur du silence. L’argument vrai répond à une autre question.',
  ],
  usage: [
    'Le journaliste aurait dû préciser ce détail avant que le public ne ___ sa conclusion.',
    'tire', 'tirera', 'tirerait',
    'Après « avant que », le subjonctif est requis. Le « ne » est explétif et ne nie pas l’action.',
  ],
  extension: [
    'Quel effet produit « à l’antenne » dans l’explication du silence ?',
    'Limiter l’impression d’aveu à ce que percevait le public', 'Annoncer que l’invitée a fait des aveux hors micro', 'Garantir une stricte identité entre le plateau et la diffusion', 'Attribuer le délai au présentateur',
    'Le complément fixe un point d’écoute. Le retour au casque de l’invitée en révèle la limite.',
  ],
  task: 'Rédigez le rectificatif que la station pourrait lire à l’antenne. Expliquez ce qui a été conservé, ce qui a disparu et pourquoi cela change le sens, sans attribuer d’intention.',
  model: 'Dans l’extrait diffusé hier, le délai qui séparait notre question de la réponse a été conservé. En revanche, la voix de l’interprète, encore audible dans le casque de notre invitée, ne l’était plus à l’antenne. Ce qui a pu passer pour une hésitation correspondait donc au temps de traduction. Nous aurions dû le signaler et vous proposons de réécouter cet échange dans son intégralité.',
});

export const about = course.about;
export default course.lessons;
