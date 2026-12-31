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
