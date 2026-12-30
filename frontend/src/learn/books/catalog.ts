// The books, and what their page needs before they are opened: the cover, a few
// words, and the way to fetch the pages.
import type { ComponentType } from 'react';
import { booksPath } from '../paths';
import type { CategoryId, Lang } from '../types';
import type { Shell } from './inside/types';
import { CoverArt as ChatCover, SpineArt as ChatSpine } from './chat/art/CoverArt';
import { CoverArt as MontrealCover, SpineArt as MontrealSpine } from './montreal/art/CoverArt';
import { CoverArt as TensesCover, SpineArt as TensesSpine } from './tenses/art/CoverArt';
import { TENSES } from './tenses/tenses';
import { CoverArt as TcfCover, SpineArt as TcfSpine } from './tcf/art/CoverArt';

export interface BookArt {
  Cover: ComponentType<{ won: boolean[] }>;
  Spine: ComponentType;
}

/** English, French, Hindi, Punjabi. */
type Words = readonly [string, string, string, string];
/** The shelf where it stands, in the order of the library. */
export const SUBJECTS = ['exam', 'beginner', 'grammar', 'kids'] as const;

export interface CatalogBook {
  /** The name under which the reader's answers are kept. */
  id: string;
  /** Its address, in each language. */
  slug: Record<Lang, string>;
  title: string;
  /** The second line of the title. */
  more?: string;
  subject: (typeof SUBJECTS)[number];
  sub: Words;
  about: Words;
  note: Words;
  /** The courses that go with it. */
  related: CategoryId;
  chapters: number;
  exercises: number;
  /** Its colours (books.css). */
  look: string;
  /** In em: how thick it is when it is closed. */
  thick: number;
  art: BookArt;
  /** The chapters behind each thing that changes on the cover once they are finished. */
  wins: string[][];
  /** What the website has of it; its chapters come from the server (access.ts). */
  load: () => Promise<Shell>;
}

export const CATALOG: CatalogBook[] = [
  {
    id: 'tcf-canada-ecrit', slug: { en: 'tcf-canada-writing', fr: 'tcf-canada-expression-ecrite' }, title: 'TCF Canada', more: 'Expression écrite', look: 'is-tcf', thick: 4.6, subject: 'exam', chapters: 9, exercises: 97,
    sub: [
      'The writing test, task by task: the method, thirty-two topics, thirty-three model answers.',
      'L’épreuve écrite, tâche par tâche : la méthode, 32 sujets, 33 modèles.',
      'लिखने की परीक्षा, एक-एक टास्क करके: तरीका, 32 विषय और 33 नमूना उत्तर।',
      'ਲਿਖਣ ਦੀ ਪ੍ਰੀਖਿਆ, ਇੱਕ-ਇੱਕ ਟਾਸਕ ਕਰਕੇ: ਤਰੀਕਾ, 32 ਵਿਸ਼ੇ ਅਤੇ 33 ਨਮੂਨਾ ਜਵਾਬ।',
    ],
    about: [
      'Read a topic, learn its phrases, write your own text on the page with the word count and the clock beside it, then unfold the model and compare. Each task you finish turns a seal on the cover to gold.',
      'Lisez un sujet, apprenez ses expressions, écrivez votre texte sur la page avec le nombre de mots et l’horloge à côté, puis dépliez le modèle et comparez. Chaque tâche terminée dore un sceau de la couverture.',
      'एक विषय पढ़ें, उसके वाक्यांश सीखें, पन्ने पर अपना लेख लिखें (शब्दों की गिनती और घड़ी साथ में है), फिर नमूना खोलकर तुलना करें। हर पूरा टास्क कवर की एक मुहर को सुनहरा कर देता है।',
      'ਇੱਕ ਵਿਸ਼ਾ ਪੜ੍ਹੋ, ਉਸ ਦੇ ਵਾਕਾਂਸ਼ ਸਿੱਖੋ, ਪੰਨੇ ਉੱਤੇ ਆਪਣਾ ਲੇਖ ਲਿਖੋ (ਸ਼ਬਦਾਂ ਦੀ ਗਿਣਤੀ ਅਤੇ ਘੜੀ ਨਾਲ ਹੀ ਹੈ), ਫਿਰ ਨਮੂਨਾ ਖੋਲ੍ਹ ਕੇ ਤੁਲਨਾ ਕਰੋ। ਹਰ ਪੂਰਾ ਟਾਸਕ ਕਵਰ ਦੀ ਇੱਕ ਮੋਹਰ ਨੂੰ ਸੁਨਹਿਰੀ ਕਰ ਦਿੰਦਾ ਹੈ।',
    ],
    note: [
      'Explanations in English. Everything you will write is in French.',
      'Les explications sont en anglais pour le moment. Tout ce que vous écrirez est en français.',
      'समझाइश अभी अंग्रेज़ी में है। आप जो लिखेंगे, वह फ़्रेंच में होगा।',
      'ਸਮਝਾਉਣੀ ਹਾਲੇ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਹੈ। ਤੁਸੀਂ ਜੋ ਲਿਖੋਗੇ, ਉਹ ਫ਼ਰਾਂਸੀਸੀ ਵਿੱਚ ਹੋਵੇਗਾ।',
    ],
    related: 'tcf',
    art: { Cover: TcfCover, Spine: TcfSpine },
    wins: [['task-1', 'topics-1'], ['task-2', 'topics-2'], ['task-3', 'topics-3']],
    load: () => import('./tcf/book').then(m => m.SHELL),
  },
  {
    id: 'bonjour-montreal', slug: { en: 'french-for-beginners', fr: 'francais-pour-debutants' }, title: 'Bonjour, Montréal !', look: 'is-montreal', thick: 4.4, subject: 'beginner', chapters: 12, exercises: 60,
    sub: [
      'French from the very first word, for adults: a year in Montréal, month by month.',
      'Le français des grands débutants : une année à Montréal, mois par mois.',
      'वयस्कों के लिए, फ़्रेंच बिल्कुल पहले शब्द से: मॉन्ट्रियल में एक साल, महीने दर महीने।',
      'ਵੱਡਿਆਂ ਲਈ, ਫ਼ਰਾਂਸੀਸੀ ਬਿਲਕੁਲ ਪਹਿਲੇ ਸ਼ਬਦ ਤੋਂ: ਮੌਂਟਰੀਅਲ ਵਿੱਚ ਇੱਕ ਸਾਲ, ਮਹੀਨੇ ਦਰ ਮਹੀਨੇ।',
    ],
    about: [
      'Nadia arrives in January without a word of French. In her kitchen, she finds a letter she cannot read. Listen to the scenes, take her part, order a coffee, find your way, go to the doctor’s: each month you finish makes one more line of the letter readable and lights a window on the cover.',
      'Nadia arrive en janvier sans un mot de français. Dans sa cuisine, elle trouve une lettre qu’elle ne peut pas lire. Écoutez les scènes, jouez son rôle, commandez un café, trouvez votre chemin, allez chez le médecin : chaque mois terminé rend lisible une ligne de plus de la lettre et allume une fenêtre sur la couverture.',
      'नादिया जनवरी में पहुँचती है और उसे फ़्रेंच का एक शब्द भी नहीं आता। रसोई में उसे एक चिट्ठी मिलती है जिसे वह पढ़ नहीं सकती। दृश्य सुनें, उसकी भूमिका निभाएँ, कॉफ़ी मँगाएँ, रास्ता ढूँढें, डॉक्टर के पास जाएँ: हर पूरा महीना चिट्ठी की एक और पंक्ति पढ़ने लायक बना देता है और कवर पर एक खिड़की जला देता है।',
      'ਨਾਦੀਆ ਜਨਵਰੀ ਵਿੱਚ ਪਹੁੰਚਦੀ ਹੈ ਅਤੇ ਉਸ ਨੂੰ ਫ਼ਰਾਂਸੀਸੀ ਦਾ ਇੱਕ ਸ਼ਬਦ ਵੀ ਨਹੀਂ ਆਉਂਦਾ। ਰਸੋਈ ਵਿੱਚ ਉਸ ਨੂੰ ਇੱਕ ਚਿੱਠੀ ਮਿਲਦੀ ਹੈ ਜਿਸ ਨੂੰ ਉਹ ਪੜ੍ਹ ਨਹੀਂ ਸਕਦੀ। ਦ੍ਰਿਸ਼ ਸੁਣੋ, ਉਸ ਦੀ ਭੂਮਿਕਾ ਨਿਭਾਓ, ਕੌਫ਼ੀ ਮੰਗਾਓ, ਰਾਹ ਲੱਭੋ, ਡਾਕਟਰ ਕੋਲ ਜਾਓ: ਹਰ ਪੂਰਾ ਮਹੀਨਾ ਚਿੱਠੀ ਦੀ ਇੱਕ ਹੋਰ ਸਤਰ ਪੜ੍ਹਨਯੋਗ ਬਣਾ ਦਿੰਦਾ ਹੈ ਅਤੇ ਕਵਰ ਉੱਤੇ ਇੱਕ ਖਿੜਕੀ ਜਗਾ ਦਿੰਦਾ ਹੈ।',
    ],
    note: [
      'Explanations in English. The scenes, the words and the letter are in French.',
      'Les explications sont en anglais pour le moment. Les scènes, les mots et la lettre sont en français.',
      'समझाइश अभी अंग्रेज़ी में है। दृश्य, शब्द और चिट्ठी फ़्रेंच में हैं।',
      'ਸਮਝਾਉਣੀ ਹਾਲੇ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਹੈ। ਦ੍ਰਿਸ਼, ਸ਼ਬਦ ਅਤੇ ਚਿੱਠੀ ਫ਼ਰਾਂਸੀਸੀ ਵਿੱਚ ਹਨ।',
    ],
    related: 'beginner',
    art: { Cover: MontrealCover, Spine: MontrealSpine },
    wins: [['janvier'], ['fevrier'], ['mars'], ['avril'], ['mai'], ['juin'], ['juillet'], ['aout'], ['septembre'], ['octobre'], ['novembre'], ['decembre']],
    load: () => import('./montreal/book').then(m => m.SHELL),
  },
  {
    id: 'un-temps-pour-tout', slug: { en: 'french-tenses', fr: 'temps-du-francais' }, title: 'Un temps pour tout', look: 'is-tenses', thick: 4.1, subject: 'grammar', chapters: 13, exercises: 46,
    sub: [
      'The French tenses, told as the story of a clock that stopped.',
      'Les temps du français, racontés par l’histoire d’une horloge arrêtée.',
      'फ़्रेंच के काल, एक रुकी हुई घड़ी की कहानी में।',
      'ਫ਼ਰਾਂਸੀਸੀ ਦੇ ਕਾਲ, ਇੱਕ ਰੁਕੀ ਹੋਈ ਘੜੀ ਦੀ ਕਹਾਣੀ ਵਿੱਚ।',
    ],
    about: [
      'Twelve hours on the dial, twelve tenses. Read the story, turn the wheels, do the exercises on the page: each hour you finish lights up.',
      'Douze heures sur le cadran, douze temps. Lisez l’histoire, tournez les roues, faites les exercices sur la page : chaque heure terminée s’allume.',
      'डायल पर बारह घंटे, बारह काल। कहानी पढ़ें, चक्के घुमाएँ, पन्ने पर ही अभ्यास करें: हर पूरा घंटा जल उठता है।',
      'ਡਾਇਲ ਉੱਤੇ ਬਾਰਾਂ ਘੰਟੇ, ਬਾਰਾਂ ਕਾਲ। ਕਹਾਣੀ ਪੜ੍ਹੋ, ਚੱਕੇ ਘੁਮਾਓ, ਪੰਨੇ ਉੱਤੇ ਹੀ ਅਭਿਆਸ ਕਰੋ: ਹਰ ਪੂਰਾ ਘੰਟਾ ਜਗ ਪੈਂਦਾ ਹੈ।',
    ],
    note: [
      'Explanations in English. The story and all the examples are in French.',
      'Les explications sont en anglais pour le moment. L’histoire et tous les exemples sont en français.',
      'समझाइश अभी अंग्रेज़ी में है। कहानी और सारे उदाहरण फ़्रेंच में हैं।',
      'ਸਮਝਾਉਣੀ ਹਾਲੇ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਹੈ। ਕਹਾਣੀ ਅਤੇ ਸਾਰੀਆਂ ਉਦਾਹਰਣਾਂ ਫ਼ਰਾਂਸੀਸੀ ਵਿੱਚ ਹਨ।',
    ],
    related: 'grammar',
    art: { Cover: TensesCover, Spine: TensesSpine },
    wins: [[...TENSES.map(t => t.id), 'midi']],
    load: () => import('./tenses/book').then(m => m.SHELL),
  },
  {
    id: 'ou-est-le-chat', slug: { en: 'french-for-kids', fr: 'francais-pour-enfants' }, title: 'Où est le chat ?', look: 'is-chat', thick: 3.6, subject: 'kids', chapters: 12, exercises: 36,
    sub: [
      'My first French book: twelve chapters, thirty-six games and one cat to find.',
      'Mon premier livre de français : douze chapitres, trente-six jeux et un chat à retrouver.',
      'मेरी पहली फ़्रेंच किताब: बारह अध्याय, छत्तीस खेल और एक बिल्ली जिसे ढूँढना है।',
      'ਮੇਰੀ ਪਹਿਲੀ ਫ਼ਰਾਂਸੀਸੀ ਕਿਤਾਬ: ਬਾਰਾਂ ਅਧਿਆਇ, ਛੱਤੀ ਖੇਡਾਂ ਅਤੇ ਇੱਕ ਬਿੱਲਾ ਜਿਸ ਨੂੰ ਲੱਭਣਾ ਹੈ।',
    ],
    about: [
      'For children who are starting from zero. Filou the cat hides in every chapter: find him, touch the pictures to hear the words, listen to the little scenes and play. Each quarter of the book you finish puts a flag on the cover.',
      'Pour les enfants qui partent de zéro. Filou le chat se cache dans chaque chapitre : trouve-le, touche les images pour entendre les mots, écoute les petites scènes et joue. Chaque quart du livre terminé accroche un fanion sur la couverture.',
      'उन बच्चों के लिए जो बिल्कुल शुरू से सीख रहे हैं। फ़िलू नाम का बिल्ला हर अध्याय में छिपता है: उसे ढूँढें, शब्द सुनने के लिए चित्र छुएँ, छोटे दृश्य सुनें और खेलें। किताब का हर चौथाई हिस्सा पूरा होने पर कवर पर एक झंडी लग जाती है।',
      'ਉਹਨਾਂ ਬੱਚਿਆਂ ਲਈ ਜੋ ਬਿਲਕੁਲ ਸ਼ੁਰੂ ਤੋਂ ਸਿੱਖ ਰਹੇ ਹਨ। ਫ਼ਿਲੂ ਨਾਂ ਦਾ ਬਿੱਲਾ ਹਰ ਅਧਿਆਇ ਵਿੱਚ ਲੁਕਦਾ ਹੈ: ਉਸ ਨੂੰ ਲੱਭੋ, ਸ਼ਬਦ ਸੁਣਨ ਲਈ ਤਸਵੀਰਾਂ ਛੂਹੋ, ਛੋਟੇ ਦ੍ਰਿਸ਼ ਸੁਣੋ ਅਤੇ ਖੇਡੋ। ਕਿਤਾਬ ਦਾ ਹਰ ਚੌਥਾ ਹਿੱਸਾ ਪੂਰਾ ਹੋਣ ਉੱਤੇ ਕਵਰ ਉੱਤੇ ਇੱਕ ਝੰਡੀ ਲੱਗ ਜਾਂਦੀ ਹੈ।',
    ],
    note: [
      'The words, the scenes and the games are in French, with a little English to help.',
      'Les mots, les scènes et les jeux sont en français, avec un peu d’anglais pour aider.',
      'शब्द, दृश्य और खेल फ़्रेंच में हैं, मदद के लिए थोड़ी अंग्रेज़ी के साथ।',
      'ਸ਼ਬਦ, ਦ੍ਰਿਸ਼ ਅਤੇ ਖੇਡਾਂ ਫ਼ਰਾਂਸੀਸੀ ਵਿੱਚ ਹਨ, ਮਦਦ ਲਈ ਥੋੜ੍ਹੀ ਅੰਗਰੇਜ਼ੀ ਨਾਲ।',
    ],
    related: 'beginner',
    art: { Cover: ChatCover, Spine: ChatSpine },
    wins: [['bonjour', 'nombres', 'couleurs'], ['famille', 'maison', 'animaux'], ['corps', 'habits', 'manger'], ['ecole', 'jouer', 'fete']],
    load: () => import('./chat/book').then(m => m.SHELL),
  },
];

export const bookPath = (lang: Lang, book: CatalogBook) => booksPath(lang, book.slug[lang]);
/** By its address, in either language. */
export const bookAt = (slug: string) => CATALOG.find(b => b.slug.en === slug || b.slug.fr === slug);
