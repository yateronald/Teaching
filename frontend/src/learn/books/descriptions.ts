// What the public page of a book says of it, under the book itself: what is inside, for
// whom, and in which language. Read by visitors and by search engines, so nothing here
// comes from the pages of a chapter. English, French, Hindi, Punjabi.
type Words = readonly [string, string, string, string];

export interface BookAbout {
  /** The title and the description search engines show: English and French. */
  title: Record<'en' | 'fr', string>;
  description: Record<'en' | 'fr', string>;
  level: Words;
  text: Words[];
  /** Its parts, in the order of the book. */
  parts: { name: Words; what: Words }[];
  /** The subjects of the book, for the data search engines read. */
  subjects: string[];
}

/** The place of the description in the page of a book. */
export const ABOUT_ID = 'about';

/** The library, for search engines. */
export const LIBRARY_SEO: Pick<BookAbout, 'title' | 'description'> = {
  title: { en: 'French books to read online: interactive, with exercises', fr: 'Livres interactifs pour apprendre le français en ligne' },
  description: {
    en: 'Interactive books to learn French online: a first year in Montréal for adult beginners, the tenses as a story, the TCF Canada writing test and a book for children.',
    fr: 'Des livres interactifs pour apprendre le français en ligne : une année à Montréal pour les débutants, les temps, l’écrit du TCF Canada et un livre pour enfants.',
  },
};

export const ABOUT: Record<string, BookAbout> = {
  'tcf-canada-ecrit': {
    title: {
      en: 'TCF Canada writing book: method, topics and model answers',
      fr: 'TCF Canada, expression écrite : le livre interactif',
    },
    description: {
      en: 'An interactive book for the TCF Canada writing test: the method for the three tasks, 32 topics, 33 model answers and 97 exercises, online.',
      fr: 'Un livre interactif pour l’expression écrite du TCF Canada : la méthode des trois tâches, 32 sujets, 33 modèles et 97 exercices. Explications en anglais.',
    },
    level: ['A2 to C1', 'A2 à C1', 'A2 से C1', 'A2 ਤੋਂ C1'],
    text: [
      [
        'The writing test of the TCF Canada lasts sixty minutes and asks for three texts: a message, a story and a point of view. This book takes the three tasks one after the other. Each one starts with a method you can use again on the day of the test: how the text is built, how many words to write, how to share your time.',
        'L’expression écrite du TCF Canada dure soixante minutes et demande trois textes : un message, un récit et un point de vue. Ce livre prend les trois tâches l’une après l’autre. Chacune commence par une méthode que vous pourrez réutiliser le jour de l’examen : le plan du texte, le nombre de mots, la répartition du temps.',
        'TCF Canada की लिखित परीक्षा साठ मिनट की होती है और उसमें तीन लेख लिखने होते हैं: एक संदेश, एक कहानी और एक राय। यह किताब तीनों टास्क एक-एक करके लेती है। हर टास्क एक ऐसे तरीके से शुरू होता है जो परीक्षा के दिन काम आएगा: लेख का ढाँचा, शब्दों की संख्या और समय का बँटवारा।',
        'TCF Canada ਦੀ ਲਿਖਤੀ ਪ੍ਰੀਖਿਆ ਸੱਠ ਮਿੰਟ ਦੀ ਹੁੰਦੀ ਹੈ ਅਤੇ ਉਸ ਵਿੱਚ ਤਿੰਨ ਲੇਖ ਲਿਖਣੇ ਹੁੰਦੇ ਹਨ: ਇੱਕ ਸੁਨੇਹਾ, ਇੱਕ ਕਹਾਣੀ ਅਤੇ ਇੱਕ ਰਾਏ। ਇਹ ਕਿਤਾਬ ਤਿੰਨੇ ਟਾਸਕ ਇੱਕ-ਇੱਕ ਕਰਕੇ ਲੈਂਦੀ ਹੈ। ਹਰ ਟਾਸਕ ਇੱਕ ਅਜਿਹੇ ਤਰੀਕੇ ਨਾਲ ਸ਼ੁਰੂ ਹੁੰਦਾ ਹੈ ਜੋ ਪ੍ਰੀਖਿਆ ਵਾਲੇ ਦਿਨ ਕੰਮ ਆਵੇਗਾ: ਲੇਖ ਦਾ ਢਾਂਚਾ, ਸ਼ਬਦਾਂ ਦੀ ਗਿਣਤੀ ਅਤੇ ਸਮੇਂ ਦੀ ਵੰਡ।',
      ],
      [
        'Then come the topics. For each one you learn the useful phrases, write your own text on the page, with the word count and the clock beside it, and unfold a model answer to compare. The exercises are on the page too, and are corrected at once.',
        'Viennent ensuite les sujets. Pour chacun, vous apprenez les expressions utiles, vous écrivez votre texte sur la page, avec le nombre de mots et l’horloge à côté, puis vous dépliez un modèle pour comparer. Les exercices sont sur la page eux aussi, corrigés tout de suite.',
        'इसके बाद विषय आते हैं। हर विषय के लिए आप काम के वाक्यांश सीखते हैं, पन्ने पर अपना लेख लिखते हैं (शब्दों की गिनती और घड़ी साथ में रहती है), फिर नमूना उत्तर खोलकर तुलना करते हैं। अभ्यास भी पन्ने पर ही हैं और तुरंत जाँचे जाते हैं।',
        'ਇਸ ਤੋਂ ਬਾਅਦ ਵਿਸ਼ੇ ਆਉਂਦੇ ਹਨ। ਹਰ ਵਿਸ਼ੇ ਲਈ ਤੁਸੀਂ ਕੰਮ ਦੇ ਵਾਕਾਂਸ਼ ਸਿੱਖਦੇ ਹੋ, ਪੰਨੇ ਉੱਤੇ ਆਪਣਾ ਲੇਖ ਲਿਖਦੇ ਹੋ (ਸ਼ਬਦਾਂ ਦੀ ਗਿਣਤੀ ਅਤੇ ਘੜੀ ਨਾਲ ਰਹਿੰਦੀ ਹੈ), ਫਿਰ ਨਮੂਨਾ ਜਵਾਬ ਖੋਲ੍ਹ ਕੇ ਤੁਲਨਾ ਕਰਦੇ ਹੋ। ਅਭਿਆਸ ਵੀ ਪੰਨੇ ਉੱਤੇ ਹੀ ਹਨ ਅਤੇ ਤੁਰੰਤ ਜਾਂਚੇ ਜਾਂਦੇ ਹਨ।',
      ],
    ],
    parts: [
      {
        name: ['The test at a glance', 'L’épreuve en un coup d’œil', 'परीक्षा एक नज़र में', 'ਪ੍ਰੀਖਿਆ ਇੱਕ ਨਜ਼ਰ ਵਿੱਚ'],
        what: ['The three tasks, the number of words of each one, and how to share the sixty minutes.', 'Les trois tâches, le nombre de mots de chacune et la répartition des soixante minutes.', 'तीनों टास्क, हर एक के शब्दों की संख्या और साठ मिनट का बँटवारा।', 'ਤਿੰਨੇ ਟਾਸਕ, ਹਰ ਇੱਕ ਦੇ ਸ਼ਬਦਾਂ ਦੀ ਗਿਣਤੀ ਅਤੇ ਸੱਠ ਮਿੰਟਾਂ ਦੀ ਵੰਡ।'],
      },
      {
        name: ['Task 1: a message', 'Tâche 1 : un message', 'टास्क 1: एक संदेश', 'ਟਾਸਕ 1: ਇੱਕ ਸੁਨੇਹਾ'],
        what: ['The method, then twelve topics: to invite, to refuse, to thank, to apologize, to ask for information, to answer an advert.', 'La méthode, puis douze sujets : inviter, refuser, remercier, s’excuser, demander des informations, répondre à une annonce.', 'तरीका, फिर बारह विषय: बुलाना, मना करना, धन्यवाद देना, माफ़ी माँगना, जानकारी माँगना, किसी विज्ञापन का जवाब देना।', 'ਤਰੀਕਾ, ਫਿਰ ਬਾਰਾਂ ਵਿਸ਼ੇ: ਸੱਦਾ ਦੇਣਾ, ਮਨ੍ਹਾ ਕਰਨਾ, ਧੰਨਵਾਦ ਕਰਨਾ, ਮਾਫ਼ੀ ਮੰਗਣਾ, ਜਾਣਕਾਰੀ ਮੰਗਣਾ, ਕਿਸੇ ਇਸ਼ਤਿਹਾਰ ਦਾ ਜਵਾਬ ਦੇਣਾ।'],
      },
      {
        name: ['Task 2: a story', 'Tâche 2 : un récit', 'टास्क 2: एक कहानी', 'ਟਾਸਕ 2: ਇੱਕ ਕਹਾਣੀ'],
        what: ['The method and the past tenses, then ten topics: to tell what happened and say what you thought of it.', 'La méthode et les temps du passé, puis dix sujets : raconter ce qui s’est passé et dire ce que vous en avez pensé.', 'तरीका और भूतकाल, फिर दस विषय: क्या हुआ यह बताना और उस पर अपनी राय देना।', 'ਤਰੀਕਾ ਅਤੇ ਭੂਤਕਾਲ, ਫਿਰ ਦਸ ਵਿਸ਼ੇ: ਕੀ ਹੋਇਆ ਇਹ ਦੱਸਣਾ ਅਤੇ ਉਸ ਬਾਰੇ ਆਪਣੀ ਰਾਏ ਦੇਣਾ।'],
      },
      {
        name: ['Task 3: a debate', 'Tâche 3 : un débat', 'टास्क 3: एक बहस', 'ਟਾਸਕ 3: ਇੱਕ ਬਹਿਸ'],
        what: ['The method, then ten topics: to sum up two points of view, take a position and defend it.', 'La méthode, puis dix sujets : résumer deux points de vue, prendre position et la défendre.', 'तरीका, फिर दस विषय: दो विचारों का सार लिखना, अपना पक्ष चुनना और उसे साबित करना।', 'ਤਰੀਕਾ, ਫਿਰ ਦਸ ਵਿਸ਼ੇ: ਦੋ ਵਿਚਾਰਾਂ ਦਾ ਸਾਰ ਲਿਖਣਾ, ਆਪਣਾ ਪੱਖ ਚੁਣਨਾ ਅਤੇ ਉਸ ਨੂੰ ਸਾਬਤ ਕਰਨਾ।'],
      },
      {
        name: ['The words to know and the day of the test', 'Les mots à connaître et le jour de l’examen', 'ज़रूरी शब्द और परीक्षा का दिन', 'ਜ਼ਰੂਰੀ ਸ਼ਬਦ ਅਤੇ ਪ੍ਰੀਖਿਆ ਦਾ ਦਿਨ'],
        what: ['The expressions that serve in every text, and the list to read again before you hand in your work.', 'Les expressions utiles dans tous les textes, et la liste à relire avant de rendre votre copie.', 'हर लेख में काम आने वाले शब्द, और लेख जमा करने से पहले दोबारा पढ़ने की सूची।', 'ਹਰ ਲੇਖ ਵਿੱਚ ਕੰਮ ਆਉਣ ਵਾਲੇ ਸ਼ਬਦ, ਅਤੇ ਲੇਖ ਜਮ੍ਹਾਂ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਦੁਬਾਰਾ ਪੜ੍ਹਨ ਦੀ ਸੂਚੀ।'],
      },
    ],
    subjects: ['TCF Canada', 'Expression écrite', 'French writing'],
  },
  'bonjour-montreal': {
    title: {
      en: 'French for beginners: an interactive book for adults, with audio',
      fr: 'Français pour débutants : un livre interactif avec audio',
    },
    description: {
      en: 'Learn French from zero with an interactive book for adults: twelve months in Montréal, scenes to hear and to play, clear grammar in English and 60 exercises.',
      fr: 'Apprenez le français à partir de zéro : douze mois à Montréal, des scènes à écouter et à jouer, une grammaire simple et 60 exercices. Explications en anglais.',
    },
    level: ['Beginners: from zero to A1', 'Débutants : de zéro au niveau A1', 'शुरुआती: शून्य से A1 तक', 'ਸ਼ੁਰੂਆਤੀ: ਸਿਫ਼ਰ ਤੋਂ A1 ਤੱਕ'],
    text: [
      [
        'Nadia is twenty-eight and moves to Montréal in the middle of January. In her kitchen there is a page left by Rose, who lived there before her: a whole letter in French, and she cannot read a word of it. Her neighbour offers to translate it. She says no: she will read it herself. The book follows her for a year, one chapter a month, and the reader learns what she learns, when she needs it.',
        'Nadia a vingt-huit ans et s’installe à Montréal en plein mois de janvier. Dans sa cuisine, elle trouve une page laissée par Rose, l’ancienne locataire : toute une lettre en français, dont elle ne comprend pas un mot. Son voisin propose de la traduire. Elle refuse : elle la lira elle-même. Le livre la suit pendant un an, un chapitre par mois, et le lecteur apprend en même temps qu’elle ce dont elle a besoin.',
        'नादिया अट्ठाईस साल की है और ठीक जनवरी के बीच मॉन्ट्रियल में रहने आती है। रसोई में उसे एक पन्ना मिलता है जो रोज़ छोड़ गई है, जो पहले वहाँ रहती थी: फ़्रेंच में एक पूरी चिट्ठी, जिसका एक शब्द भी वह नहीं समझती। पड़ोसी अनुवाद करने को कहता है। वह मना कर देती है: वह इसे खुद पढ़ेगी। किताब एक साल तक उसके साथ चलती है, हर महीने एक अध्याय, और पाठक वही सीखता है जिसकी उसे उस समय ज़रूरत होती है।',
        'ਨਾਦੀਆ ਅਠਾਈ ਸਾਲ ਦੀ ਹੈ ਅਤੇ ਐਨ ਜਨਵਰੀ ਦੇ ਵਿਚਕਾਰ ਮੌਂਟਰੀਅਲ ਰਹਿਣ ਆਉਂਦੀ ਹੈ। ਰਸੋਈ ਵਿੱਚ ਉਸ ਨੂੰ ਇੱਕ ਪੰਨਾ ਮਿਲਦਾ ਹੈ ਜੋ ਰੋਜ਼ ਛੱਡ ਗਈ ਹੈ, ਜੋ ਪਹਿਲਾਂ ਉੱਥੇ ਰਹਿੰਦੀ ਸੀ: ਫ਼ਰਾਂਸੀਸੀ ਵਿੱਚ ਇੱਕ ਪੂਰੀ ਚਿੱਠੀ, ਜਿਸ ਦਾ ਇੱਕ ਸ਼ਬਦ ਵੀ ਉਹ ਨਹੀਂ ਸਮਝਦੀ। ਗੁਆਂਢੀ ਅਨੁਵਾਦ ਕਰਨ ਲਈ ਕਹਿੰਦਾ ਹੈ। ਉਹ ਨਾਂਹ ਕਰ ਦਿੰਦੀ ਹੈ: ਉਹ ਇਸ ਨੂੰ ਖ਼ੁਦ ਪੜ੍ਹੇਗੀ। ਕਿਤਾਬ ਇੱਕ ਸਾਲ ਤੱਕ ਉਸ ਦੇ ਨਾਲ ਚੱਲਦੀ ਹੈ, ਹਰ ਮਹੀਨੇ ਇੱਕ ਅਧਿਆਇ, ਅਤੇ ਪਾਠਕ ਉਹੀ ਸਿੱਖਦਾ ਹੈ ਜਿਸ ਦੀ ਉਸ ਨੂੰ ਉਸ ਵੇਲੇ ਲੋੜ ਹੁੰਦੀ ਹੈ।',
      ],
      [
        'Each month has a scene to listen to, then to play yourself in the part of Nadia, nine words with their pictures, two short grammar points explained in plain English, something to read, and five exercises. The last one is a mission: fill in a form, pay the exact price, follow directions on a plan, set a clock, furnish a flat. The voices are real French recordings.',
        'Chaque mois propose une scène à écouter, puis à jouer soi-même dans le rôle de Nadia, neuf mots en images, deux petits points de grammaire expliqués simplement en anglais, un texte à lire et cinq exercices. Le dernier est une mission : remplir un formulaire, payer le prix exact, suivre un chemin sur un plan, régler une horloge, meubler un appartement. Les voix sont de vrais enregistrements en français.',
        'हर महीने में सुनने के लिए एक दृश्य है, जिसे फिर आप नादिया की जगह खुद बोलते हैं, चित्रों के साथ नौ शब्द, आसान अंग्रेज़ी में समझाई गई व्याकरण की दो छोटी बातें, पढ़ने के लिए एक पाठ और पाँच अभ्यास। आख़िरी अभ्यास एक काम है: फ़ॉर्म भरना, ठीक-ठीक पैसे देना, नक्शे पर रास्ता ढूँढना, घड़ी मिलाना, फ़्लैट सजाना। आवाज़ें फ़्रेंच की असली रिकॉर्डिंग हैं।',
        'ਹਰ ਮਹੀਨੇ ਵਿੱਚ ਸੁਣਨ ਲਈ ਇੱਕ ਦ੍ਰਿਸ਼ ਹੈ, ਜਿਸ ਨੂੰ ਫਿਰ ਤੁਸੀਂ ਨਾਦੀਆ ਦੀ ਥਾਂ ਖ਼ੁਦ ਬੋਲਦੇ ਹੋ, ਤਸਵੀਰਾਂ ਨਾਲ ਨੌਂ ਸ਼ਬਦ, ਸੌਖੀ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਸਮਝਾਈਆਂ ਵਿਆਕਰਨ ਦੀਆਂ ਦੋ ਛੋਟੀਆਂ ਗੱਲਾਂ, ਪੜ੍ਹਨ ਲਈ ਇੱਕ ਪਾਠ ਅਤੇ ਪੰਜ ਅਭਿਆਸ। ਆਖ਼ਰੀ ਅਭਿਆਸ ਇੱਕ ਕੰਮ ਹੈ: ਫ਼ਾਰਮ ਭਰਨਾ, ਪੂਰੇ-ਪੂਰੇ ਪੈਸੇ ਦੇਣਾ, ਨਕਸ਼ੇ ਉੱਤੇ ਰਾਹ ਲੱਭਣਾ, ਘੜੀ ਮਿਲਾਉਣਾ, ਫ਼ਲੈਟ ਸਜਾਉਣਾ। ਆਵਾਜ਼ਾਂ ਫ਼ਰਾਂਸੀਸੀ ਦੀਆਂ ਅਸਲੀ ਰਿਕਾਰਡਿੰਗਾਂ ਹਨ।',
      ],
    ],
    parts: [
      {
        name: ['Winter: January to March', 'L’hiver : de janvier à mars', 'सर्दी: जनवरी से मार्च', 'ਸਿਆਲ: ਜਨਵਰੀ ਤੋਂ ਮਾਰਚ'],
        what: ['Say hello and who you are, talk about the weather, buy warm clothes, count, order and pay in a café.', 'Saluer et se présenter, parler du temps, acheter des vêtements chauds, compter, commander et payer au café.', 'नमस्ते कहना और अपना परिचय देना, मौसम की बात करना, गरम कपड़े ख़रीदना, गिनना, कैफ़े में मँगाना और पैसे देना।', 'ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ ਕਹਿਣਾ ਅਤੇ ਆਪਣੀ ਜਾਣ-ਪਛਾਣ ਦੇਣਾ, ਮੌਸਮ ਦੀ ਗੱਲ ਕਰਨਾ, ਗਰਮ ਕੱਪੜੇ ਖ਼ਰੀਦਣਾ, ਗਿਣਨਾ, ਕੈਫ਼ੇ ਵਿੱਚ ਮੰਗਾਉਣਾ ਅਤੇ ਪੈਸੇ ਦੇਣਾ।'],
      },
      {
        name: ['Spring: April to June', 'Le printemps : d’avril à juin', 'बसंत: अप्रैल से जून', 'ਬਸੰਤ: ਅਪ੍ਰੈਲ ਤੋਂ ਜੂਨ'],
        what: ['Ask for directions, tell the time, describe your day, and talk about your family.', 'Demander son chemin, dire l’heure, raconter sa journée et parler de sa famille.', 'रास्ता पूछना, समय बताना, अपने दिन के बारे में बताना और परिवार की बात करना।', 'ਰਾਹ ਪੁੱਛਣਾ, ਸਮਾਂ ਦੱਸਣਾ, ਆਪਣੇ ਦਿਨ ਬਾਰੇ ਦੱਸਣਾ ਅਤੇ ਪਰਿਵਾਰ ਦੀ ਗੱਲ ਕਰਨਾ।'],
      },
      {
        name: ['Summer: July to September', 'L’été : de juillet à septembre', 'गर्मी: जुलाई से सितंबर', 'ਗਰਮੀ: ਜੁਲਾਈ ਤੋਂ ਸਤੰਬਰ'],
        what: ['Move house and say where things are, shop at the market, and get through a first day at work.', 'Déménager et dire où sont les choses, faire son marché et réussir son premier jour de travail.', 'घर बदलना और बताना कि चीज़ें कहाँ हैं, बाज़ार से ख़रीदारी करना और काम का पहला दिन निभाना।', 'ਘਰ ਬਦਲਣਾ ਅਤੇ ਦੱਸਣਾ ਕਿ ਚੀਜ਼ਾਂ ਕਿੱਥੇ ਹਨ, ਬਾਜ਼ਾਰ ਤੋਂ ਖ਼ਰੀਦਦਾਰੀ ਕਰਨਾ ਅਤੇ ਕੰਮ ਦਾ ਪਹਿਲਾ ਦਿਨ ਨਿਭਾਉਣਾ।'],
      },
      {
        name: ['Autumn, and December', 'L’automne, puis décembre', 'पतझड़, फिर दिसंबर', 'ਪੱਤਝੜ, ਫਿਰ ਦਸੰਬਰ'],
        what: ['Go to the doctor’s, tell what you did yesterday, make plans, and sit down to dinner with everyone.', 'Aller chez le médecin, raconter ce qu’on a fait hier, faire des projets et passer à table avec tout le monde.', 'डॉक्टर के पास जाना, कल क्या किया यह बताना, योजनाएँ बनाना और सबके साथ खाने की मेज़ पर बैठना।', 'ਡਾਕਟਰ ਕੋਲ ਜਾਣਾ, ਕੱਲ੍ਹ ਕੀ ਕੀਤਾ ਇਹ ਦੱਸਣਾ, ਯੋਜਨਾਵਾਂ ਬਣਾਉਣਾ ਅਤੇ ਸਾਰਿਆਂ ਨਾਲ ਖਾਣੇ ਦੀ ਮੇਜ਼ ਉੱਤੇ ਬੈਠਣਾ।'],
      },
    ],
    subjects: ['French for beginners', 'French A1', 'Français pour débutants'],
  },
  'un-temps-pour-tout': {
    title: {
      en: 'French tenses book: twelve tenses in one story, with exercises',
      fr: 'Les temps du français : un livre interactif avec exercices',
    },
    description: {
      en: 'Learn the French tenses with an interactive book: one story, twelve tenses from the présent to the subjonctif, clear explanations in English and 46 exercises.',
      fr: 'Apprenez les temps du français avec un livre interactif : une histoire, douze temps du présent au subjonctif et 46 exercices. Explications en anglais.',
    },
    level: ['A1 to C1', 'A1 à C1', 'A1 से C1', 'A1 ਤੋਂ C1'],
    text: [
      [
        'On the rue des Granges, a clock has stopped. To start it again, Léna goes through its twelve hours, and each hour is a French tense. The story shows why French changes tense, before any table of endings: a few lines to read, a sentence that changes with the hour, then the rule in plain words.',
        'Rue des Granges, une horloge s’est arrêtée. Pour la remettre en marche, Léna traverse ses douze heures, et chaque heure est un temps du français. L’histoire montre pourquoi le français change de temps, avant tout tableau de terminaisons : quelques lignes à lire, une phrase qui change avec l’heure, puis la règle en mots simples.',
        'रू दे ग्रांज नाम की गली में एक घड़ी रुक गई है। उसे फिर से चलाने के लिए लेना उसके बारह घंटों से गुज़रती है, और हर घंटा फ़्रेंच का एक काल है। कहानी पहले दिखाती है कि फ़्रेंच में काल क्यों बदलता है, तालिकाएँ बाद में आती हैं: पढ़ने को कुछ पंक्तियाँ, घंटे के साथ बदलता एक वाक्य, फिर आसान शब्दों में नियम।',
        'ਰੂ ਦੇ ਗ੍ਰਾਂਜ ਨਾਂ ਦੀ ਗਲੀ ਵਿੱਚ ਇੱਕ ਘੜੀ ਰੁਕ ਗਈ ਹੈ। ਉਸ ਨੂੰ ਮੁੜ ਚਲਾਉਣ ਲਈ ਲੇਨਾ ਉਸ ਦੇ ਬਾਰਾਂ ਘੰਟਿਆਂ ਵਿੱਚੋਂ ਲੰਘਦੀ ਹੈ, ਅਤੇ ਹਰ ਘੰਟਾ ਫ਼ਰਾਂਸੀਸੀ ਦਾ ਇੱਕ ਕਾਲ ਹੈ। ਕਹਾਣੀ ਪਹਿਲਾਂ ਦਿਖਾਉਂਦੀ ਹੈ ਕਿ ਫ਼ਰਾਂਸੀਸੀ ਵਿੱਚ ਕਾਲ ਕਿਉਂ ਬਦਲਦਾ ਹੈ, ਸਾਰਣੀਆਂ ਬਾਅਦ ਵਿੱਚ ਆਉਂਦੀਆਂ ਹਨ: ਪੜ੍ਹਨ ਲਈ ਕੁਝ ਸਤਰਾਂ, ਘੰਟੇ ਨਾਲ ਬਦਲਦਾ ਇੱਕ ਵਾਕ, ਫਿਰ ਸੌਖੇ ਸ਼ਬਦਾਂ ਵਿੱਚ ਨਿਯਮ।',
      ],
      [
        'You turn the conjugation wheels, compare the tenses that are easy to mix up, such as the passé composé and the imparfait, and do the exercises on the page. When all the exercises of an hour are done, it lights up on the cover.',
        'Vous tournez les roues de conjugaison, vous comparez les temps que l’on confond souvent, comme le passé composé et l’imparfait, et vous faites les exercices sur la page. Quand tous les exercices d’une heure sont terminés, elle s’allume sur la couverture.',
        'आप क्रिया-रूपों के चक्के घुमाते हैं, उन कालों की तुलना करते हैं जो अक्सर उलझाते हैं, जैसे passé composé और imparfait, और पन्ने पर ही अभ्यास करते हैं। किसी घंटे के सारे अभ्यास पूरे होने पर वह कवर पर जल उठता है।',
        'ਤੁਸੀਂ ਕਿਰਿਆ-ਰੂਪਾਂ ਦੇ ਚੱਕੇ ਘੁਮਾਉਂਦੇ ਹੋ, ਉਹਨਾਂ ਕਾਲਾਂ ਦੀ ਤੁਲਨਾ ਕਰਦੇ ਹੋ ਜੋ ਅਕਸਰ ਉਲਝਾਉਂਦੇ ਹਨ, ਜਿਵੇਂ passé composé ਅਤੇ imparfait, ਅਤੇ ਪੰਨੇ ਉੱਤੇ ਹੀ ਅਭਿਆਸ ਕਰਦੇ ਹੋ। ਕਿਸੇ ਘੰਟੇ ਦੇ ਸਾਰੇ ਅਭਿਆਸ ਪੂਰੇ ਹੋਣ ’ਤੇ ਉਹ ਕਵਰ ਉੱਤੇ ਜਗ ਪੈਂਦਾ ਹੈ।',
      ],
    ],
    parts: [
      {
        name: ['Now', 'Maintenant', 'अभी', 'ਹੁਣ'],
        what: ['Le présent: what is happening, what is always true, and what started before and still goes on.', 'Le présent : ce qui se passe, ce qui est toujours vrai, et ce qui a commencé avant et continue.', 'Le présent: जो हो रहा है, जो हमेशा सच है, और जो पहले शुरू हुआ और अब भी चल रहा है।', 'Le présent: ਜੋ ਹੋ ਰਿਹਾ ਹੈ, ਜੋ ਹਮੇਸ਼ਾ ਸੱਚ ਹੈ, ਅਤੇ ਜੋ ਪਹਿਲਾਂ ਸ਼ੁਰੂ ਹੋਇਆ ਤੇ ਹੁਣ ਵੀ ਚੱਲ ਰਿਹਾ ਹੈ।'],
      },
      {
        name: ['Before', 'Avant', 'पहले', 'ਪਹਿਲਾਂ'],
        what: ['Le passé récent, le passé composé, l’imparfait, le plus-que-parfait, le passé simple and le passé antérieur.', 'Le passé récent, le passé composé, l’imparfait, le plus-que-parfait, le passé simple et le passé antérieur.', 'Le passé récent, le passé composé, l’imparfait, le plus-que-parfait, le passé simple और le passé antérieur।', 'Le passé récent, le passé composé, l’imparfait, le plus-que-parfait, le passé simple ਅਤੇ le passé antérieur।'],
      },
      {
        name: ['After', 'Après', 'बाद में', 'ਬਾਅਦ ਵਿੱਚ'],
        what: ['Le futur proche, le futur simple and le futur antérieur.', 'Le futur proche, le futur simple et le futur antérieur.', 'Le futur proche, le futur simple और le futur antérieur।', 'Le futur proche, le futur simple ਅਤੇ le futur antérieur।'],
      },
      {
        name: ['What if…', 'Et si…', 'अगर ऐसा हो…', 'ਜੇ ਇਸ ਤਰ੍ਹਾਂ ਹੋਵੇ…'],
        what: ['Le conditionnel and le subjonctif: what one imagines, wishes, fears or asks for.', 'Le conditionnel et le subjonctif : ce que l’on imagine, souhaite, craint ou demande.', 'Le conditionnel और le subjonctif: जिसकी कल्पना, इच्छा, डर या माँग हो।', 'Le conditionnel ਅਤੇ le subjonctif: ਜਿਸ ਦੀ ਕਲਪਨਾ, ਇੱਛਾ, ਡਰ ਜਾਂ ਮੰਗ ਹੋਵੇ।'],
      },
      {
        name: ['Noon', 'Midi', 'दोपहर', 'ਦੁਪਹਿਰ'],
        what: ['The end of the story, where all the tenses meet, and the table of every verb of the book.', 'La fin de l’histoire, où tous les temps se retrouvent, et le tableau de tous les verbes du livre.', 'कहानी का अंत, जहाँ सारे काल मिलते हैं, और किताब की सभी क्रियाओं की तालिका।', 'ਕਹਾਣੀ ਦਾ ਅੰਤ, ਜਿੱਥੇ ਸਾਰੇ ਕਾਲ ਮਿਲਦੇ ਹਨ, ਅਤੇ ਕਿਤਾਬ ਦੀਆਂ ਸਾਰੀਆਂ ਕਿਰਿਆਵਾਂ ਦੀ ਸਾਰਣੀ।'],
      },
    ],
    subjects: ['French tenses', 'French conjugation', 'Les temps du français'],
  },
  'ou-est-le-chat': {
    title: {
      en: 'French for kids: an interactive first book with games and audio',
      fr: 'Le français pour les enfants : un premier livre avec des jeux',
    },
    description: {
      en: 'A first French book for children who start from zero: twelve picture chapters, more than a hundred words to hear, little scenes and 36 games to play online.',
      fr: 'Un premier livre de français pour les enfants débutants : douze chapitres illustrés, plus de cent mots à écouter, de petites scènes et 36 jeux en ligne.',
    },
    level: ['Beginners, from about 5 to 10 years old', 'Débutants, de 5 à 10 ans environ', 'शुरुआती, लगभग 5 से 10 साल', 'ਸ਼ੁਰੂਆਤੀ, ਲਗਭਗ 5 ਤੋਂ 10 ਸਾਲ'],
    text: [
      [
        'Amina is seven and has a cat, Filou, who loves hide and seek. In each chapter he is hiding somewhere new: behind a bush, on the roof, in a school bag. The child finds him in the picture, then learns the words of the place by touching them. Every word is said by a French voice, so a child who does not read yet can play too.',
        'Amina a sept ans et un chat, Filou, qui adore jouer à cache-cache. À chaque chapitre, il a trouvé une nouvelle cachette : derrière un buisson, sur le toit, dans un cartable. L’enfant le cherche dans l’image, puis apprend les mots en les touchant. Chaque mot est dit par une voix française : un enfant qui ne sait pas encore lire peut donc jouer lui aussi.',
        'अमीना सात साल की है और उसका एक बिल्ला है, फ़िलू, जिसे लुका-छिपी बहुत पसंद है। हर अध्याय में वह एक नई जगह छिपता है: झाड़ी के पीछे, छत पर, स्कूल के बस्ते में। बच्चा उसे चित्र में ढूँढता है, फिर चीज़ों को छूकर उनके शब्द सीखता है। हर शब्द एक फ़्रेंच आवाज़ बोलती है, इसलिए जो बच्चा अभी पढ़ना नहीं जानता, वह भी खेल सकता है।',
        'ਅਮੀਨਾ ਸੱਤ ਸਾਲ ਦੀ ਹੈ ਅਤੇ ਉਸ ਦਾ ਇੱਕ ਬਿੱਲਾ ਹੈ, ਫ਼ਿਲੂ, ਜਿਸ ਨੂੰ ਲੁਕਣਮੀਟੀ ਬਹੁਤ ਪਸੰਦ ਹੈ। ਹਰ ਅਧਿਆਇ ਵਿੱਚ ਉਹ ਇੱਕ ਨਵੀਂ ਥਾਂ ਲੁਕਦਾ ਹੈ: ਝਾੜੀ ਦੇ ਪਿੱਛੇ, ਛੱਤ ਉੱਤੇ, ਸਕੂਲ ਦੇ ਬਸਤੇ ਵਿੱਚ। ਬੱਚਾ ਉਸ ਨੂੰ ਤਸਵੀਰ ਵਿੱਚ ਲੱਭਦਾ ਹੈ, ਫਿਰ ਚੀਜ਼ਾਂ ਨੂੰ ਛੂਹ ਕੇ ਉਹਨਾਂ ਦੇ ਸ਼ਬਦ ਸਿੱਖਦਾ ਹੈ। ਹਰ ਸ਼ਬਦ ਇੱਕ ਫ਼ਰਾਂਸੀਸੀ ਆਵਾਜ਼ ਬੋਲਦੀ ਹੈ, ਇਸ ਲਈ ਜੋ ਬੱਚਾ ਅਜੇ ਪੜ੍ਹਨਾ ਨਹੀਂ ਜਾਣਦਾ, ਉਹ ਵੀ ਖੇਡ ਸਕਦਾ ਹੈ।',
      ],
      [
        'Each chapter goes on with a little scene to listen to and act out, one secret about French, and three games: train wagons to fill, a hot-air balloon to paint, a snowman to dress, letters to put back in order. A mistake costs nothing, one simply tries again. When the three games are finished, the chapter gives its picture, and the last page is a diploma with the child’s name.',
        'Chaque chapitre continue avec une petite scène à écouter et à jouer, un secret sur le français et trois jeux : des wagons à remplir, une montgolfière à peindre, un bonhomme de neige à habiller, des lettres à remettre en ordre. On peut se tromper, il suffit de recommencer. Quand les trois jeux sont finis, le chapitre offre son image, et la dernière page est un diplôme au nom de l’enfant.',
        'इसके बाद हर अध्याय में एक छोटा दृश्य है जिसे सुनना और निभाना है, फ़्रेंच का एक राज़ है और तीन खेल हैं: रेल के डिब्बे भरना, गुब्बारे में रंग भरना, बर्फ़ के आदमी को सजाना, अक्षरों को सही क्रम में रखना। गलती से कुछ नहीं बिगड़ता, बस फिर से कोशिश करनी है। तीनों खेल पूरे होने पर अध्याय अपना चित्र देता है, और आख़िरी पन्ना बच्चे के नाम का प्रमाणपत्र है।',
        'ਇਸ ਤੋਂ ਬਾਅਦ ਹਰ ਅਧਿਆਇ ਵਿੱਚ ਇੱਕ ਛੋਟਾ ਦ੍ਰਿਸ਼ ਹੈ ਜਿਸ ਨੂੰ ਸੁਣਨਾ ਅਤੇ ਨਿਭਾਉਣਾ ਹੈ, ਫ਼ਰਾਂਸੀਸੀ ਦਾ ਇੱਕ ਰਾਜ਼ ਹੈ ਅਤੇ ਤਿੰਨ ਖੇਡਾਂ ਹਨ: ਰੇਲ ਦੇ ਡੱਬੇ ਭਰਨਾ, ਗੁਬਾਰੇ ਵਿੱਚ ਰੰਗ ਭਰਨਾ, ਬਰਫ਼ ਦੇ ਬੰਦੇ ਨੂੰ ਸਜਾਉਣਾ, ਅੱਖਰਾਂ ਨੂੰ ਸਹੀ ਤਰਤੀਬ ਵਿੱਚ ਰੱਖਣਾ। ਗਲਤੀ ਨਾਲ ਕੁਝ ਨਹੀਂ ਵਿਗੜਦਾ, ਬੱਸ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰਨੀ ਹੈ। ਤਿੰਨੇ ਖੇਡਾਂ ਪੂਰੀਆਂ ਹੋਣ ਉੱਤੇ ਅਧਿਆਇ ਆਪਣੀ ਤਸਵੀਰ ਦਿੰਦਾ ਹੈ, ਅਤੇ ਆਖ਼ਰੀ ਪੰਨਾ ਬੱਚੇ ਦੇ ਨਾਂ ਦਾ ਸਰਟੀਫ਼ਿਕੇਟ ਹੈ।',
      ],
    ],
    parts: [
      {
        name: ['Hello, numbers and colours', 'Bonjour, les nombres et les couleurs', 'नमस्ते, गिनती और रंग', 'ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ, ਗਿਣਤੀ ਅਤੇ ਰੰਗ'],
        what: ['Say hello, give your name and your age, count to ten, name nine colours.', 'Dire bonjour, donner son nom et son âge, compter jusqu’à dix, nommer neuf couleurs.', 'नमस्ते कहना, अपना नाम और उम्र बताना, दस तक गिनना, नौ रंगों के नाम।', 'ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ ਕਹਿਣਾ, ਆਪਣਾ ਨਾਂ ਅਤੇ ਉਮਰ ਦੱਸਣਾ, ਦਸ ਤੱਕ ਗਿਣਨਾ, ਨੌਂ ਰੰਗਾਂ ਦੇ ਨਾਂ।'],
      },
      {
        name: ['The family, the house and the animals', 'La famille, la maison et les animaux', 'परिवार, घर और जानवर', 'ਪਰਿਵਾਰ, ਘਰ ਅਤੇ ਜਾਨਵਰ'],
        what: ['Introduce the family, say where the cat is, meet twelve animals; my, a and the in French.', 'Présenter sa famille, dire où est le chat, rencontrer douze animaux ; mon et ma, un et une.', 'परिवार का परिचय देना, बिल्ला कहाँ है यह बताना, बारह जानवरों से मिलना; mon और ma, un और une।', 'ਪਰਿਵਾਰ ਨਾਲ ਜਾਣ-ਪਛਾਣ ਕਰਵਾਉਣਾ, ਬਿੱਲਾ ਕਿੱਥੇ ਹੈ ਇਹ ਦੱਸਣਾ, ਬਾਰਾਂ ਜਾਨਵਰਾਂ ਨੂੰ ਮਿਲਣਾ; mon ਅਤੇ ma, un ਅਤੇ une।'],
      },
      {
        name: ['The body, clothes and food', 'Le corps, les vêtements et les repas', 'शरीर, कपड़े और खाना', 'ਸਰੀਰ, ਕੱਪੜੇ ਅਤੇ ਖਾਣਾ'],
        what: ['Name the parts of the body, dress for the weather, ask for bread politely at the market.', 'Nommer les parties du corps, s’habiller selon le temps, demander poliment du pain au marché.', 'शरीर के अंगों के नाम, मौसम के हिसाब से कपड़े पहनना, बाज़ार में विनम्रता से ब्रेड माँगना।', 'ਸਰੀਰ ਦੇ ਅੰਗਾਂ ਦੇ ਨਾਂ, ਮੌਸਮ ਅਨੁਸਾਰ ਕੱਪੜੇ ਪਾਉਣਾ, ਬਾਜ਼ਾਰ ਵਿੱਚ ਨਿਮਰਤਾ ਨਾਲ ਬ੍ਰੈੱਡ ਮੰਗਣਾ।'],
      },
      {
        name: ['School, games and the party', 'L’école, les jeux et la fête', 'स्कूल, खेल और जन्मदिन', 'ਸਕੂਲ, ਖੇਡਾਂ ਅਤੇ ਜਨਮਦਿਨ'],
        what: ['Pack the school bag, say the days of the week, say what you like to do, and celebrate a birthday.', 'Préparer son sac d’école, dire les jours de la semaine et ce que l’on aime faire, puis fêter un anniversaire.', 'स्कूल का बस्ता तैयार करना, सप्ताह के दिन और अपनी पसंद के काम बताना, और जन्मदिन मनाना।', 'ਸਕੂਲ ਦਾ ਬਸਤਾ ਤਿਆਰ ਕਰਨਾ, ਹਫ਼ਤੇ ਦੇ ਦਿਨ ਅਤੇ ਆਪਣੀ ਪਸੰਦ ਦੇ ਕੰਮ ਦੱਸਣਾ, ਅਤੇ ਜਨਮਦਿਨ ਮਨਾਉਣਾ।'],
      },
    ],
    subjects: ['French for kids', 'French for beginners', 'Français pour enfants'],
  },
};
