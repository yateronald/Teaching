// The books, and what their page needs before they are opened: the cover, a few
// words, and the way to fetch the pages.
import type { ComponentType } from 'react';
import { booksPath } from '../paths';
import type { CategoryId, Lang } from '../types';
import type { Shell } from './inside/types';
import { CoverArt as ChatCover, SpineArt as ChatSpine } from './chat/art/CoverArt';
import { CoverArt as OralCover, SpineArt as OralSpine } from './oral/art/CoverArt';
import { CoverArt as MontrealCover, SpineArt as MontrealSpine } from './montreal/art/CoverArt';
import { CoverArt as TensesCover, SpineArt as TensesSpine } from './tenses/art/CoverArt';
import { TENSES } from './tenses/tenses';
import { CoverArt as TcfCover, SpineArt as TcfSpine } from './tcf/art/CoverArt';
import { CoverArt as TravelCover, SpineArt as TravelSpine } from './voyage/art/CoverArt';
import { WINS as TRAVEL_WINS } from './voyage/chapters';
import { CoverArt as IdiomsCover, SpineArt as IdiomsSpine } from './lapin/art/CoverArt';
import { WINS as IDIOMS_WINS } from './lapin/chapters';
import { CoverArt as FluentCover, SpineArt as FluentSpine } from './fluide/art/CoverArt';
import { WINS as FLUENT_WINS } from './fluide/chapters';
import { CoverArt as RoadCover, SpineArt as RoadSpine } from './route/art/CoverArt';
import { WINS as ROAD_WINS } from './route/chapters';
import { CoverArt as ShadesCover, SpineArt as ShadesSpine } from './nuances/art/CoverArt';
import { WINS as SHADES_WINS } from './nuances/chapters';
import { CoverArt as DayNightCover, SpineArt as DayNightSpine } from './contraires/art/CoverArt';
import { WINS as DAY_WINS } from './contraires/chapters';
import { CoverArt as FamiliesCover, SpineArt as FamiliesSpine } from './homonymes/art/CoverArt';
import { WINS as FAMILY_WINS } from './homonymes/chapters';
import { CoverArt as ListenCover, SpineArt as ListenSpine } from './comprendre/art/CoverArt';
import { WINS as LISTEN_WINS } from './comprendre/chapters';
import { CoverArt as MaskCover, SpineArt as MaskSpine } from './masque/art/CoverArt';
import { WINS as MASK_WINS } from './masque/chapters';
import { CoverArt as TownCover, SpineArt as TownSpine } from './ville/art/CoverArt';
import { WINS as TOWN_WINS } from './ville/chapters';
import { CoverArt as OfficeCover, SpineArt as OfficeSpine } from './bureau/art/CoverArt';
import { WINS as OFFICE_WINS } from './bureau/chapters';
import { CoverArt as KitchenCover, SpineArt as KitchenSpine } from './table/art/CoverArt';
import { WINS as KITCHEN_WINS } from './table/chapters';

export interface BookArt {
  Cover: ComponentType<{ won: boolean[] }>;
  Spine: ComponentType;
}

/** English, French, Hindi, Punjabi. */
type Words = readonly [string, string, string, string];
/** The shelf where it stands, in the order of the library. */
export const SUBJECTS = ['exam', 'beginner', 'everyday', 'grammar', 'words', 'kids'] as const;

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
    id: 'tcf-canada-oral', slug: { en: 'tcf-canada-speaking', fr: 'tcf-canada-expression-orale' }, title: 'TCF Canada', more: 'Expression orale', look: 'is-tcf is-oral', thick: 4.8, subject: 'exam', chapters: 7, exercises: 107,
    sub: [
      'The speaking test, tasks 2 and 3: the method, fifteen scenes to play, ten themes to argue.',
      'L’épreuve orale, tâches 2 et 3 : la méthode, 15 scènes à jouer, 10 thèmes à défendre.',
      'बोलने की परीक्षा, टास्क 2 और 3: तरीका, अभिनय के लिए 15 दृश्य और बहस के लिए 10 विषय।',
      'ਬੋਲਣ ਦੀ ਪ੍ਰੀਖਿਆ, ਟਾਸਕ 2 ਅਤੇ 3: ਤਰੀਕਾ, ਅਦਾ ਕਰਨ ਲਈ 15 ਦ੍ਰਿਸ਼ ਅਤੇ ਬਹਿਸ ਲਈ 10 ਵਿਸ਼ੇ।',
    ],
    about: [
      'Choose your questions, start the clock and play the scene aloud: the page shows the French only once you have said it. Then build an opinion, record yourself and listen again. Each task you finish turns a seal on the cover to gold.',
      'Choisissez vos questions, lancez l’horloge et jouez la scène à voix haute : la page ne montre le français qu’une fois que vous l’avez dit. Puis construisez votre avis, enregistrez-vous et réécoutez-vous. Chaque tâche terminée dore un sceau de la couverture.',
      'अपने सवाल चुनें, घड़ी चलाएँ और दृश्य को ज़ोर से बोलकर निभाएँ: पन्ना फ़्रेंच तभी दिखाता है जब आप उसे बोल चुके हों। फिर अपनी राय तैयार करें, अपनी आवाज़ रिकॉर्ड करें और दोबारा सुनें। हर पूरा टास्क कवर की एक मुहर को सुनहरा कर देता है।',
      'ਆਪਣੇ ਸਵਾਲ ਚੁਣੋ, ਘੜੀ ਚਲਾਓ ਅਤੇ ਦ੍ਰਿਸ਼ ਨੂੰ ਉੱਚੀ ਬੋਲ ਕੇ ਨਿਭਾਓ: ਪੰਨਾ ਫ਼ਰਾਂਸੀਸੀ ਉਦੋਂ ਹੀ ਵਿਖਾਉਂਦਾ ਹੈ ਜਦੋਂ ਤੁਸੀਂ ਉਸ ਨੂੰ ਬੋਲ ਚੁੱਕੇ ਹੋਵੋ। ਫਿਰ ਆਪਣੀ ਰਾਇ ਤਿਆਰ ਕਰੋ, ਆਪਣੀ ਆਵਾਜ਼ ਰਿਕਾਰਡ ਕਰੋ ਅਤੇ ਦੁਬਾਰਾ ਸੁਣੋ। ਹਰ ਪੂਰਾ ਟਾਸਕ ਕਵਰ ਦੀ ਇੱਕ ਮੋਹਰ ਨੂੰ ਸੁਨਹਿਰੀ ਕਰ ਦਿੰਦਾ ਹੈ।',
    ],
    note: [
      'Explanations in English. Everything you will say is in French.',
      'Les explications sont en anglais pour le moment. Tout ce que vous direz est en français.',
      'समझाइश अभी अंग्रेज़ी में है। आप जो बोलेंगे, वह फ़्रेंच में होगा।',
      'ਸਮਝਾਉਣੀ ਹਾਲੇ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਹੈ। ਤੁਸੀਂ ਜੋ ਬੋਲੋਗੇ, ਉਹ ਫ਼ਰਾਂਸੀਸੀ ਵਿੱਚ ਹੋਵੇਗਾ।',
    ],
    related: 'tcf',
    art: { Cover: OralCover, Spine: OralSpine },
    wins: [['ask', 'scenes'], ['argue', 'themes']],
    load: () => import('./oral/book').then(m => m.SHELL),
  },
  {
    id: 'tcf-canada-comprehension', slug: { en: 'tcf-canada-reading-listening', fr: 'tcf-canada-comprehension' }, title: 'TCF Canada', more: 'Compréhension orale et écrite', look: 'is-comprendre', thick: 4.6, subject: 'exam', chapters: 14, exercises: 93,
    sub: [
      'The two listening and reading tests of the TCF Canada: how they work, the traps in the answers, and a complete mock test of each.',
      'Les deux épreuves de compréhension du TCF Canada : leur déroulement, les pièges des réponses, et un examen blanc complet pour chacune.',
      'TCF Canada की सुनने और पढ़ने की दोनों परीक्षाएँ: वे कैसे होती हैं, जवाबों में छिपे जाल, और हर एक की एक पूरी अभ्यास परीक्षा।',
      'TCF Canada ਦੀਆਂ ਸੁਣਨ ਅਤੇ ਪੜ੍ਹਨ ਦੀਆਂ ਦੋਵੇਂ ਪ੍ਰੀਖਿਆਵਾਂ: ਉਹ ਕਿਵੇਂ ਹੁੰਦੀਆਂ ਹਨ, ਜਵਾਬਾਂ ਵਿੱਚ ਲੁਕੇ ਜਾਲ, ਅਤੇ ਹਰ ਇੱਕ ਦੀ ਇੱਕ ਪੂਰੀ ਅਭਿਆਸ ਪ੍ਰੀਖਿਆ।',
    ],
    about: [
      'Thirty-nine recordings, each heard once, then thirty-nine documents in sixty minutes: you can prepare for these two tests. The book follows their order, from the picture of question 1 to the essay of question 39, with 106 recordings and 82 documents written for it. Every correction says why the right answer is right, and which of eight traps hides in each of the others. Two mock tests end with an estimate of your level, from our own scale.',
      'Trente-neuf enregistrements entendus une seule fois, puis trente-neuf documents en soixante minutes : ces deux épreuves se préparent. Le livre suit leur ordre, de l’image de la question 1 à l’essai de la question 39, avec 106 enregistrements et 82 documents écrits pour lui. Chaque corrigé dit pourquoi la bonne réponse est bonne, et lequel des huit pièges se cache dans chacune des autres. Deux examens blancs se terminent par une estimation de votre niveau, selon notre propre barème.',
      'उनतालीस रिकॉर्डिंग, हर एक बस एक बार सुनी जाती है, फिर साठ मिनट में उनतालीस दस्तावेज़: इन दोनों परीक्षाओं की तैयारी की जा सकती है। किताब इन्हीं के क्रम में चलती है, सवाल 1 की तस्वीर से सवाल 39 के निबंध तक, इसी के लिए लिखी गई 106 रिकॉर्डिंग और 82 दस्तावेज़ों के साथ। हर सुधार बताता है कि सही जवाब सही क्यों है, और बाक़ी हर जवाब में आठ में से कौन-सा जाल छिपा है। दोनों अभ्यास परीक्षाओं के अंत में हमारे अपने पैमाने से आपके स्तर का अनुमान मिलता है।',
      'ਉਨਤਾਲੀ ਰਿਕਾਰਡਿੰਗਾਂ, ਹਰ ਇੱਕ ਸਿਰਫ਼ ਇੱਕ ਵਾਰ ਸੁਣੀ ਜਾਂਦੀ ਹੈ, ਫਿਰ ਸੱਠ ਮਿੰਟਾਂ ਵਿੱਚ ਉਨਤਾਲੀ ਦਸਤਾਵੇਜ਼: ਇਨ੍ਹਾਂ ਦੋਵਾਂ ਪ੍ਰੀਖਿਆਵਾਂ ਦੀ ਤਿਆਰੀ ਕੀਤੀ ਜਾ ਸਕਦੀ ਹੈ। ਕਿਤਾਬ ਇਨ੍ਹਾਂ ਦੇ ਹੀ ਕ੍ਰਮ ਵਿੱਚ ਚੱਲਦੀ ਹੈ, ਸਵਾਲ 1 ਦੀ ਤਸਵੀਰ ਤੋਂ ਸਵਾਲ 39 ਦੇ ਲੇਖ ਤੱਕ, ਇਸੇ ਲਈ ਲਿਖੀਆਂ 106 ਰਿਕਾਰਡਿੰਗਾਂ ਅਤੇ 82 ਦਸਤਾਵੇਜ਼ਾਂ ਨਾਲ। ਹਰ ਸੁਧਾਰ ਦੱਸਦਾ ਹੈ ਕਿ ਸਹੀ ਜਵਾਬ ਸਹੀ ਕਿਉਂ ਹੈ, ਅਤੇ ਬਾਕੀ ਹਰ ਜਵਾਬ ਵਿੱਚ ਅੱਠਾਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਜਾਲ ਲੁਕਿਆ ਹੈ। ਦੋਵਾਂ ਅਭਿਆਸ ਪ੍ਰੀਖਿਆਵਾਂ ਦੇ ਅੰਤ ਵਿੱਚ ਸਾਡੇ ਆਪਣੇ ਪੈਮਾਨੇ ਨਾਲ ਤੁਹਾਡੇ ਪੱਧਰ ਦਾ ਅੰਦਾਜ਼ਾ ਮਿਲਦਾ ਹੈ।',
    ],
    note: [
      'Explanations in English. All the examples are in French.',
      'Les explications sont en anglais pour le moment. Tous les exemples sont en français.',
      'समझाइश अभी अंग्रेज़ी में है। सारी मिसालें फ़्रेंच में हैं।',
      'ਸਮਝਾਉਣੀ ਹਾਲੇ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਹੈ। ਸਾਰੀਆਂ ਉਦਾਹਰਣਾਂ ਫ਼ਰਾਂਸੀਸੀ ਵਿੱਚ ਹਨ।',
    ],
    related: 'tcf',
    art: { Cover: ListenCover, Spine: ListenSpine },
    wins: LISTEN_WINS,
    load: () => import('./comprendre/book').then(m => m.SHELL),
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
    id: 'bon-voyage', slug: { en: 'french-for-travel', fr: 'francais-du-voyage' }, title: 'Bon voyage !', more: 'Le français du voyage', look: 'is-voyage', thick: 4.4, subject: 'everyday', chapters: 13, exercises: 89,
    sub: [
      'The French you need on a journey, from the suitcase to the postcard, in twelve places where people speak it.',
      'Le français dont on a besoin en voyage, de la valise à la carte postale, dans douze lieux où on le parle.',
      'सफ़र में काम आने वाली फ़्रेंच, सूटकेस से लेकर पोस्टकार्ड तक, बारह ऐसी जगहों में जहाँ यह बोली जाती है।',
      'ਸਫ਼ਰ ਵਿੱਚ ਕੰਮ ਆਉਣ ਵਾਲੀ ਫ਼ਰਾਂਸੀਸੀ, ਸੂਟਕੇਸ ਤੋਂ ਪੋਸਟਕਾਰਡ ਤੱਕ, ਬਾਰਾਂ ਅਜਿਹੀਆਂ ਥਾਵਾਂ ਵਿੱਚ ਜਿੱਥੇ ਇਹ ਬੋਲੀ ਜਾਂਦੀ ਹੈ।',
    ],
    about: [
      'Joseph printed travel posters for forty years and never went anywhere. His granddaughter Maya takes him to the twelve places on his wall, from Bruxelles to Papeete. In each one you learn what to say, and what people will answer: a ticket, a room, a price, a doctor. Finish a place, and your passport is stamped.',
      'Joseph a imprimé des affiches de voyage pendant quarante ans, sans jamais partir. Sa petite-fille Maya l’emmène dans les douze lieux accrochés à son mur, de Bruxelles à Papeete. À chaque étape, vous apprenez quoi dire, et ce qu’on va vous répondre : un billet, une chambre, un prix, un médecin. Une étape terminée, et votre passeport est tamponné.',
      'जोसेफ़ ने चालीस साल तक यात्रा के पोस्टर छापे, पर ख़ुद कभी कहीं नहीं गए। उनकी नातिन माया उन्हें दीवार पर टँगी बारह जगहों पर ले जाती है, ब्रसेल्स से पापीते तक। हर जगह आप सीखते हैं कि क्या कहना है और लोग क्या जवाब देंगे: टिकट, कमरा, दाम, डॉक्टर। एक जगह पूरी कीजिए, और आपके पासपोर्ट पर मुहर लग जाती है।',
      'ਜੋਸਫ਼ ਨੇ ਚਾਲੀ ਸਾਲ ਤੱਕ ਯਾਤਰਾ ਦੇ ਪੋਸਟਰ ਛਾਪੇ, ਪਰ ਆਪ ਕਦੇ ਕਿਤੇ ਨਹੀਂ ਗਏ। ਉਨ੍ਹਾਂ ਦੀ ਦੋਹਤੀ ਮਾਇਆ ਉਨ੍ਹਾਂ ਨੂੰ ਕੰਧ ਉੱਤੇ ਟੰਗੀਆਂ ਬਾਰਾਂ ਥਾਵਾਂ ਉੱਤੇ ਲੈ ਜਾਂਦੀ ਹੈ, ਬ੍ਰਸਲਜ਼ ਤੋਂ ਪਾਪੀਤੇ ਤੱਕ। ਹਰ ਥਾਂ ਤੁਸੀਂ ਸਿੱਖਦੇ ਹੋ ਕਿ ਕੀ ਕਹਿਣਾ ਹੈ ਅਤੇ ਲੋਕ ਕੀ ਜਵਾਬ ਦੇਣਗੇ: ਟਿਕਟ, ਕਮਰਾ, ਕੀਮਤ, ਡਾਕਟਰ। ਇੱਕ ਥਾਂ ਪੂਰੀ ਕਰੋ, ਅਤੇ ਤੁਹਾਡੇ ਪਾਸਪੋਰਟ ਉੱਤੇ ਮੋਹਰ ਲੱਗ ਜਾਂਦੀ ਹੈ।',
    ],
    note: [
      'Explanations in English. All the examples are in French.',
      'Les explications sont en anglais pour le moment. Tous les exemples sont en français.',
      'समझाइश अभी अंग्रेज़ी में है। सारी मिसालें फ़्रेंच में हैं।',
      'ਸਮਝਾਉਣੀ ਹਾਲੇ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਹੈ। ਸਾਰੀਆਂ ਉਦਾਹਰਣਾਂ ਫ਼ਰਾਂਸੀਸੀ ਵਿੱਚ ਹਨ।',
    ],
    related: 'travel',
    art: { Cover: TravelCover, Spine: TravelSpine },
    wins: TRAVEL_WINS,
    load: () => import('./voyage/book').then(m => m.SHELL),
  },
  {
    id: 'poser-un-lapin', slug: { en: '100-french-expressions', fr: '100-expressions-francaises' }, title: 'Poser un lapin', more: 'et 99 autres expressions françaises', look: 'is-lapin', thick: 4.8, subject: 'everyday', chapters: 11, exercises: 77,
    sub: [
      'One hundred French expressions, drawn word for word and explained: rabbits, artichokes and very big horses.',
      'Cent expressions françaises, dessinées au pied de la lettre et expliquées : des lapins, des artichauts et de grands chevaux.',
      'सौ फ़्रेंच मुहावरे, शब्दशः चित्रों में और समझाए हुए: ख़रगोश, आर्टिचोक और बड़े-बड़े घोड़े।',
      'ਸੌ ਫ਼ਰਾਂਸੀਸੀ ਮੁਹਾਵਰੇ, ਸ਼ਬਦ-ਦਰ-ਸ਼ਬਦ ਚਿੱਤਰਾਂ ਵਿੱਚ ਅਤੇ ਸਮਝਾਏ ਹੋਏ: ਖ਼ਰਗੋਸ਼, ਆਰਟੀਚੋਕ ਅਤੇ ਵੱਡੇ-ਵੱਡੇ ਘੋੜੇ।',
    ],
    about: [
      'French people say these things every day, and no word list explains them. Here, each expression has its drawing, taken word for word, then what it really means, examples and the way to say it without a mistake. You guess first. Then the drawings come back in games, and each chapter you finish prints one more colour on the cover.',
      'Les Français disent ces choses-là tous les jours, et aucune liste de mots ne les explique. Ici, chaque expression a son dessin, pris au pied de la lettre, puis son vrai sens, des exemples et la façon de la dire sans se tromper. Vous devinez d’abord. Ensuite, les dessins reviennent dans des jeux, et chaque chapitre terminé imprime une couleur de plus sur la couverture.',
      'फ़्रांसीसी ये बातें रोज़ कहते हैं, और शब्दों की कोई सूची इन्हें नहीं समझाती। यहाँ हर मुहावरे का एक चित्र है जो उसे शब्दशः दिखाता है, फिर उसका असली मतलब, उदाहरण और उसे बिना ग़लती के बोलने का तरीका। पहले आप अंदाज़ा लगाते हैं। फिर चित्र खेलों में लौटते हैं, और हर पूरा किया हुआ अध्याय कवर पर एक नया रंग छाप देता है।',
      'ਫ਼ਰਾਂਸੀਸੀ ਲੋਕ ਇਹ ਗੱਲਾਂ ਰੋਜ਼ ਕਹਿੰਦੇ ਹਨ, ਅਤੇ ਸ਼ਬਦਾਂ ਦੀ ਕੋਈ ਸੂਚੀ ਇਨ੍ਹਾਂ ਨੂੰ ਨਹੀਂ ਸਮਝਾਉਂਦੀ। ਇੱਥੇ ਹਰ ਮੁਹਾਵਰੇ ਦਾ ਇੱਕ ਚਿੱਤਰ ਹੈ ਜੋ ਉਸ ਨੂੰ ਸ਼ਬਦ-ਦਰ-ਸ਼ਬਦ ਵਿਖਾਉਂਦਾ ਹੈ, ਫਿਰ ਉਸ ਦਾ ਅਸਲ ਮਤਲਬ, ਉਦਾਹਰਣਾਂ ਅਤੇ ਉਸ ਨੂੰ ਬਿਨਾਂ ਗ਼ਲਤੀ ਬੋਲਣ ਦਾ ਤਰੀਕਾ। ਪਹਿਲਾਂ ਤੁਸੀਂ ਅੰਦਾਜ਼ਾ ਲਾਉਂਦੇ ਹੋ। ਫਿਰ ਚਿੱਤਰ ਖੇਡਾਂ ਵਿੱਚ ਮੁੜ ਆਉਂਦੇ ਹਨ, ਅਤੇ ਹਰ ਪੂਰਾ ਕੀਤਾ ਅਧਿਆਇ ਕਵਰ ਉੱਤੇ ਇੱਕ ਨਵਾਂ ਰੰਗ ਛਾਪ ਦਿੰਦਾ ਹੈ।',
    ],
    note: [
      'Explanations in English. All the examples are in French.',
      'Les explications sont en anglais pour le moment. Tous les exemples sont en français.',
      'समझाइश अभी अंग्रेज़ी में है। सारी मिसालें फ़्रेंच में हैं।',
      'ਸਮਝਾਉਣੀ ਹਾਲੇ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਹੈ। ਸਾਰੀਆਂ ਉਦਾਹਰਣਾਂ ਫ਼ਰਾਂਸੀਸੀ ਵਿੱਚ ਹਨ।',
    ],
    related: 'expressions',
    art: { Cover: IdiomsCover, Spine: IdiomsSpine },
    wins: IDIOMS_WINS,
    load: () => import('./lapin/book').then(m => m.SHELL),
  },
  {
    id: 'parler-sans-hesiter', slug: { en: 'speak-french-fluently', fr: 'parler-francais-couramment' }, title: 'Parler sans hésiter', more: 'Les clés d’un français fluide', look: 'is-fluide', thick: 3.9, subject: 'everyday', chapters: 12, exercises: 75,
    sub: [
      'How to speak French without stopping at every word: twelve keys, and thirty days of practice.',
      'Parler français sans s’arrêter à chaque mot : douze clés et trente jours de pratique.',
      'हर शब्द पर रुके बिना फ़्रेंच बोलें: बारह कुंजियाँ और तीस दिन का अभ्यास।',
      'ਹਰ ਸ਼ਬਦ ਉੱਤੇ ਰੁਕੇ ਬਿਨਾਂ ਫ਼ਰਾਂਸੀਸੀ ਬੋਲੋ: ਬਾਰਾਂ ਕੁੰਜੀਆਂ ਅਤੇ ਤੀਹ ਦਿਨਾਂ ਦਾ ਅਭਿਆਸ।',
    ],
    about: [
      'Twelve keys, each with a tip that works the same day. Speak against the clock, chain blocks of words, tie the sounds together, get past the word that is missing, and follow a thirty-day programme. Every two keys you finish undo a knot in the line on the cover.',
      'Douze clés, et dans chacune une astuce qui sert le jour même. Parlez contre la montre, enchaînez des blocs de mots, liez les sons, contournez le mot qui manque et suivez un programme de trente jours. Toutes les deux clés terminées, un nœud se défait sur la couverture.',
      'बारह कुंजियाँ, और हर एक में उसी दिन काम आने वाली एक तरकीब। घड़ी के सामने बोलें, शब्दों के समूह जोड़ें, ध्वनियों को मिलाएँ, जो शब्द याद न आए उसका रास्ता निकालें और तीस दिन का कार्यक्रम अपनाएँ। हर दो कुंजियाँ पूरी होने पर कवर की रेखा की एक गाँठ खुल जाती है।',
      'ਬਾਰਾਂ ਕੁੰਜੀਆਂ, ਅਤੇ ਹਰ ਇੱਕ ਵਿੱਚ ਉਸੇ ਦਿਨ ਕੰਮ ਆਉਣ ਵਾਲਾ ਇੱਕ ਨੁਕਤਾ। ਘੜੀ ਦੇ ਸਾਹਮਣੇ ਬੋਲੋ, ਸ਼ਬਦਾਂ ਦੇ ਸਮੂਹ ਜੋੜੋ, ਧੁਨੀਆਂ ਨੂੰ ਮਿਲਾਓ, ਜੋ ਸ਼ਬਦ ਯਾਦ ਨਾ ਆਵੇ ਉਸ ਦਾ ਰਾਹ ਕੱਢੋ ਅਤੇ ਤੀਹ ਦਿਨਾਂ ਦਾ ਪ੍ਰੋਗਰਾਮ ਅਪਣਾਓ। ਹਰ ਦੋ ਕੁੰਜੀਆਂ ਪੂਰੀਆਂ ਹੋਣ ਉੱਤੇ ਕਵਰ ਦੀ ਰੇਖਾ ਦੀ ਇੱਕ ਗੰਢ ਖੁੱਲ੍ਹ ਜਾਂਦੀ ਹੈ।',
    ],
    note: [
      'Explanations in English. All the examples are in French.',
      'Les explications sont en anglais pour le moment. Tous les exemples sont en français.',
      'समझाइश अभी अंग्रेज़ी में है। सारी मिसालें फ़्रेंच में हैं।',
      'ਸਮਝਾਉਣੀ ਹਾਲੇ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਹੈ। ਸਾਰੀਆਂ ਉਦਾਹਰਣਾਂ ਫ਼ਰਾਂਸੀਸੀ ਵਿੱਚ ਹਨ।',
    ],
    related: 'conversation',
    art: { Cover: FluentCover, Spine: FluentSpine },
    wins: FLUENT_WINS,
    load: () => import('./fluide/book').then(m => m.SHELL),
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
    id: 'code-de-la-grammaire', slug: { en: 'special-grammar-points', fr: 'points-de-grammaire-speciaux' }, title: 'Le code de la grammaire', more: 'Les points de grammaire spéciaux', look: 'is-route', thick: 4.6, subject: 'grammar', chapters: 13, exercises: 113,
    sub: [
      'The twelve places where French grammar skids, and how to take each bend.',
      'Les douze endroits où la grammaire française dérape, et comment prendre chaque virage.',
      'वे बारह मोड़ जहाँ फ़्रेंच व्याकरण में सब फिसलते हैं, और हर मोड़ को पार करने का तरीक़ा।',
      'ਉਹ ਬਾਰਾਂ ਮੋੜ ਜਿੱਥੇ ਫ਼ਰਾਂਸੀਸੀ ਵਿਆਕਰਨ ਵਿੱਚ ਸਾਰੇ ਤਿਲਕਦੇ ਹਨ, ਅਤੇ ਹਰ ਮੋੜ ਕੱਟਣ ਦਾ ਤਰੀਕਾ।',
    ],
    about: [
      'Seven in the morning, a small orange driving-school car, and an exam by the sea at half past nine tonight. On the way, twelve points where everybody skids: c’est or il est, y or en, depuis or pendant, the subjunctive… Each rule has its road sign and its number. At the end, forty questions, and a licence with your name on it.',
      'Sept heures du matin, une petite voiture-école orange, et un examen au bord de la mer ce soir à vingt et une heures trente. En route, douze points où tout le monde dérape : c’est ou il est, y ou en, depuis ou pendant, le subjonctif… Chaque règle a son panneau et son numéro. À l’arrivée, quarante questions, et un permis à votre nom.',
      'सुबह के सात बजे, ड्राइविंग स्कूल की एक छोटी नारंगी कार, और आज रात साढ़े नौ बजे समुद्र के किनारे इम्तिहान। रास्ते में बारह जगहें जहाँ सब फिसलते हैं: c’est या il est, y या en, depuis या pendant, सब्जंक्टिव… हर नियम का अपना सड़क-चिह्न और अपना नंबर है। आख़िर में चालीस सवाल, और आपके नाम का लाइसेंस।',
      'ਸਵੇਰ ਦੇ ਸੱਤ ਵਜੇ, ਡਰਾਈਵਿੰਗ ਸਕੂਲ ਦੀ ਇੱਕ ਛੋਟੀ ਸੰਤਰੀ ਕਾਰ, ਅਤੇ ਅੱਜ ਰਾਤ ਸਾਢੇ ਨੌਂ ਵਜੇ ਸਮੁੰਦਰ ਕੰਢੇ ਇਮਤਿਹਾਨ। ਰਾਹ ਵਿੱਚ ਬਾਰਾਂ ਥਾਵਾਂ ਜਿੱਥੇ ਸਾਰੇ ਤਿਲਕਦੇ ਹਨ: c’est ਜਾਂ il est, y ਜਾਂ en, depuis ਜਾਂ pendant, ਸਬਜੰਕਟਿਵ… ਹਰ ਨਿਯਮ ਦਾ ਆਪਣਾ ਸੜਕ-ਚਿੰਨ੍ਹ ਅਤੇ ਆਪਣਾ ਨੰਬਰ ਹੈ। ਅਖ਼ੀਰ ਵਿੱਚ ਚਾਲੀ ਸਵਾਲ, ਅਤੇ ਤੁਹਾਡੇ ਨਾਂ ਦਾ ਲਾਇਸੈਂਸ।',
    ],
    note: [
      'Explanations in English. All the examples are in French.',
      'Les explications sont en anglais pour le moment. Tous les exemples sont en français.',
      'समझाइश अभी अंग्रेज़ी में है। सारी मिसालें फ़्रेंच में हैं।',
      'ਸਮਝਾਉਣੀ ਹਾਲੇ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਹੈ। ਸਾਰੀਆਂ ਉਦਾਹਰਣਾਂ ਫ਼ਰਾਂਸੀਸੀ ਵਿੱਚ ਹਨ।',
    ],
    related: 'grammar',
    art: { Cover: RoadCover, Spine: RoadSpine },
    wins: ROAD_WINS,
    load: () => import('./route/book').then(m => m.SHELL),
  },
  {
    id: 'toutes-les-nuances', slug: { en: 'french-synonyms', fr: 'synonymes-francais' }, title: 'Toutes les nuances', more: 'Les Synonymes', look: 'is-nuances', thick: 4.6, subject: 'words', chapters: 13, exercises: 89,
    sub: [
      'Three hundred and fifty French synonyms, sorted by strength like the colours of a paint chart.',
      'Trois cent cinquante synonymes français, classés du plus pâle au plus fort, comme sur un nuancier.',
      'साढ़े तीन सौ फ़्रेंच पर्यायवाची, रंगों की पट्टी की तरह हल्के से गहरे तक सजे हुए।',
      'ਸਾਢੇ ਤਿੰਨ ਸੌ ਫ਼ਰਾਂਸੀਸੀ ਸਮਾਨਾਰਥੀ ਸ਼ਬਦ, ਰੰਗਾਂ ਦੀ ਪੱਟੀ ਵਾਂਗ ਹਲਕੇ ਤੋਂ ਗੂੜ੍ਹੇ ਤੱਕ ਸਜੇ ਹੋਏ।',
    ],
    about: [
      'Basile says “bon”, “bien” and “faire” for everything: that is why he is grey in all the pictures. Help him to find better words. The deeper the colour, the stronger the word, and each one says whether it is for a friend, for everybody or for a letter. Each chapter you finish paints one more card on the cover.',
      'Basile dit « bon », « bien » et « faire » à tout propos : voilà pourquoi il est gris sur toutes les images. Aidez-le à trouver mieux. Plus la couleur est foncée, plus le mot est fort, et chacun précise s’il convient à un ami, à tout le monde ou à une lettre. Chaque chapitre terminé peint une carte de plus sur la couverture.',
      'बाज़ील हर बात के लिए “bon”, “bien” और “faire” ही कहता है: इसीलिए वह हर तस्वीर में धूसर है। बेहतर शब्द ढूँढने में उसकी मदद करें। रंग जितना गहरा, शब्द उतना ज़ोरदार, और हर शब्द के साथ लिखा है कि वह दोस्त के लिए है, सबके लिए या चिट्ठी के लिए। हर पूरा किया गया अध्याय आवरण पर एक और पत्ती रंग देता है।',
      'ਬਾਜ਼ੀਲ ਹਰ ਗੱਲ ਲਈ “bon”, “bien” ਅਤੇ “faire” ਹੀ ਕਹਿੰਦਾ ਹੈ: ਇਸੇ ਲਈ ਉਹ ਹਰ ਤਸਵੀਰ ਵਿੱਚ ਸਲੇਟੀ ਹੈ। ਬਿਹਤਰ ਸ਼ਬਦ ਲੱਭਣ ਵਿੱਚ ਉਸ ਦੀ ਮਦਦ ਕਰੋ। ਰੰਗ ਜਿੰਨਾ ਗੂੜ੍ਹਾ, ਸ਼ਬਦ ਓਨਾ ਜ਼ੋਰਦਾਰ, ਅਤੇ ਹਰ ਸ਼ਬਦ ਨਾਲ ਲਿਖਿਆ ਹੈ ਕਿ ਉਹ ਦੋਸਤ ਲਈ ਹੈ, ਸਾਰਿਆਂ ਲਈ ਜਾਂ ਚਿੱਠੀ ਲਈ। ਹਰ ਪੂਰਾ ਕੀਤਾ ਅਧਿਆਇ ਕਵਰ ਉੱਤੇ ਇੱਕ ਹੋਰ ਪੱਤੀ ਰੰਗ ਦਿੰਦਾ ਹੈ।',
    ],
    note: [
      'Explanations in English. All the examples are in French.',
      'Les explications sont en anglais pour le moment. Tous les exemples sont en français.',
      'समझाइश अभी अंग्रेज़ी में है। सारी मिसालें फ़्रेंच में हैं।',
      'ਸਮਝਾਉਣੀ ਹਾਲੇ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਹੈ। ਸਾਰੀਆਂ ਉਦਾਹਰਣਾਂ ਫ਼ਰਾਂਸੀਸੀ ਵਿੱਚ ਹਨ।',
    ],
    related: 'grammar',
    art: { Cover: ShadesCover, Spine: ShadesSpine },
    wins: SHADES_WINS,
    load: () => import('./nuances/book').then(m => m.SHELL),
  },
  {
    id: 'le-jour-et-la-nuit', slug: { en: 'french-opposites', fr: 'contraires-francais' }, title: 'Le jour et la nuit', more: 'Les Contraires', look: 'is-contraires', thick: 4.6, subject: 'words', chapters: 13, exercises: 86,
    sub: [
      'French opposites, two by two: 352 pairs in one house, where one neighbour lives by day and the other by night.',
      'Les contraires du français, deux par deux : 352 paires dans une seule maison, où une voisine vit le jour et son voisin la nuit.',
      'फ़्रेंच के विलोम शब्द, जोड़ी में: 352 जोड़ियाँ, और एक घर जहाँ एक पड़ोसन दिन में जीती है और एक पड़ोसी रात में।',
      'ਫ਼ਰਾਂਸੀਸੀ ਦੇ ਉਲਟ ਸ਼ਬਦ, ਜੋੜਿਆਂ ਵਿੱਚ: 352 ਜੋੜੇ, ਅਤੇ ਇੱਕ ਘਰ ਜਿੱਥੇ ਇੱਕ ਗੁਆਂਢਣ ਦਿਨੇ ਜਿਊਂਦੀ ਹੈ ਅਤੇ ਇੱਕ ਗੁਆਂਢੀ ਰਾਤ ਨੂੰ।',
    ],
    about: [
      'Aurore delivers the post and gets up at five. Samir is a night nurse and comes home when she goes out. They live in the same house, share a cat without knowing it, and have never met. In every chapter you read the notes they leave each other, and you learn the words two by two: one on the page of the day, its opposite on the page of the night. Finish a chapter, and a window lights up on the cover.',
      'Aurore est factrice et se lève à cinq heures. Samir est infirmier de nuit et rentre quand elle sort. Ils habitent la même maison, partagent un chat sans le savoir, et ne se sont jamais vus. À chaque chapitre, vous lisez les mots qu’ils se laissent dans l’escalier, et vous apprenez le vocabulaire deux par deux : un mot sur la page du jour, son contraire sur la page de la nuit. Un chapitre terminé, et une fenêtre s’allume sur la couverture.',
      'ओरोर डाक बाँटती है और सुबह पाँच बजे उठती है। समीर रात का नर्स है और जब वह निकलती है, तब घर लौटता है। दोनों एक ही घर में रहते हैं, बिना जाने एक ही बिल्ली पालते हैं, और कभी मिले नहीं। हर अध्याय में आप वे पर्चियाँ पढ़ते हैं जो वे एक-दूसरे के लिए सीढ़ियों पर छोड़ते हैं, और शब्द जोड़ी में सीखते हैं: एक दिन के पन्ने पर, उसका उलटा रात के पन्ने पर। अध्याय पूरा कीजिए, और कवर पर एक खिड़की जल उठती है।',
      'ਓਰੋਰ ਡਾਕ ਵੰਡਦੀ ਹੈ ਅਤੇ ਸਵੇਰੇ ਪੰਜ ਵਜੇ ਉੱਠਦੀ ਹੈ। ਸਮੀਰ ਰਾਤ ਦਾ ਨਰਸ ਹੈ ਅਤੇ ਜਦੋਂ ਉਹ ਨਿਕਲਦੀ ਹੈ, ਉਦੋਂ ਘਰ ਮੁੜਦਾ ਹੈ। ਦੋਵੇਂ ਇੱਕੋ ਘਰ ਵਿੱਚ ਰਹਿੰਦੇ ਹਨ, ਬਿਨਾਂ ਜਾਣੇ ਇੱਕੋ ਬਿੱਲੀ ਪਾਲਦੇ ਹਨ, ਅਤੇ ਕਦੇ ਮਿਲੇ ਨਹੀਂ। ਹਰ ਅਧਿਆਇ ਵਿੱਚ ਤੁਸੀਂ ਉਹ ਪਰਚੀਆਂ ਪੜ੍ਹਦੇ ਹੋ ਜੋ ਉਹ ਇੱਕ-ਦੂਜੇ ਲਈ ਪੌੜੀਆਂ ਉੱਤੇ ਛੱਡਦੇ ਹਨ, ਅਤੇ ਸ਼ਬਦ ਜੋੜਿਆਂ ਵਿੱਚ ਸਿੱਖਦੇ ਹੋ: ਇੱਕ ਦਿਨ ਦੇ ਪੰਨੇ ਉੱਤੇ, ਉਸ ਦਾ ਉਲਟ ਰਾਤ ਦੇ ਪੰਨੇ ਉੱਤੇ। ਅਧਿਆਇ ਪੂਰਾ ਕਰੋ, ਅਤੇ ਕਵਰ ਉੱਤੇ ਇੱਕ ਖਿੜਕੀ ਜਗ ਪੈਂਦੀ ਹੈ।',
    ],
    note: [
      'Explanations in English. All the examples are in French.',
      'Les explications sont en anglais pour le moment. Tous les exemples sont en français.',
      'समझाइश अभी अंग्रेज़ी में है। सारी मिसालें फ़्रेंच में हैं।',
      'ਸਮਝਾਉਣੀ ਹਾਲੇ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਹੈ। ਸਾਰੀਆਂ ਉਦਾਹਰਣਾਂ ਫ਼ਰਾਂਸੀਸੀ ਵਿੱਚ ਹਨ।',
    ],
    related: 'grammar',
    art: { Cover: DayNightCover, Spine: DayNightSpine },
    wins: DAY_WINS,
    load: () => import('./contraires/book').then(m => m.SHELL),
  },
  {
    id: 'un-ver-dans-un-verre', slug: { en: 'french-homonyms', fr: 'homonymes-francais' }, title: 'Un ver dans un verre', more: 'Les Homonymes', look: 'is-homonymes', thick: 4.6, subject: 'words', chapters: 13, exercises: 94,
    sub: [
      'French words that sound the same, and the small test that tells them apart.',
      'Les mots qui se prononcent pareil, et le petit test qui les distingue.',
      'एक जैसे सुनाई देने वाले फ़्रेंच शब्द, और उन्हें अलग पहचानने की छोटी-सी तरकीब।',
      'ਇੱਕੋ ਜਿਹੇ ਸੁਣਨ ਵਾਲੇ ਫ਼ਰਾਂਸੀਸੀ ਸ਼ਬਦ, ਅਤੇ ਉਨ੍ਹਾਂ ਨੂੰ ਵੱਖ ਪਛਾਣਨ ਦੀ ਛੋਟੀ ਜਿਹੀ ਜੁਗਤ।',
    ],
    about: [
      'It rains on Sunday, so the Vernets get the cards out. Odette cheats, Bruno mishears, Nadia corrects. 108 families of French homonyms, from a and à to ver, verre, vert and vers: each word has its card, its sentence and its test. Finish a chapter, and its card turns over on the cover.',
      'Le dimanche, il pleut, et les Vernet sortent les cartes. Odette triche, Bruno entend de travers, Nadia corrige. 108 familles d’homonymes, de a et à jusqu’à ver, verre, vert et vers : chaque mot a sa carte, sa phrase et son test. Un chapitre fini, et sa carte se retourne sur la couverture.',
      'रविवार को बारिश होती है, इसलिए वर्ने परिवार ताश निकालता है। ओदेत बेईमानी करती है, ब्रूनो कुछ का कुछ सुनता है, नादिया ग़लती सुधारती है। a और à से लेकर ver, verre, vert और vers तक समान ध्वनि वाले शब्दों के 108 परिवार: हर शब्द का अपना पत्ता, अपना वाक्य और अपनी तरकीब है। अध्याय पूरा कीजिए, और आवरण पर उसका पत्ता पलट जाता है।',
      'ਐਤਵਾਰ ਨੂੰ ਮੀਂਹ ਪੈਂਦਾ ਹੈ, ਇਸ ਲਈ ਵਰਨੇ ਪਰਿਵਾਰ ਤਾਸ਼ ਕੱਢ ਲੈਂਦਾ ਹੈ। ਓਦੇਤ ਬੇਈਮਾਨੀ ਕਰਦੀ ਹੈ, ਬਰੂਨੋ ਕੁਝ ਦਾ ਕੁਝ ਸੁਣਦਾ ਹੈ, ਨਾਦੀਆ ਗ਼ਲਤੀ ਠੀਕ ਕਰਦੀ ਹੈ। a ਅਤੇ à ਤੋਂ ਲੈ ਕੇ ver, verre, vert ਅਤੇ vers ਤੱਕ ਇੱਕੋ ਧੁਨੀ ਵਾਲੇ ਸ਼ਬਦਾਂ ਦੇ 108 ਪਰਿਵਾਰ: ਹਰ ਸ਼ਬਦ ਦਾ ਆਪਣਾ ਪੱਤਾ, ਆਪਣਾ ਵਾਕ ਅਤੇ ਆਪਣੀ ਜੁਗਤ ਹੈ। ਅਧਿਆਇ ਪੂਰਾ ਕਰੋ, ਅਤੇ ਕਵਰ ਉੱਤੇ ਉਸ ਦਾ ਪੱਤਾ ਪਲਟ ਜਾਂਦਾ ਹੈ।',
    ],
    note: [
      'Explanations in English. All the examples are in French.',
      'Les explications sont en anglais pour le moment. Tous les exemples sont en français.',
      'समझाइश अभी अंग्रेज़ी में है। सारी मिसालें फ़्रेंच में हैं।',
      'ਸਮਝਾਉਣੀ ਹਾਲੇ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਹੈ। ਸਾਰੀਆਂ ਉਦਾਹਰਣਾਂ ਫ਼ਰਾਂਸੀਸੀ ਵਿੱਚ ਹਨ।',
    ],
    related: 'grammar',
    art: { Cover: FamiliesCover, Spine: FamiliesSpine },
    wins: FAMILY_WINS,
    load: () => import('./homonymes/book').then(m => m.SHELL),
  },
  {
    id: 'sous-le-masque', slug: { en: 'french-false-friends', fr: 'faux-amis-anglais-francais' }, title: 'Sous le masque', more: 'Les Faux Amis', look: 'is-masque', thick: 4.6, subject: 'words', chapters: 13, exercises: 87,
    sub: [
      'French words that look like English ones and mean something else: 207 false friends, met in one night at a masked ball.',
      'Des mots français qui ressemblent à l’anglais et disent autre chose : 207 faux amis à démasquer en une nuit de bal.',
      'फ़्रेंच के वे शब्द जो अंग्रेज़ी जैसे दिखते हैं पर मतलब कुछ और होता है: मुखौटों वाली एक रात में 207 झूठे दोस्त।',
      'ਫ਼ਰਾਂਸੀਸੀ ਦੇ ਉਹ ਸ਼ਬਦ ਜੋ ਅੰਗਰੇਜ਼ੀ ਵਰਗੇ ਦਿਸਦੇ ਹਨ ਪਰ ਮਤਲਬ ਕੁਝ ਹੋਰ ਹੁੰਦਾ ਹੈ: ਮੁਖੌਟਿਆਂ ਵਾਲੀ ਇੱਕ ਰਾਤ ਵਿੱਚ 207 ਝੂਠੇ ਦੋਸਤ।',
    ],
    about: [
      'Olive, a journalist from Leeds, is invited to a masked ball in France. She has read the invitation twice and got it all wrong. Every word there wears a mask: the English word that you think you see. You take it off, the picture changes, and you see what the French really says. From the cloakroom to the roof, you go through the house hour by hour, with eight guests, one thief and seven clues, each of them built on a false friend. Finish a chapter, and a feather lights up on the cover.',
      'Olive, journaliste à Leeds, est invitée à un bal masqué en France. Elle a lu l’invitation deux fois, et elle a tout compris de travers. Là-bas, chaque mot porte un masque : le mot anglais que l’on croit reconnaître. Vous l’enlevez, l’image change, et vous voyez ce que le français dit vraiment. Du vestiaire jusqu’aux toits, vous traversez la maison heure par heure, avec huit invités, un voleur et sept indices, qui cachent chacun un faux ami. Un chapitre terminé, et une plume s’allume sur la couverture.',
      'लीड्स की पत्रकार ऑलिव को फ़्रांस में मुखौटों वाली एक दावत का न्योता मिलता है। उसने न्योता दो बार पढ़ा, और सब कुछ उल्टा समझ लिया। वहाँ हर शब्द मुखौटा पहने है: वह अंग्रेज़ी शब्द जो आपको लगता है कि आप देख रहे हैं। आप मुखौटा हटाते हैं, तस्वीर बदल जाती है, और पता चलता है कि फ़्रेंच असल में क्या कह रही है। कोट रखने के कमरे से लेकर छत तक, आप घंटे दर घंटे पूरा घर घूमते हैं: आठ मेहमान, एक चोर और सात सुराग, और हर सुराग में एक झूठा दोस्त छिपा है। एक अध्याय पूरा कीजिए, और किताब के कवर पर एक पंख चमक उठता है।',
      'ਲੀਡਜ਼ ਦੀ ਪੱਤਰਕਾਰ ਔਲਿਵ ਨੂੰ ਫ਼ਰਾਂਸ ਵਿੱਚ ਮੁਖੌਟਿਆਂ ਵਾਲੀ ਇੱਕ ਦਾਅਵਤ ਦਾ ਸੱਦਾ ਮਿਲਦਾ ਹੈ। ਉਸ ਨੇ ਸੱਦਾ ਦੋ ਵਾਰ ਪੜ੍ਹਿਆ, ਅਤੇ ਸਭ ਕੁਝ ਉਲਟਾ ਸਮਝ ਲਿਆ। ਉੱਥੇ ਹਰ ਸ਼ਬਦ ਨੇ ਮੁਖੌਟਾ ਪਾਇਆ ਹੋਇਆ ਹੈ: ਉਹ ਅੰਗਰੇਜ਼ੀ ਸ਼ਬਦ ਜੋ ਤੁਹਾਨੂੰ ਲੱਗਦਾ ਹੈ ਕਿ ਤੁਸੀਂ ਵੇਖ ਰਹੇ ਹੋ। ਤੁਸੀਂ ਮੁਖੌਟਾ ਲਾਹੁੰਦੇ ਹੋ, ਤਸਵੀਰ ਬਦਲ ਜਾਂਦੀ ਹੈ, ਅਤੇ ਪਤਾ ਲੱਗਦਾ ਹੈ ਕਿ ਫ਼ਰਾਂਸੀਸੀ ਅਸਲ ਵਿੱਚ ਕੀ ਕਹਿ ਰਹੀ ਹੈ। ਕੋਟ ਰੱਖਣ ਵਾਲੇ ਕਮਰੇ ਤੋਂ ਛੱਤ ਤੱਕ, ਤੁਸੀਂ ਘੰਟਾ-ਘੰਟਾ ਕਰਕੇ ਪੂਰਾ ਘਰ ਘੁੰਮਦੇ ਹੋ: ਅੱਠ ਮਹਿਮਾਨ, ਇੱਕ ਚੋਰ ਅਤੇ ਸੱਤ ਸੁਰਾਗ਼, ਅਤੇ ਹਰ ਸੁਰਾਗ਼ ਵਿੱਚ ਇੱਕ ਝੂਠਾ ਦੋਸਤ ਲੁਕਿਆ ਹੈ। ਇੱਕ ਅਧਿਆਇ ਪੂਰਾ ਕਰੋ, ਅਤੇ ਕਿਤਾਬ ਦੇ ਕਵਰ ਉੱਤੇ ਇੱਕ ਖੰਭ ਚਮਕ ਪੈਂਦਾ ਹੈ।',
    ],
    note: [
      'Explanations in English. All the examples are in French.',
      'Les explications sont en anglais pour le moment. Tous les exemples sont en français.',
      'समझाइश अभी अंग्रेज़ी में है। सारी मिसालें फ़्रेंच में हैं।',
      'ਸਮਝਾਉਣੀ ਹਾਲੇ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਹੈ। ਸਾਰੀਆਂ ਉਦਾਹਰਣਾਂ ਫ਼ਰਾਂਸੀਸੀ ਵਿੱਚ ਹਨ।',
    ],
    related: 'expressions',
    art: { Cover: MaskCover, Spine: MaskSpine },
    wins: MASK_WINS,
    load: () => import('./masque/book').then(m => m.SHELL),
  },
  {
    id: 'la-ville-aux-mille-mots', slug: { en: 'first-1000-french-words', fr: 'mille-premiers-mots-francais' }, title: 'La ville aux mille mots', more: 'Les 1 000 premiers mots', look: 'is-ville', thick: 4.6, subject: 'beginner', chapters: 15, exercises: 109,
    sub: [
      'The first 1,000 words of French, in a town drawn in white. Find a word, and the thing gets its colour back.',
      'Les 1 000 premiers mots du français, dans une ville toute blanche. Trouvez un mot, et la chose reprend sa couleur.',
      'फ़्रेंच के पहले 1,000 शब्द, एक बिल्कुल सफ़ेद शहर में। एक शब्द ढूँढिए, और उस चीज़ का रंग लौट आता है।',
      'ਫ਼ਰਾਂਸੀਸੀ ਦੇ ਪਹਿਲੇ 1,000 ਸ਼ਬਦ, ਇੱਕ ਬਿਲਕੁਲ ਚਿੱਟੇ ਸ਼ਹਿਰ ਵਿੱਚ। ਇੱਕ ਸ਼ਬਦ ਲੱਭੋ, ਅਤੇ ਉਸ ਚੀਜ਼ ਦਾ ਰੰਗ ਮੁੜ ਆਉਂਦਾ ਹੈ।',
    ],
    about: [
      'This morning the town woke up white: it has lost its words, and its colours have gone with them. Zélie has just got off the night train; Lucien, who paints the shop signs, needs help. You spend a whole day with them, from the bedroom to the carnival, by way of the kitchen, the market, the hospital and the station. You touch a thing, you hear its name, and it gets its colour back. By midnight you have painted the whole town, and learned 1,076 words.',
      'Ce matin, la ville s’est réveillée toute blanche : elle a perdu ses mots, et ses couleurs sont parties avec eux. Zélie descend du train de nuit ; Lucien, qui peint les enseignes, a besoin d’aide. Vous passez toute une journée avec eux, de la chambre au carnaval, en passant par la cuisine, le marché, l’hôpital et la gare. Vous touchez une chose, vous entendez son nom, et elle reprend sa couleur. À minuit, vous avez repeint toute la ville, et appris 1 076 mots.',
      'आज सुबह शहर जागा तो पूरा सफ़ेद था: उसके शब्द खो गए हैं, और उनके साथ रंग भी चले गए हैं। ज़ेली अभी-अभी रात की ट्रेन से उतरी है; लूसिएँ, जो दुकानों के नाम रंगते हैं, उन्हें मदद चाहिए। आप उनके साथ पूरा एक दिन बिताते हैं, सोने के कमरे से कार्निवल तक, रसोई, बाज़ार, अस्पताल और स्टेशन से होते हुए। आप किसी चीज़ को छूते हैं, उसका नाम सुनते हैं, और उसका रंग लौट आता है। आधी रात तक आप पूरा शहर रंग चुके होते हैं, और 1,076 शब्द सीख चुके होते हैं।',
      'ਅੱਜ ਸਵੇਰੇ ਸ਼ਹਿਰ ਜਾਗਿਆ ਤਾਂ ਪੂਰਾ ਚਿੱਟਾ ਸੀ: ਉਸ ਦੇ ਸ਼ਬਦ ਗੁਆਚ ਗਏ ਹਨ, ਅਤੇ ਉਨ੍ਹਾਂ ਦੇ ਨਾਲ ਰੰਗ ਵੀ ਚਲੇ ਗਏ ਹਨ। ਜ਼ੇਲੀ ਹੁਣੇ-ਹੁਣੇ ਰਾਤ ਦੀ ਰੇਲਗੱਡੀ ਤੋਂ ਉੱਤਰੀ ਹੈ; ਲੂਸੀਐਂ, ਜੋ ਦੁਕਾਨਾਂ ਦੇ ਨਾਂ ਰੰਗਦਾ ਹੈ, ਨੂੰ ਮਦਦ ਚਾਹੀਦੀ ਹੈ। ਤੁਸੀਂ ਉਨ੍ਹਾਂ ਨਾਲ ਪੂਰਾ ਇੱਕ ਦਿਨ ਬਿਤਾਉਂਦੇ ਹੋ, ਸੌਣ ਵਾਲੇ ਕਮਰੇ ਤੋਂ ਕਾਰਨੀਵਾਲ ਤੱਕ, ਰਸੋਈ, ਬਜ਼ਾਰ, ਹਸਪਤਾਲ ਅਤੇ ਸਟੇਸ਼ਨ ਤੋਂ ਹੁੰਦੇ ਹੋਏ। ਤੁਸੀਂ ਕਿਸੇ ਚੀਜ਼ ਨੂੰ ਛੂੰਹਦੇ ਹੋ, ਉਸ ਦਾ ਨਾਂ ਸੁਣਦੇ ਹੋ, ਅਤੇ ਉਸ ਦਾ ਰੰਗ ਮੁੜ ਆਉਂਦਾ ਹੈ। ਅੱਧੀ ਰਾਤ ਤੱਕ ਤੁਸੀਂ ਪੂਰਾ ਸ਼ਹਿਰ ਰੰਗ ਚੁੱਕੇ ਹੁੰਦੇ ਹੋ, ਅਤੇ 1,076 ਸ਼ਬਦ ਸਿੱਖ ਚੁੱਕੇ ਹੁੰਦੇ ਹੋ।',
    ],
    note: [
      'Explanations in English. All the examples are in French.',
      'Les explications sont en anglais pour le moment. Tous les exemples sont en français.',
      'समझाइश अभी अंग्रेज़ी में है। सारी मिसालें फ़्रेंच में हैं।',
      'ਸਮਝਾਉਣੀ ਹਾਲੇ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਹੈ। ਸਾਰੀਆਂ ਉਦਾਹਰਣਾਂ ਫ਼ਰਾਂਸੀਸੀ ਵਿੱਚ ਹਨ।',
    ],
    related: 'beginner',
    art: { Cover: TownCover, Spine: TownSpine },
    wins: TOWN_WINS,
    load: () => import('./ville/book').then(m => m.SHELL),
  },
  {
    id: 'premier-jour', slug: { en: 'french-for-work', fr: 'francais-au-travail' }, title: 'Premier jour', more: 'Le français au travail', look: 'is-bureau', thick: 4.6, subject: 'everyday', chapters: 13, exercises: 87,
    sub: [
      'The French of the office, from the job advert to the farewell speech: one building, and one whole year.',
      'Le français du bureau, de l’annonce d’emploi au discours de départ : une seule maison, et toute une année.',
      'दफ़्तर की फ़्रेंच, नौकरी के विज्ञापन से लेकर विदाई के भाषण तक: एक ही इमारत, और पूरा एक साल।',
      'ਦਫ਼ਤਰ ਦੀ ਫ਼ਰਾਂਸੀਸੀ, ਨੌਕਰੀ ਦੇ ਇਸ਼ਤਿਹਾਰ ਤੋਂ ਵਿਦਾਇਗੀ ਦੇ ਭਾਸ਼ਣ ਤੱਕ: ਇੱਕੋ ਇਮਾਰਤ, ਅਤੇ ਪੂਰਾ ਇੱਕ ਸਾਲ।',
    ],
    about: [
      'On a rainy evening in Lyon, Priya reads a job advert in the window of a small lamp maker’s. A year later, she gives a speech on its roof. In between, twelve rooms: the CV, the interview, the first day, the emails, the calls, the meetings, the coffee machine, the day when everything goes wrong. You learn what is said, what is written and what is only hinted at. Finish the exercises of a room, and its lamps come on.',
      'Un soir de pluie, à Lyon, Priya lit une annonce d’emploi dans la vitrine d’une petite fabrique de lampes. Un an plus tard, elle fait un discours sur le toit. Entre les deux, douze pièces : le CV, l’entretien, le premier jour, les mails, le téléphone, les réunions, la machine à café, le jour où tout va mal. Vous apprenez ce qui se dit, ce qui s’écrit et ce qu’on laisse entendre. Terminez les exercices d’une pièce, et ses lampes s’allument.',
      'लियों की एक बरसाती शाम, प्रिया लैंप बनाने वाली एक छोटी कंपनी की खिड़की पर नौकरी का विज्ञापन पढ़ती है। एक साल बाद वह उसी इमारत की छत पर भाषण देती है। इन दोनों के बीच बारह कमरे हैं: सीवी, इंटरव्यू, पहला दिन, ईमेल, फ़ोन, मीटिंग, कॉफ़ी मशीन, और वह दिन जब सब कुछ बिगड़ जाता है। आप सीखते हैं कि क्या कहा जाता है, क्या लिखा जाता है और क्या बस इशारे में बताया जाता है। एक कमरे के अभ्यास पूरे कीजिए, और उसके लैंप जल उठते हैं।',
      'ਲਿਓਂ ਦੀ ਇੱਕ ਬਰਸਾਤੀ ਸ਼ਾਮ, ਪ੍ਰਿਆ ਲੈਂਪ ਬਣਾਉਣ ਵਾਲੀ ਇੱਕ ਛੋਟੀ ਕੰਪਨੀ ਦੀ ਖਿੜਕੀ ਉੱਤੇ ਨੌਕਰੀ ਦਾ ਇਸ਼ਤਿਹਾਰ ਪੜ੍ਹਦੀ ਹੈ। ਇੱਕ ਸਾਲ ਬਾਅਦ ਉਹ ਉਸੇ ਇਮਾਰਤ ਦੀ ਛੱਤ ਉੱਤੇ ਭਾਸ਼ਣ ਦਿੰਦੀ ਹੈ। ਇਨ੍ਹਾਂ ਦੋਵਾਂ ਦੇ ਵਿਚਕਾਰ ਬਾਰਾਂ ਕਮਰੇ ਹਨ: ਸੀਵੀ, ਇੰਟਰਵਿਊ, ਪਹਿਲਾ ਦਿਨ, ਈਮੇਲ, ਫ਼ੋਨ, ਮੀਟਿੰਗ, ਕੌਫ਼ੀ ਮਸ਼ੀਨ, ਅਤੇ ਉਹ ਦਿਨ ਜਦੋਂ ਸਭ ਕੁਝ ਵਿਗੜ ਜਾਂਦਾ ਹੈ। ਤੁਸੀਂ ਸਿੱਖਦੇ ਹੋ ਕਿ ਕੀ ਕਿਹਾ ਜਾਂਦਾ ਹੈ, ਕੀ ਲਿਖਿਆ ਜਾਂਦਾ ਹੈ ਅਤੇ ਕੀ ਸਿਰਫ਼ ਇਸ਼ਾਰੇ ਨਾਲ ਦੱਸਿਆ ਜਾਂਦਾ ਹੈ। ਇੱਕ ਕਮਰੇ ਦੇ ਅਭਿਆਸ ਪੂਰੇ ਕਰੋ, ਅਤੇ ਉਸ ਦੇ ਲੈਂਪ ਜਗ ਪੈਂਦੇ ਹਨ।',
    ],
    note: [
      'Explanations in English. All the examples are in French.',
      'Les explications sont en anglais pour le moment. Tous les exemples sont en français.',
      'समझाइश अभी अंग्रेज़ी में है। सारी मिसालें फ़्रेंच में हैं।',
      'ਸਮਝਾਉਣੀ ਹਾਲੇ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਹੈ। ਸਾਰੀਆਂ ਉਦਾਹਰਣਾਂ ਫ਼ਰਾਂਸੀਸੀ ਵਿੱਚ ਹਨ।',
    ],
    related: 'business',
    art: { Cover: OfficeCover, Spine: OfficeSpine },
    wins: OFFICE_WINS,
    load: () => import('./bureau/book').then(m => m.SHELL),
  },
  {
    id: 'a-table', slug: { en: 'french-cookbook', fr: 'recettes-en-francais' }, title: 'À table !', more: 'Le français en douze recettes', look: 'is-table', thick: 4.6, subject: 'everyday', chapters: 13, exercises: 93,
    sub: [
      'The French of food and of the table, in twelve real recipes from twelve places where French is spoken.',
      'Le français de la cuisine et de la table, en douze vraies recettes venues de douze endroits où l’on parle français.',
      'खाने और दस्तरख़ान की फ़्रेंच, बारह असली व्यंजनों में, बारह ऐसी जगहों से जहाँ फ़्रेंच बोली जाती है।',
      'ਖਾਣੇ ਅਤੇ ਮੇਜ਼ ਦੀ ਫ਼ਰਾਂਸੀਸੀ, ਬਾਰਾਂ ਅਸਲੀ ਪਕਵਾਨਾਂ ਵਿੱਚ, ਬਾਰਾਂ ਅਜਿਹੀਆਂ ਥਾਵਾਂ ਤੋਂ ਜਿੱਥੇ ਫ਼ਰਾਂਸੀਸੀ ਬੋਲੀ ਜਾਂਦੀ ਹੈ।',
    ],
    about: [
      'In Le Havre, Gabin can cook nothing but pasta. His great-aunt Odile gives him a red notebook: twelve recipes, left by the guests of her old canteen. From the crêpes of Brittany to the yassa of Dakar and the tourtière of Québec, you read the recipe, you cook it on the page by following orders in French, then you sit down to eat and join the conversation. Each finished chapter lays one more dish on the big table of the cover.',
      'Au Havre, Gabin ne sait faire que des pâtes. Sa grand-tante Odile lui donne un cahier rouge : douze recettes, laissées par les clients de son ancienne cantine. Des crêpes de Bretagne au yassa de Dakar et à la tourtière de Québec, vous lisez la recette, vous la cuisinez dans la page en suivant des consignes en français, puis vous passez à table et vous prenez part à la conversation. Chaque chapitre terminé pose un plat de plus sur la grande table de la couverture.',
      'ल आव्र शहर में गाबैं को पास्ता के सिवा कुछ पकाना नहीं आता। उसकी दादी की बहन ओदील उसे एक लाल कॉपी देती हैं: बारह व्यंजन, जो उनकी पुरानी कैंटीन के मेहमान छोड़ गए थे। ब्रिटनी के क्रेप से लेकर डकार के यासा और क्यूबेक की तूर्तियेर तक, आप विधि पढ़ते हैं, फ़्रेंच में दिए निर्देशों के साथ उसे पन्ने पर ही पकाते हैं, फिर मेज़ पर बैठकर बातचीत में शामिल होते हैं। हर पूरा हुआ अध्याय कवर की बड़ी मेज़ पर एक और पकवान सजा देता है।',
      'ਲ ਆਵਰ ਸ਼ਹਿਰ ਵਿੱਚ ਗਾਬੈਂ ਨੂੰ ਪਾਸਤੇ ਤੋਂ ਬਿਨਾਂ ਕੁਝ ਪਕਾਉਣਾ ਨਹੀਂ ਆਉਂਦਾ। ਉਸ ਦੀ ਦਾਦੀ ਦੀ ਭੈਣ ਓਦੀਲ ਉਸ ਨੂੰ ਇੱਕ ਲਾਲ ਕਾਪੀ ਦਿੰਦੀ ਹੈ: ਬਾਰਾਂ ਪਕਵਾਨ, ਜੋ ਉਸ ਦੀ ਪੁਰਾਣੀ ਕੰਟੀਨ ਦੇ ਮਹਿਮਾਨ ਛੱਡ ਗਏ ਸਨ। ਬ੍ਰਿਟਨੀ ਦੇ ਕਰੇਪ ਤੋਂ ਲੈ ਕੇ ਡਕਾਰ ਦੇ ਯਾਸਾ ਅਤੇ ਕਿਊਬੈਕ ਦੀ ਤੂਰਤੀਏਰ ਤੱਕ, ਤੁਸੀਂ ਵਿਧੀ ਪੜ੍ਹਦੇ ਹੋ, ਫ਼ਰਾਂਸੀਸੀ ਵਿੱਚ ਦਿੱਤੀਆਂ ਹਦਾਇਤਾਂ ਨਾਲ ਉਸ ਨੂੰ ਪੰਨੇ ਉੱਤੇ ਹੀ ਪਕਾਉਂਦੇ ਹੋ, ਫਿਰ ਮੇਜ਼ ਉੱਤੇ ਬੈਠ ਕੇ ਗੱਲਬਾਤ ਵਿੱਚ ਸ਼ਾਮਲ ਹੁੰਦੇ ਹੋ। ਹਰ ਪੂਰਾ ਹੋਇਆ ਅਧਿਆਇ ਕਵਰ ਦੀ ਵੱਡੀ ਮੇਜ਼ ਉੱਤੇ ਇੱਕ ਹੋਰ ਪਕਵਾਨ ਸਜਾ ਦਿੰਦਾ ਹੈ।',
    ],
    note: [
      'Explanations in English. All the examples are in French.',
      'Les explications sont en anglais pour le moment. Tous les exemples sont en français.',
      'समझाइश अभी अंग्रेज़ी में है। सारी मिसालें फ़्रेंच में हैं।',
      'ਸਮਝਾਉਣੀ ਹਾਲੇ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਹੈ। ਸਾਰੀਆਂ ਉਦਾਹਰਣਾਂ ਫ਼ਰਾਂਸੀਸੀ ਵਿੱਚ ਹਨ।',
    ],
    related: 'food',
    art: { Cover: KitchenCover, Spine: KitchenSpine },
    wins: KITCHEN_WINS,
    load: () => import('./table/book').then(m => m.SHELL),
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
