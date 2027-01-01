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
    en: 'Interactive books to learn French online: first words, travel, work, cooking, grammar, false friends, the tenses, speaking, TCF Canada and children.',
    fr: 'Livres interactifs pour apprendre le français en ligne : premiers mots, voyage, travail, cuisine, grammaire, faux amis, temps, oral, TCF Canada, enfants.',
  },
};

export const ABOUT: Record<string, BookAbout> = {
  'tcf-canada-comprehension': {
    title: {
      en: 'TCF Canada listening and reading book, with mock tests',
      fr: 'TCF Canada : compréhension orale et écrite, examens blancs',
    },
    description: {
      en: 'Prepare for the TCF Canada listening and reading tests: 188 questions, every answer explained, eight traps to avoid, two full mock tests, a 30-day plan.',
      fr: 'Préparez la compréhension orale et écrite du TCF Canada : 188 questions expliquées, huit pièges à éviter, deux examens blancs et un programme de 30 jours.',
    },
    level: ['A2 to C1', 'A2 à C1', 'A2 से C1', 'A2 ਤੋਂ C1'],
    text: [
      [
        'The listening test lasts thirty-five minutes and the reading test sixty. Each has thirty-nine questions, which grow harder as they go; there are four answers to choose from, and only one is right. Each recording is heard once. A wrong answer takes no points away. The book begins with these rules, and with the table that turns a score into an NCLC level, as the Government of Canada showed it in October 2026.',
        'La compréhension orale dure trente-cinq minutes, la compréhension écrite soixante. Chacune compte trente-neuf questions, de plus en plus difficiles, avec quatre réponses dont une seule est bonne. Chaque enregistrement ne s’entend qu’une fois. Une mauvaise réponse ne retire aucun point. Le livre commence par ces règles, et par le tableau qui transforme un score en niveau NCLC, tel que le gouvernement du Canada le présentait en octobre 2026.',
        'सुनने की परीक्षा पैंतीस मिनट की होती है और पढ़ने की साठ मिनट की। हर एक में उनतालीस सवाल होते हैं, जो आगे बढ़ते-बढ़ते कठिन होते जाते हैं; चार जवाबों में से चुनना होता है, और सही बस एक होता है। हर रिकॉर्डिंग एक ही बार सुनाई जाती है। ग़लत जवाब पर कोई अंक नहीं कटता। किताब इन्हीं नियमों से शुरू होती है, और उस तालिका से जो अंकों को NCLC स्तर में बदलती है, जैसी कनाडा सरकार ने अक्टूबर 2026 में दिखाई थी।',
        'ਸੁਣਨ ਦੀ ਪ੍ਰੀਖਿਆ ਪੈਂਤੀ ਮਿੰਟਾਂ ਦੀ ਹੁੰਦੀ ਹੈ ਅਤੇ ਪੜ੍ਹਨ ਦੀ ਸੱਠ ਮਿੰਟਾਂ ਦੀ। ਹਰ ਇੱਕ ਵਿੱਚ ਉਨਤਾਲੀ ਸਵਾਲ ਹੁੰਦੇ ਹਨ, ਜੋ ਅੱਗੇ ਵਧਦੇ-ਵਧਦੇ ਔਖੇ ਹੁੰਦੇ ਜਾਂਦੇ ਹਨ; ਚਾਰ ਜਵਾਬਾਂ ਵਿੱਚੋਂ ਚੁਣਨਾ ਹੁੰਦਾ ਹੈ, ਅਤੇ ਸਹੀ ਸਿਰਫ਼ ਇੱਕ ਹੁੰਦਾ ਹੈ। ਹਰ ਰਿਕਾਰਡਿੰਗ ਇੱਕੋ ਵਾਰ ਸੁਣਾਈ ਜਾਂਦੀ ਹੈ। ਗ਼ਲਤ ਜਵਾਬ ਉੱਤੇ ਕੋਈ ਅੰਕ ਨਹੀਂ ਕੱਟਿਆ ਜਾਂਦਾ। ਕਿਤਾਬ ਇਨ੍ਹਾਂ ਹੀ ਨਿਯਮਾਂ ਨਾਲ ਸ਼ੁਰੂ ਹੁੰਦੀ ਹੈ, ਅਤੇ ਉਸ ਸਾਰਣੀ ਨਾਲ ਜੋ ਅੰਕਾਂ ਨੂੰ NCLC ਪੱਧਰ ਵਿੱਚ ਬਦਲਦੀ ਹੈ, ਜਿਵੇਂ ਕੈਨੇਡਾ ਸਰਕਾਰ ਨੇ ਅਕਤੂਬਰ 2026 ਵਿੱਚ ਦਿਖਾਈ ਸੀ।',
      ],
      [
        'Then you train, one kind of document after the other: pictures and short replies, announcements, conversations, the radio, debates; signs, letters, articles, essays. You listen once before you answer, as on the day, and as often as you like afterwards, with the text in front of you. The proof is underlined in the document. And each wrong answer is given its name: the echo that repeats a word, the calendar that gets the day wrong, the half-moon that is only half true. You soon know which of them catches you most often.',
        'Ensuite, on s’entraîne, un genre de document après l’autre : les images et les répliques, les annonces, les conversations, la radio, les débats ; puis les pancartes, les lettres, les articles, les essais. On écoute une fois avant de répondre, comme le jour de l’examen, puis autant de fois que l’on veut, avec le texte sous les yeux. La preuve est soulignée dans le document. Et chaque mauvaise réponse porte un nom : l’écho, qui répète un mot, le calendrier, qui se trompe de jour, la demi-lune, qui n’est vraie qu’à moitié. On sait vite dans lequel de ces pièges on tombe le plus souvent.',
        'फिर आप एक-एक तरह के दस्तावेज़ पर अभ्यास करते हैं: तस्वीरें और छोटे जवाब, घोषणाएँ, बातचीत, रेडियो, बहसें; फिर सूचना-पट्ट, चिट्ठियाँ, लेख, निबंध। जवाब देने से पहले आप परीक्षा के दिन की तरह एक ही बार सुनते हैं, और उसके बाद जितनी बार चाहें, लिखे हुए पाठ के साथ। सबूत दस्तावेज़ में रेखांकित होता है। और हर ग़लत जवाब का एक नाम है: गूँज, जो एक शब्द दोहराती है; कैलेंडर, जो दिन ग़लत बताता है; आधा चाँद, जो बस आधा सच है। आप जल्दी जान जाते हैं कि इनमें से किस जाल में आप सबसे ज़्यादा फँसते हैं।',
        'ਫਿਰ ਤੁਸੀਂ ਇੱਕ-ਇੱਕ ਤਰ੍ਹਾਂ ਦੇ ਦਸਤਾਵੇਜ਼ ਉੱਤੇ ਅਭਿਆਸ ਕਰਦੇ ਹੋ: ਤਸਵੀਰਾਂ ਅਤੇ ਛੋਟੇ ਜਵਾਬ, ਐਲਾਨ, ਗੱਲਬਾਤ, ਰੇਡੀਓ, ਬਹਿਸਾਂ; ਫਿਰ ਸੂਚਨਾ-ਫੱਟੇ, ਚਿੱਠੀਆਂ, ਲੇਖ, ਨਿਬੰਧ। ਜਵਾਬ ਦੇਣ ਤੋਂ ਪਹਿਲਾਂ ਤੁਸੀਂ ਪ੍ਰੀਖਿਆ ਵਾਲੇ ਦਿਨ ਵਾਂਗ ਇੱਕੋ ਵਾਰ ਸੁਣਦੇ ਹੋ, ਅਤੇ ਉਸ ਤੋਂ ਬਾਅਦ ਜਿੰਨੀ ਵਾਰ ਚਾਹੋ, ਲਿਖੇ ਹੋਏ ਪਾਠ ਨਾਲ। ਸਬੂਤ ਦਸਤਾਵੇਜ਼ ਵਿੱਚ ਰੇਖਾਂਕਿਤ ਹੁੰਦਾ ਹੈ। ਅਤੇ ਹਰ ਗ਼ਲਤ ਜਵਾਬ ਦਾ ਇੱਕ ਨਾਂ ਹੈ: ਗੂੰਜ, ਜੋ ਇੱਕ ਸ਼ਬਦ ਦੁਹਰਾਉਂਦੀ ਹੈ; ਕੈਲੰਡਰ, ਜੋ ਦਿਨ ਗ਼ਲਤ ਦੱਸਦਾ ਹੈ; ਅੱਧਾ ਚੰਦ, ਜੋ ਸਿਰਫ਼ ਅੱਧਾ ਸੱਚ ਹੈ। ਤੁਸੀਂ ਛੇਤੀ ਜਾਣ ਜਾਂਦੇ ਹੋ ਕਿ ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕਿਸ ਜਾਲ ਵਿੱਚ ਤੁਸੀਂ ਸਭ ਤੋਂ ਵੱਧ ਫਸਦੇ ਹੋ।',
      ],
      [
        'The book ends with a complete mock test of each kind, at full length, to take as an exam or at your own pace, and with a programme of thirty days. The estimates are ours and not official scores; no book can promise a result. The pictures were engraved for this one: where somebody speaks, the lines of the drawing become waves; where somebody reads, they lie straight. And a gold scarf, forgotten on a train on the first page, travels from picture to picture until it comes home.',
        'Le livre se termine par un examen blanc complet pour chaque épreuve, en conditions réelles ou à votre rythme, et par un programme de trente jours. Les estimations sont les nôtres, pas des scores officiels ; aucun livre ne peut promettre un résultat. Les images ont été gravées pour celui-ci : là où quelqu’un parle, les traits du dessin deviennent des ondes ; là où on lit, ils sont droits. Et une écharpe dorée, oubliée dans un train à la première page, voyage d’image en image jusqu’à ce qu’elle rentre chez elle.',
        'किताब के अंत में दोनों परीक्षाओं की एक-एक पूरी अभ्यास परीक्षा है, जिसे आप असली परीक्षा की तरह या अपनी रफ़्तार से दे सकते हैं, और तीस दिनों का एक कार्यक्रम भी। अनुमान हमारे अपने हैं, आधिकारिक अंक नहीं; कोई किताब नतीजे का वादा नहीं कर सकती। तस्वीरें इसी किताब के लिए उकेरी गई हैं: जहाँ कोई बोलता है, वहाँ चित्र की रेखाएँ लहरें बन जाती हैं; जहाँ कोई पढ़ता है, वहाँ वे सीधी रहती हैं। और पहले पन्ने पर ट्रेन में भूला हुआ एक सुनहरा स्कार्फ़ तस्वीर-दर-तस्वीर सफ़र करता है, जब तक वह घर नहीं लौट आता।',
        'ਕਿਤਾਬ ਦੇ ਅੰਤ ਵਿੱਚ ਦੋਵਾਂ ਪ੍ਰੀਖਿਆਵਾਂ ਦੀ ਇੱਕ-ਇੱਕ ਪੂਰੀ ਅਭਿਆਸ ਪ੍ਰੀਖਿਆ ਹੈ, ਜੋ ਤੁਸੀਂ ਅਸਲੀ ਪ੍ਰੀਖਿਆ ਵਾਂਗ ਜਾਂ ਆਪਣੀ ਰਫ਼ਤਾਰ ਨਾਲ ਦੇ ਸਕਦੇ ਹੋ, ਅਤੇ ਤੀਹ ਦਿਨਾਂ ਦਾ ਇੱਕ ਪ੍ਰੋਗਰਾਮ ਵੀ। ਅੰਦਾਜ਼ੇ ਸਾਡੇ ਆਪਣੇ ਹਨ, ਸਰਕਾਰੀ ਅੰਕ ਨਹੀਂ; ਕੋਈ ਕਿਤਾਬ ਨਤੀਜੇ ਦਾ ਵਾਅਦਾ ਨਹੀਂ ਕਰ ਸਕਦੀ। ਤਸਵੀਰਾਂ ਇਸੇ ਕਿਤਾਬ ਲਈ ਉੱਕਰੀਆਂ ਗਈਆਂ ਹਨ: ਜਿੱਥੇ ਕੋਈ ਬੋਲਦਾ ਹੈ, ਉੱਥੇ ਚਿੱਤਰ ਦੀਆਂ ਲਕੀਰਾਂ ਲਹਿਰਾਂ ਬਣ ਜਾਂਦੀਆਂ ਹਨ; ਜਿੱਥੇ ਕੋਈ ਪੜ੍ਹਦਾ ਹੈ, ਉੱਥੇ ਉਹ ਸਿੱਧੀਆਂ ਰਹਿੰਦੀਆਂ ਹਨ। ਅਤੇ ਪਹਿਲੇ ਪੰਨੇ ਉੱਤੇ ਰੇਲਗੱਡੀ ਵਿੱਚ ਭੁੱਲਿਆ ਇੱਕ ਸੁਨਹਿਰੀ ਸਕਾਰਫ਼ ਤਸਵੀਰ-ਦਰ-ਤਸਵੀਰ ਸਫ਼ਰ ਕਰਦਾ ਹੈ, ਜਦੋਂ ਤੱਕ ਉਹ ਘਰ ਨਹੀਂ ਮੁੜ ਆਉਂਦਾ।',
      ],
    ],
    parts: [
      {
        name: ['The two tests', 'Les deux épreuves', 'दोनों परीक्षाएँ', 'ਦੋਵੇਂ ਪ੍ਰੀਖਿਆਵਾਂ'],
        what: ['How each one goes, five rules that cost nothing, what the questions ask, the NCLC levels, and a first test of ten questions.', 'Leur déroulement, cinq règles qui ne coûtent rien, ce que demandent les questions, les niveaux NCLC et un premier test de dix questions.', 'हर एक कैसे होती है, पाँच नियम जो कुछ नहीं माँगते, सवाल क्या पूछते हैं, NCLC के स्तर, और दस सवालों की पहली जाँच।', 'ਹਰ ਇੱਕ ਕਿਵੇਂ ਹੁੰਦੀ ਹੈ, ਪੰਜ ਨਿਯਮ ਜੋ ਕੁਝ ਨਹੀਂ ਮੰਗਦੇ, ਸਵਾਲ ਕੀ ਪੁੱਛਦੇ ਹਨ, NCLC ਦੇ ਪੱਧਰ, ਅਤੇ ਦਸ ਸਵਾਲਾਂ ਦੀ ਪਹਿਲੀ ਜਾਂਚ।'],
      },
      {
        name: ['Listening', 'Écouter', 'सुनना', 'ਸੁਣਨਾ'],
        what: ['Five chapters, from the picture to the debate: the reply that fits, figures heard once, the moment when somebody changes their mind, news and interviews, irony and what is left unsaid.', 'Cinq chapitres, de l’image au débat : la réplique qui convient, les chiffres entendus une fois, le moment où l’on change d’avis, les informations et les entretiens, l’ironie et les sous-entendus.', 'पाँच अध्याय, तस्वीर से बहस तक: सही जवाब, एक बार सुने गए अंक, वह पल जब कोई अपनी राय बदलता है, समाचार और साक्षात्कार, व्यंग्य और अनकही बातें।', 'ਪੰਜ ਅਧਿਆਇ, ਤਸਵੀਰ ਤੋਂ ਬਹਿਸ ਤੱਕ: ਢੁਕਵਾਂ ਜਵਾਬ, ਇੱਕ ਵਾਰ ਸੁਣੇ ਅੰਕ, ਉਹ ਪਲ ਜਦੋਂ ਕੋਈ ਆਪਣੀ ਰਾਇ ਬਦਲਦਾ ਹੈ, ਖ਼ਬਰਾਂ ਅਤੇ ਇੰਟਰਵਿਊ, ਵਿਅੰਗ ਅਤੇ ਅਣਕਹੀਆਂ ਗੱਲਾਂ।'],
      },
      {
        name: ['Reading', 'Lire', 'पढ़ना', 'ਪੜ੍ਹਨਾ'],
        what: ['Four chapters, from the sign to the novel: find one fact fast, follow the order of a letter, know who is speaking in an article, spot the word that gives an opinion away.', 'Quatre chapitres, de la pancarte au roman : trouver vite un renseignement, suivre l’ordre d’une lettre, savoir qui parle dans un article, repérer le mot qui trahit une opinion.', 'चार अध्याय, सूचना-पट्ट से उपन्यास तक: जल्दी से एक जानकारी ढूँढना, चिट्ठी का क्रम समझना, लेख में कौन बोल रहा है यह जानना, और वह शब्द पकड़ना जो राय खोल देता है।', 'ਚਾਰ ਅਧਿਆਇ, ਸੂਚਨਾ-ਫੱਟੇ ਤੋਂ ਨਾਵਲ ਤੱਕ: ਛੇਤੀ ਇੱਕ ਜਾਣਕਾਰੀ ਲੱਭਣੀ, ਚਿੱਠੀ ਦਾ ਕ੍ਰਮ ਸਮਝਣਾ, ਲੇਖ ਵਿੱਚ ਕੌਣ ਬੋਲ ਰਿਹਾ ਹੈ ਇਹ ਜਾਣਨਾ, ਅਤੇ ਉਹ ਸ਼ਬਦ ਫੜਨਾ ਜੋ ਰਾਇ ਖੋਲ੍ਹ ਦਿੰਦਾ ਹੈ।'],
      },
      {
        name: ['The eight traps', 'Les huit pièges', 'आठ जाल', 'ਅੱਠ ਜਾਲ'],
        what: ['Why a wrong answer looks right, how to tell the eight of them apart, and a page that counts your own.', 'Pourquoi une mauvaise réponse a l’air bonne, comment reconnaître les huit pièges, et une page qui compte les vôtres.', 'ग़लत जवाब सही क्यों लगता है, आठों को अलग-अलग कैसे पहचानें, और एक पन्ना जो आपके अपने जाल गिनता है।', 'ਗ਼ਲਤ ਜਵਾਬ ਸਹੀ ਕਿਉਂ ਲੱਗਦਾ ਹੈ, ਅੱਠਾਂ ਨੂੰ ਵੱਖ-ਵੱਖ ਕਿਵੇਂ ਪਛਾਣੀਏ, ਅਤੇ ਇੱਕ ਪੰਨਾ ਜੋ ਤੁਹਾਡੇ ਆਪਣੇ ਜਾਲ ਗਿਣਦਾ ਹੈ।'],
      },
      {
        name: ['The mock tests', 'Les examens blancs', 'अभ्यास परीक्षाएँ', 'ਅਭਿਆਸ ਪ੍ਰੀਖਿਆਵਾਂ'],
        what: ['Thirty-nine recordings in thirty-five minutes, thirty-nine documents in sixty, every answer explained, and an estimate from our own scale.', 'Trente-neuf enregistrements en trente-cinq minutes, trente-neuf documents en soixante, toutes les réponses expliquées et une estimation selon notre propre barème.', 'पैंतीस मिनट में उनतालीस रिकॉर्डिंग, साठ मिनट में उनतालीस दस्तावेज़, हर जवाब समझाया हुआ, और हमारे अपने पैमाने से एक अनुमान।', 'ਪੈਂਤੀ ਮਿੰਟਾਂ ਵਿੱਚ ਉਨਤਾਲੀ ਰਿਕਾਰਡਿੰਗਾਂ, ਸੱਠ ਮਿੰਟਾਂ ਵਿੱਚ ਉਨਤਾਲੀ ਦਸਤਾਵੇਜ਼, ਹਰ ਜਵਾਬ ਸਮਝਾਇਆ ਹੋਇਆ, ਅਤੇ ਸਾਡੇ ਆਪਣੇ ਪੈਮਾਨੇ ਨਾਲ ਇੱਕ ਅੰਦਾਜ਼ਾ।'],
      },
      {
        name: ['Thirty days', 'Trente jours', 'तीस दिन', 'ਤੀਹ ਦਿਨ'],
        what: ['A programme for the last month, the evening before, the morning of the exam, and the distance left to your goal.', 'Le programme du dernier mois, la veille, le matin de l’examen et la distance qui reste jusqu’à votre objectif.', 'आख़िरी महीने का कार्यक्रम, एक शाम पहले, परीक्षा की सुबह, और आपके लक्ष्य तक बची दूरी।', 'ਆਖ਼ਰੀ ਮਹੀਨੇ ਦਾ ਪ੍ਰੋਗਰਾਮ, ਇੱਕ ਸ਼ਾਮ ਪਹਿਲਾਂ, ਪ੍ਰੀਖਿਆ ਦੀ ਸਵੇਰ, ਅਤੇ ਤੁਹਾਡੇ ਟੀਚੇ ਤੱਕ ਬਚੀ ਦੂਰੀ।'],
      },
    ],
    subjects: ['TCF Canada', 'Compréhension orale', 'Compréhension écrite', 'French listening comprehension', 'French reading comprehension'],
  },
  'sous-le-masque': {
    title: {
      en: 'French false friends: an interactive book of 207 words',
      fr: 'Faux amis anglais-français : un livre interactif de 207 mots',
    },
    description: {
      en: 'Learn 207 French false friends with pictures, a detective story and 87 exercises and games: librairie, actuellement, assister, and what to say instead.',
      fr: '207 faux amis anglais-français expliqués en images, avec une enquête et 87 exercices et jeux : librairie, actuellement, assister, et le mot juste.',
    },
    level: ['A2 to B2', 'A2 à B2', 'A2 से B2', 'A2 ਤੋਂ B2'],
    text: [
      [
        'Library is not librairie, a lecture is not une lecture, and the French who “assistent” at a concert are not helping anybody. English and French share thousands of words, and most of them can be trusted. The others are a trap precisely because one never thinks of looking them up. This book takes 207 of them and shows each one twice: with its mask, as you imagine it, then without it, as the French see it. And each time it gives you the other half: the right word for what you wanted to say.',
        '« Library » n’est pas une librairie, « a lecture » n’est pas une lecture, et ceux qui assistent à un concert n’aident personne. L’anglais et le français partagent des milliers de mots, et l’on peut se fier à la plupart. Les autres sont redoutables, justement parce qu’on ne pense pas à les vérifier. Ce livre en a choisi 207 et les montre deux fois : avec leur masque, tels qu’on les imagine, puis sans masque, tels que les Français les comprennent. Et il donne chaque fois l’autre moitié : le mot juste pour ce que vous vouliez dire.',
        'Library का मतलब librairie नहीं है, lecture का मतलब une lecture नहीं है, और जो फ़्रांसीसी किसी कॉन्सर्ट में “assistent” करते हैं, वे किसी की मदद नहीं कर रहे होते। अंग्रेज़ी और फ़्रेंच में हज़ारों शब्द मिलते-जुलते हैं, और ज़्यादातर पर भरोसा किया जा सकता है। बाक़ी ख़तरनाक हैं, ठीक इसलिए कि हम उन्हें जाँचने की सोचते ही नहीं। यह किताब ऐसे 207 शब्द लेती है और हर एक को दो बार दिखाती है: मुखौटे के साथ, जैसा आप सोचते हैं, और मुखौटे के बिना, जैसा फ़्रांसीसी समझते हैं। और हर बार दूसरा हिस्सा भी देती है: आप जो कहना चाहते थे, उसके लिए सही शब्द।',
        'Library ਦਾ ਮਤਲਬ librairie ਨਹੀਂ ਹੈ, lecture ਦਾ ਮਤਲਬ une lecture ਨਹੀਂ ਹੈ, ਅਤੇ ਜਿਹੜੇ ਫ਼ਰਾਂਸੀਸੀ ਕਿਸੇ ਕੰਸਰਟ ਵਿੱਚ “assistent” ਕਰਦੇ ਹਨ, ਉਹ ਕਿਸੇ ਦੀ ਮਦਦ ਨਹੀਂ ਕਰ ਰਹੇ ਹੁੰਦੇ। ਅੰਗਰੇਜ਼ੀ ਅਤੇ ਫ਼ਰਾਂਸੀਸੀ ਵਿੱਚ ਹਜ਼ਾਰਾਂ ਸ਼ਬਦ ਮਿਲਦੇ-ਜੁਲਦੇ ਹਨ, ਅਤੇ ਬਹੁਤਿਆਂ ਉੱਤੇ ਭਰੋਸਾ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ। ਬਾਕੀ ਖ਼ਤਰਨਾਕ ਹਨ, ਠੀਕ ਇਸ ਲਈ ਕਿ ਅਸੀਂ ਉਨ੍ਹਾਂ ਨੂੰ ਜਾਂਚਣ ਬਾਰੇ ਸੋਚਦੇ ਹੀ ਨਹੀਂ। ਇਹ ਕਿਤਾਬ ਅਜਿਹੇ 207 ਸ਼ਬਦ ਲੈਂਦੀ ਹੈ ਅਤੇ ਹਰ ਇੱਕ ਨੂੰ ਦੋ ਵਾਰ ਵਿਖਾਉਂਦੀ ਹੈ: ਮੁਖੌਟੇ ਨਾਲ, ਜਿਵੇਂ ਤੁਸੀਂ ਸੋਚਦੇ ਹੋ, ਅਤੇ ਮੁਖੌਟੇ ਤੋਂ ਬਿਨਾਂ, ਜਿਵੇਂ ਫ਼ਰਾਂਸੀਸੀ ਲੋਕ ਸਮਝਦੇ ਹਨ। ਅਤੇ ਹਰ ਵਾਰ ਦੂਜਾ ਹਿੱਸਾ ਵੀ ਦਿੰਦੀ ਹੈ: ਤੁਸੀਂ ਜੋ ਕਹਿਣਾ ਚਾਹੁੰਦੇ ਸੀ, ਉਸ ਲਈ ਸਹੀ ਸ਼ਬਦ।',
      ],
      [
        'It is also a story. One night, in a grand town house where somebody keeps moving the labels, you follow Olive, who takes everything literally, Barnabé, whose house it is, and Fatou, who knows everything. Every room has its subject: clothes, food, people, work, verbs, time and place, English words made in France, words that change between France and Québec. The words, the scenes and most of the examples are read aloud.',
        'C’est aussi une histoire. Une nuit, dans un hôtel particulier où quelqu’un déplace les étiquettes, vous suivez Olive, qui prend tout au pied de la lettre, Barnabé, le maître de maison, et Fatou, qui sait tout. Chaque pièce a son sujet : les vêtements, la table, les gens, le travail, les verbes, le temps et les lieux, les mots anglais fabriqués en France, ceux qui changent de sens entre la France et le Québec. Les mots, les scènes et la plupart des exemples sont lus à voix haute.',
        'यह एक कहानी भी है। एक रात, एक आलीशान हवेली में, जहाँ कोई बार-बार पर्चियाँ इधर-उधर कर देता है, आप ऑलिव के साथ चलते हैं, जो हर बात को शब्दशः लेती है, घर के मालिक बार्नाबे के साथ, और फ़ातू के साथ, जिसे सब पता है। हर कमरे का अपना विषय है: कपड़े, खाना, लोग, काम, क्रियाएँ, समय और जगह, फ़्रांस में बने अंग्रेज़ी शब्द, और वे शब्द जिनका मतलब फ़्रांस और क्यूबेक में बदल जाता है। शब्द, दृश्य और ज़्यादातर मिसालें बोलकर सुनाई जाती हैं।',
        'ਇਹ ਇੱਕ ਕਹਾਣੀ ਵੀ ਹੈ। ਇੱਕ ਰਾਤ, ਇੱਕ ਸ਼ਾਨਦਾਰ ਹਵੇਲੀ ਵਿੱਚ, ਜਿੱਥੇ ਕੋਈ ਵਾਰ-ਵਾਰ ਪਰਚੀਆਂ ਇੱਧਰ-ਉੱਧਰ ਕਰ ਦਿੰਦਾ ਹੈ, ਤੁਸੀਂ ਔਲਿਵ ਦੇ ਨਾਲ ਤੁਰਦੇ ਹੋ, ਜੋ ਹਰ ਗੱਲ ਨੂੰ ਸ਼ਬਦ-ਬ-ਸ਼ਬਦ ਲੈਂਦੀ ਹੈ, ਘਰ ਦੇ ਮਾਲਕ ਬਾਰਨਾਬੇ ਦੇ ਨਾਲ, ਅਤੇ ਫ਼ਾਤੂ ਦੇ ਨਾਲ, ਜਿਸ ਨੂੰ ਸਭ ਪਤਾ ਹੈ। ਹਰ ਕਮਰੇ ਦਾ ਆਪਣਾ ਵਿਸ਼ਾ ਹੈ: ਕੱਪੜੇ, ਖਾਣਾ, ਲੋਕ, ਕੰਮ, ਕਿਰਿਆਵਾਂ, ਸਮਾਂ ਅਤੇ ਥਾਂ, ਫ਼ਰਾਂਸ ਵਿੱਚ ਬਣੇ ਅੰਗਰੇਜ਼ੀ ਸ਼ਬਦ, ਅਤੇ ਉਹ ਸ਼ਬਦ ਜਿਨ੍ਹਾਂ ਦਾ ਮਤਲਬ ਫ਼ਰਾਂਸ ਅਤੇ ਕਿਊਬੈਕ ਵਿੱਚ ਬਦਲ ਜਾਂਦਾ ਹੈ। ਸ਼ਬਦ, ਦ੍ਰਿਸ਼ ਅਤੇ ਬਹੁਤੀਆਂ ਉਦਾਹਰਣਾਂ ਬੋਲ ਕੇ ਸੁਣਾਈਆਂ ਜਾਂਦੀਆਂ ਹਨ।',
      ],
      [
        'The book does not say “never” when the truth is “not often”. A small sign tells you whether a word always lies, lies half the time, or can be trusted, and notes point out what is said in Britain, in America or in Québec. In between come 87 exercises, 20 of them games: give the guests their coats back, serve the right dish, send the last ferry to the right bank. The last chapter is an index in both directions.',
        'Le livre ne dit pas « jamais » quand il faut dire « rarement ». Un petit signe indique si un mot ment toujours, s’il ment un jour sur deux ou si l’on peut lui faire confiance, et des notes signalent l’usage britannique, américain ou québécois. Entre les pages, 87 exercices, dont 20 jeux : rendre leur manteau aux invités, servir le bon plat, envoyer le dernier traversier sur la bonne rive. Le dernier chapitre est un index dans les deux sens.',
        'जहाँ सच “कम ही” है, वहाँ यह किताब “कभी नहीं” नहीं कहती। एक छोटा-सा निशान बताता है कि शब्द हमेशा धोखा देता है, कभी-कभी देता है, या उस पर भरोसा किया जा सकता है, और टिप्पणियाँ बताती हैं कि ब्रिटेन, अमेरिका या क्यूबेक में क्या कहा जाता है। बीच-बीच में 87 अभ्यास हैं, जिनमें 20 खेल हैं: मेहमानों को उनके कोट लौटाइए, सही पकवान परोसिए, आख़िरी नाव को सही किनारे भेजिए। आख़िरी अध्याय दोनों दिशाओं में शब्द-सूची है।',
        'ਜਿੱਥੇ ਸੱਚ “ਘੱਟ ਹੀ” ਹੈ, ਉੱਥੇ ਇਹ ਕਿਤਾਬ “ਕਦੇ ਨਹੀਂ” ਨਹੀਂ ਕਹਿੰਦੀ। ਇੱਕ ਛੋਟਾ ਜਿਹਾ ਨਿਸ਼ਾਨ ਦੱਸਦਾ ਹੈ ਕਿ ਸ਼ਬਦ ਹਮੇਸ਼ਾ ਧੋਖਾ ਦਿੰਦਾ ਹੈ, ਕਦੇ-ਕਦੇ ਦਿੰਦਾ ਹੈ, ਜਾਂ ਉਸ ਉੱਤੇ ਭਰੋਸਾ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ, ਅਤੇ ਟਿੱਪਣੀਆਂ ਦੱਸਦੀਆਂ ਹਨ ਕਿ ਬ੍ਰਿਟੇਨ, ਅਮਰੀਕਾ ਜਾਂ ਕਿਊਬੈਕ ਵਿੱਚ ਕੀ ਕਿਹਾ ਜਾਂਦਾ ਹੈ। ਵਿਚਕਾਰ 87 ਅਭਿਆਸ ਹਨ, ਜਿਨ੍ਹਾਂ ਵਿੱਚੋਂ 20 ਖੇਡਾਂ ਹਨ: ਮਹਿਮਾਨਾਂ ਨੂੰ ਉਨ੍ਹਾਂ ਦੇ ਕੋਟ ਮੋੜੋ, ਸਹੀ ਪਕਵਾਨ ਪਰੋਸੋ, ਆਖ਼ਰੀ ਬੇੜੀ ਨੂੰ ਸਹੀ ਕੰਢੇ ਭੇਜੋ। ਆਖ਼ਰੀ ਅਧਿਆਇ ਦੋਵਾਂ ਦਿਸ਼ਾਵਾਂ ਵਿੱਚ ਸ਼ਬਦ-ਸੂਚੀ ਹੈ।',
      ],
    ],
    parts: [
      {
        name: ['The first traps', 'Les premiers pièges', 'पहले जाल', 'ਪਹਿਲੇ ਜਾਲ'],
        what: ['Actuellement, librairie, assister, attendre: the twelve that everybody falls for, and three questions to unmask a word.', 'Actuellement, librairie, assister, attendre : les douze mots qui trompent tout le monde, et trois questions pour démasquer les autres.', 'Actuellement, librairie, assister, attendre: वे बारह शब्द जिनसे हर कोई धोखा खाता है, और किसी भी शब्द का मुखौटा उतारने के तीन सवाल।', 'Actuellement, librairie, assister, attendre: ਉਹ ਬਾਰਾਂ ਸ਼ਬਦ ਜਿਨ੍ਹਾਂ ਤੋਂ ਹਰ ਕੋਈ ਧੋਖਾ ਖਾਂਦਾ ਹੈ, ਅਤੇ ਕਿਸੇ ਵੀ ਸ਼ਬਦ ਦਾ ਮੁਖੌਟਾ ਲਾਹੁਣ ਦੇ ਤਿੰਨ ਸਵਾਲ।'],
      },
      {
        name: ['Clothes, food, people', 'Les vêtements, la table, les gens', 'कपड़े, खाना, लोग', 'ਕੱਪੜੇ, ਖਾਣਾ, ਲੋਕ'],
        what: ['The cloakroom, the buffet and the great room: une veste, des baskets, des chips, une prune, sympathique, formidable.', 'Le vestiaire, le buffet et le grand salon : une veste, des baskets, des chips, une prune, sympathique, formidable.', 'कोट का कमरा, खाने की मेज़ और बड़ा हॉल: une veste, des baskets, des chips, une prune, sympathique, formidable।', 'ਕੋਟਾਂ ਵਾਲਾ ਕਮਰਾ, ਖਾਣੇ ਦੀ ਮੇਜ਼ ਅਤੇ ਵੱਡਾ ਹਾਲ: une veste, des baskets, des chips, une prune, sympathique, formidable।'],
      },
      {
        name: ['Work, verbs, time and place', 'Le travail, les verbes, le temps et les lieux', 'काम, क्रियाएँ, समय और जगह', 'ਕੰਮ, ਕਿਰਿਆਵਾਂ, ਸਮਾਂ ਅਤੇ ਥਾਂ'],
        what: ['Un stage, un collège, passer un examen, prétendre, éventuellement, le premier étage: everyday words that change a whole sentence.', 'Un stage, un collège, passer un examen, prétendre, éventuellement, le premier étage : les mots de tous les jours qui changent une phrase.', 'Un stage, un collège, passer un examen, prétendre, éventuellement, le premier étage: रोज़ के वे शब्द जो पूरे वाक्य का मतलब बदल देते हैं।', 'Un stage, un collège, passer un examen, prétendre, éventuellement, le premier étage: ਰੋਜ਼ ਦੇ ਉਹ ਸ਼ਬਦ ਜੋ ਪੂਰੇ ਵਾਕ ਦਾ ਮਤਲਬ ਬਦਲ ਦਿੰਦੇ ਹਨ।'],
      },
      {
        name: ['True here, false there', 'Vrais ici, faux là-bas', 'यहाँ सच, वहाँ झूठ', 'ਇੱਥੇ ਸੱਚ, ਉੱਥੇ ਝੂਠ'],
        what: ['Words that lie half the time, like important and grave, English made in France, like un smoking, and French on both sides of the ocean.', 'Les mots qui mentent un jour sur deux, comme important et grave, l’anglais fabriqué en France, comme un smoking, et le français des deux rives de l’océan.', 'कभी-कभी धोखा देने वाले शब्द, जैसे important और grave, फ़्रांस में बनी अंग्रेज़ी, जैसे un smoking, और महासागर के दोनों किनारों की फ़्रेंच।', 'ਕਦੇ-ਕਦੇ ਧੋਖਾ ਦੇਣ ਵਾਲੇ ਸ਼ਬਦ, ਜਿਵੇਂ important ਅਤੇ grave, ਫ਼ਰਾਂਸ ਵਿੱਚ ਬਣੀ ਅੰਗਰੇਜ਼ੀ, ਜਿਵੇਂ un smoking, ਅਤੇ ਮਹਾਂਸਾਗਰ ਦੇ ਦੋਵਾਂ ਕੰਢਿਆਂ ਦੀ ਫ਼ਰਾਂਸੀਸੀ।'],
      },
      {
        name: ['Midnight and the thief', 'Minuit et le voleur', 'आधी रात और चोर', 'ਅੱਧੀ ਰਾਤ ਅਤੇ ਚੋਰ'],
        what: ['At the doctor’s, in love, by email, in court. Then the thief is named, and the true friends come out: how to guess a French word from an English one.', 'Chez le médecin, en amour, dans un mail, au tribunal. Puis on nomme le voleur, et les vrais amis se montrent : comment deviner un mot français à partir de l’anglais.', 'डॉक्टर के यहाँ, प्यार में, ईमेल में, अदालत में। फिर चोर का नाम खुलता है, और सच्चे दोस्त सामने आते हैं: अंग्रेज़ी शब्द से फ़्रेंच शब्द का अंदाज़ा कैसे लगाएँ।', 'ਡਾਕਟਰ ਕੋਲ, ਪਿਆਰ ਵਿੱਚ, ਈਮੇਲ ਵਿੱਚ, ਅਦਾਲਤ ਵਿੱਚ। ਫਿਰ ਚੋਰ ਦਾ ਨਾਂ ਖੁੱਲ੍ਹਦਾ ਹੈ, ਅਤੇ ਸੱਚੇ ਦੋਸਤ ਸਾਹਮਣੇ ਆਉਂਦੇ ਹਨ: ਅੰਗਰੇਜ਼ੀ ਸ਼ਬਦ ਤੋਂ ਫ਼ਰਾਂਸੀਸੀ ਸ਼ਬਦ ਦਾ ਅੰਦਾਜ਼ਾ ਕਿਵੇਂ ਲਾਈਏ।'],
      },
      {
        name: ['The guest book', 'Le registre des invités', 'मेहमानों का रजिस्टर', 'ਮਹਿਮਾਨਾਂ ਦਾ ਰਜਿਸਟਰ'],
        what: ['All 207 false friends from A to Z, the way back from English to French, a search in both languages, and a word at random.', 'Les 207 faux amis de A à Z, le chemin inverse de l’anglais au français, une recherche dans les deux langues, et un mot au hasard.', 'A से Z तक सारे 207 झूठे दोस्त, अंग्रेज़ी से फ़्रेंच तक वापसी का रास्ता, दोनों भाषाओं में खोज, और बीच-बीच में कोई भी एक शब्द।', 'A ਤੋਂ Z ਤੱਕ ਸਾਰੇ 207 ਝੂਠੇ ਦੋਸਤ, ਅੰਗਰੇਜ਼ੀ ਤੋਂ ਫ਼ਰਾਂਸੀਸੀ ਤੱਕ ਵਾਪਸੀ ਦਾ ਰਾਹ, ਦੋਵਾਂ ਭਾਸ਼ਾਵਾਂ ਵਿੱਚ ਖੋਜ, ਅਤੇ ਕੋਈ ਵੀ ਇੱਕ ਸ਼ਬਦ।'],
      },
    ],
    subjects: ['French false friends', 'Faux amis', 'French vocabulary'],
  },
  'la-ville-aux-mille-mots': {
    title: {
      en: 'First 1,000 French words: interactive picture dictionary',
      fr: 'Les 1 000 premiers mots de français, en images et avec l’audio',
    },
    description: {
      en: 'Learn your first 1,000 French words in a town that you colour by touching it: le or la, audio, example sentences, 109 exercises and a picture dictionary.',
      fr: 'Apprenez vos 1 000 premiers mots de français dans une ville à colorier : le ou la, l’audio, des phrases, 109 exercices et jeux, et un dictionnaire.',
    },
    level: ['A1 to A2', 'A1 à A2', 'A1 से A2', 'A1 ਤੋਂ A2'],
    text: [
      [
        'Most word books are lists with small pictures. This one is a town. Every chapter opens on great scenes to explore: a house cut in two, a breakfast table seen from above, a wardrobe wide open like a stage, a building with a life behind each window, a station with its trains, one square in four seasons. Everything is white at first. You touch the kettle, the postman or the knee of the giant; the French name appears, a voice says it, and the colour comes back for good. The next time you open the book, your town is as you left it.',
        'La plupart des livres de vocabulaire sont des listes avec de petites images. Celui-ci est une ville. Chaque chapitre s’ouvre sur de grandes scènes à explorer : une maison coupée en deux, un petit déjeuner vu d’en haut, une armoire grande ouverte comme un théâtre, un immeuble avec une vie derrière chaque fenêtre, une gare et ses trains, une même place en quatre saisons. Au début, tout est blanc. Vous touchez la bouilloire, le facteur ou le genou du géant ; son nom apparaît, une voix le dit, et la couleur revient pour de bon. Quand vous rouvrez le livre, votre ville est comme vous l’avez laissée.',
        'शब्दों की ज़्यादातर किताबें छोटी तस्वीरों वाली सूचियाँ होती हैं। यह किताब एक शहर है। हर अध्याय बड़े-बड़े दृश्यों से खुलता है, जिन्हें आप घूमकर देखते हैं: बीच से कटा एक घर, ऊपर से देखी नाश्ते की मेज़, मंच की तरह पूरी खुली अलमारी, एक इमारत जिसकी हर खिड़की के पीछे एक ज़िंदगी है, अपनी ट्रेनों वाला एक स्टेशन, चार मौसमों में एक ही चौक। शुरू में सब कुछ सफ़ेद है। आप केतली, डाकिये या दैत्य के घुटने को छूते हैं; फ़्रेंच नाम दिखता है, एक आवाज़ उसे बोलती है, और रंग हमेशा के लिए लौट आता है। अगली बार किताब खोलने पर आपका शहर वैसा ही मिलता है जैसा आपने छोड़ा था।',
        'ਸ਼ਬਦਾਂ ਦੀਆਂ ਬਹੁਤੀਆਂ ਕਿਤਾਬਾਂ ਛੋਟੀਆਂ ਤਸਵੀਰਾਂ ਵਾਲੀਆਂ ਸੂਚੀਆਂ ਹੁੰਦੀਆਂ ਹਨ। ਇਹ ਕਿਤਾਬ ਇੱਕ ਸ਼ਹਿਰ ਹੈ। ਹਰ ਅਧਿਆਇ ਵੱਡੇ-ਵੱਡੇ ਦ੍ਰਿਸ਼ਾਂ ਨਾਲ ਖੁੱਲ੍ਹਦਾ ਹੈ, ਜਿਨ੍ਹਾਂ ਨੂੰ ਤੁਸੀਂ ਘੁੰਮ ਕੇ ਵੇਖਦੇ ਹੋ: ਵਿਚਕਾਰੋਂ ਕੱਟਿਆ ਇੱਕ ਘਰ, ਉੱਪਰੋਂ ਵੇਖੀ ਨਾਸ਼ਤੇ ਦੀ ਮੇਜ਼, ਮੰਚ ਵਾਂਗ ਪੂਰੀ ਖੁੱਲ੍ਹੀ ਅਲਮਾਰੀ, ਇੱਕ ਇਮਾਰਤ ਜਿਸ ਦੀ ਹਰ ਖਿੜਕੀ ਪਿੱਛੇ ਇੱਕ ਜ਼ਿੰਦਗੀ ਹੈ, ਆਪਣੀਆਂ ਰੇਲਗੱਡੀਆਂ ਵਾਲਾ ਇੱਕ ਸਟੇਸ਼ਨ, ਚਾਰ ਰੁੱਤਾਂ ਵਿੱਚ ਇੱਕੋ ਚੌਕ। ਸ਼ੁਰੂ ਵਿੱਚ ਸਭ ਕੁਝ ਚਿੱਟਾ ਹੈ। ਤੁਸੀਂ ਕੇਤਲੀ, ਡਾਕੀਏ ਜਾਂ ਦੈਂਤ ਦੇ ਗੋਡੇ ਨੂੰ ਛੂੰਹਦੇ ਹੋ; ਫ਼ਰਾਂਸੀਸੀ ਨਾਂ ਦਿਸਦਾ ਹੈ, ਇੱਕ ਆਵਾਜ਼ ਉਸ ਨੂੰ ਬੋਲਦੀ ਹੈ, ਅਤੇ ਰੰਗ ਹਮੇਸ਼ਾ ਲਈ ਮੁੜ ਆਉਂਦਾ ਹੈ। ਅਗਲੀ ਵਾਰ ਕਿਤਾਬ ਖੋਲ੍ਹਣ ਉੱਤੇ ਤੁਹਾਡਾ ਸ਼ਹਿਰ ਉਵੇਂ ਹੀ ਮਿਲਦਾ ਹੈ ਜਿਵੇਂ ਤੁਸੀਂ ਛੱਡਿਆ ਸੀ।',
      ],
      [
        'A French noun never goes out without its article, so each one comes on a street plate: straight and blue for le, oval and white for la. A man’s voice says the first, a woman’s voice the second, and after a few pages the ear begins to know. Nearly every word has a short sentence that people really say, with its translation, and a note when there is a trap: the l of sourcil that nobody pronounces, la librairie that is not a library, six that is said in three ways. Explanations are in simple English.',
        'En français, un nom ne sort jamais sans son article : chacun est donc écrit sur une plaque de rue, droite et bleue pour « le », ovale et blanche pour « la ». Une voix d’homme dit les premiers, une voix de femme les seconds, et au bout de quelques pages l’oreille commence à savoir. Presque chaque mot a sa petite phrase, une phrase que l’on dit vraiment, avec sa traduction, et une remarque quand il y a un piège : le « l » de « sourcil » que personne ne prononce, « la librairie » où l’on achète des livres, « six » qui se dit de trois façons. Les explications sont en anglais simple.',
        'फ़्रेंच संज्ञा अपने आर्टिकल के बिना कभी बाहर नहीं निकलती, इसलिए हर शब्द सड़क की एक पट्टी पर लिखा है: le के लिए सीधी और नीली, la के लिए अंडाकार और सफ़ेद। पहली को एक पुरुष की आवाज़ बोलती है, दूसरी को एक महिला की, और कुछ ही पन्नों के बाद कान पहचानने लगता है। लगभग हर शब्द के साथ एक छोटा वाक्य है, जो लोग सचमुच बोलते हैं, उसका अनुवाद है, और जहाँ कोई जाल हो वहाँ एक टिप्पणी: sourcil का l जिसे कोई नहीं बोलता, la librairie जो पुस्तकालय नहीं है, six जो तीन तरह से बोला जाता है। समझाना सरल अंग्रेज़ी में है।',
        'ਫ਼ਰਾਂਸੀਸੀ ਨਾਂਵ ਆਪਣੇ ਆਰਟੀਕਲ ਤੋਂ ਬਿਨਾਂ ਕਦੇ ਬਾਹਰ ਨਹੀਂ ਨਿਕਲਦਾ, ਇਸ ਲਈ ਹਰ ਸ਼ਬਦ ਸੜਕ ਦੀ ਇੱਕ ਪੱਟੀ ਉੱਤੇ ਲਿਖਿਆ ਹੈ: le ਲਈ ਸਿੱਧੀ ਅਤੇ ਨੀਲੀ, la ਲਈ ਅੰਡਾਕਾਰ ਅਤੇ ਚਿੱਟੀ। ਪਹਿਲੀ ਨੂੰ ਇੱਕ ਮਰਦ ਦੀ ਆਵਾਜ਼ ਬੋਲਦੀ ਹੈ, ਦੂਜੀ ਨੂੰ ਇੱਕ ਔਰਤ ਦੀ, ਅਤੇ ਕੁਝ ਹੀ ਪੰਨਿਆਂ ਬਾਅਦ ਕੰਨ ਪਛਾਣਨ ਲੱਗਦਾ ਹੈ। ਲਗਭਗ ਹਰ ਸ਼ਬਦ ਨਾਲ ਇੱਕ ਛੋਟਾ ਵਾਕ ਹੈ, ਜੋ ਲੋਕ ਸੱਚਮੁੱਚ ਬੋਲਦੇ ਹਨ, ਉਸ ਦਾ ਅਨੁਵਾਦ ਹੈ, ਅਤੇ ਜਿੱਥੇ ਕੋਈ ਜਾਲ ਹੋਵੇ ਉੱਥੇ ਇੱਕ ਟਿੱਪਣੀ: sourcil ਦਾ l ਜਿਸ ਨੂੰ ਕੋਈ ਨਹੀਂ ਬੋਲਦਾ, la librairie ਜੋ ਲਾਇਬ੍ਰੇਰੀ ਨਹੀਂ ਹੈ, six ਜੋ ਤਿੰਨ ਤਰ੍ਹਾਂ ਬੋਲਿਆ ਜਾਂਦਾ ਹੈ। ਸਮਝਾਉਣਾ ਸੌਖੀ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਹੈ।',
      ],
      [
        'Between two scenes you play with what you have learned, and there are 109 exercises, all corrected. You fill the basket as Inès dictates, drive a taxi by ear, pay the exact price at the market, serve three tables, obey “Jacques a dit”, find out who is singing in the shower. What you listen to can also be read. The last chapter is a dictionary in your own colours: the words from A to Z and place by place, those that are still white, and a town of fourteen towers where one window lights up for each word you know.',
        'Entre deux scènes, vous jouez avec ce que vous venez d’apprendre : 109 exercices, tous corrigés. Vous remplissez le panier sous la dictée d’Inès, vous conduisez un taxi à l’oreille, vous payez le prix exact au marché, vous servez trois tables, vous obéissez à « Jacques a dit », vous cherchez qui chante sous la douche. Ce qui s’écoute peut aussi se lire. Le dernier chapitre est un dictionnaire à vos couleurs : les mots de A à Z et lieu par lieu, ceux qui sont encore blancs, et une ville de quatorze tours où une fenêtre s’allume pour chaque mot que vous connaissez.',
        'दो दृश्यों के बीच आप अभी-अभी सीखी बातों से खेलते हैं: 109 अभ्यास, सब सुधार के साथ। आप इनेस की बोली हुई सूची से टोकरी भरते हैं, सुनकर टैक्सी चलाते हैं, बाज़ार में ठीक-ठीक पैसे देते हैं, तीन मेज़ों पर परोसते हैं, « Jacques a dit » का कहा मानते हैं, और पता लगाते हैं कि नहाते हुए कौन गा रहा है। जो सुनना है, उसे पढ़ा भी जा सकता है। आख़िरी अध्याय आपके अपने रंगों वाला शब्दकोश है: A से Z तक और जगह-जगह के हिसाब से सारे शब्द, वे जो अभी भी सफ़ेद हैं, और चौदह मीनारों वाला एक शहर जहाँ आपके जाने हर शब्द के लिए एक खिड़की जल उठती है।',
        'ਦੋ ਦ੍ਰਿਸ਼ਾਂ ਦੇ ਵਿਚਕਾਰ ਤੁਸੀਂ ਹੁਣੇ-ਹੁਣੇ ਸਿੱਖੀਆਂ ਗੱਲਾਂ ਨਾਲ ਖੇਡਦੇ ਹੋ: 109 ਅਭਿਆਸ, ਸਾਰੇ ਸੁਧਾਰ ਸਮੇਤ। ਤੁਸੀਂ ਇਨੇਸ ਦੀ ਬੋਲੀ ਹੋਈ ਸੂਚੀ ਨਾਲ ਟੋਕਰੀ ਭਰਦੇ ਹੋ, ਸੁਣ ਕੇ ਟੈਕਸੀ ਚਲਾਉਂਦੇ ਹੋ, ਬਜ਼ਾਰ ਵਿੱਚ ਪੂਰੇ-ਪੂਰੇ ਪੈਸੇ ਦਿੰਦੇ ਹੋ, ਤਿੰਨ ਮੇਜ਼ਾਂ ਉੱਤੇ ਪਰੋਸਦੇ ਹੋ, « Jacques a dit » ਦਾ ਕਿਹਾ ਮੰਨਦੇ ਹੋ, ਅਤੇ ਪਤਾ ਲਾਉਂਦੇ ਹੋ ਕਿ ਨਹਾਉਂਦੇ ਹੋਏ ਕੌਣ ਗਾ ਰਿਹਾ ਹੈ। ਜੋ ਸੁਣਨਾ ਹੈ, ਉਹ ਪੜ੍ਹਿਆ ਵੀ ਜਾ ਸਕਦਾ ਹੈ। ਆਖ਼ਰੀ ਅਧਿਆਇ ਤੁਹਾਡੇ ਆਪਣੇ ਰੰਗਾਂ ਵਾਲਾ ਸ਼ਬਦਕੋਸ਼ ਹੈ: A ਤੋਂ Z ਤੱਕ ਅਤੇ ਥਾਂ-ਥਾਂ ਦੇ ਹਿਸਾਬ ਨਾਲ ਸਾਰੇ ਸ਼ਬਦ, ਉਹ ਜੋ ਅਜੇ ਵੀ ਚਿੱਟੇ ਹਨ, ਅਤੇ ਚੌਦਾਂ ਬੁਰਜਾਂ ਵਾਲਾ ਇੱਕ ਸ਼ਹਿਰ ਜਿੱਥੇ ਤੁਹਾਡੇ ਜਾਣੇ ਹਰ ਸ਼ਬਦ ਲਈ ਇੱਕ ਖਿੜਕੀ ਜਗ ਪੈਂਦੀ ਹੈ।',
      ],
    ],
    parts: [
      {
        name: ['Morning at home', 'Le matin à la maison', 'घर में सुबह', 'ਘਰ ਵਿੱਚ ਸਵੇਰ'],
        what: ['The house from the attic to the cellar, breakfast and the kitchen, the body and the bathroom, clothes and colours; say hello, and say where things are.', 'La maison du grenier à la cave, le petit déjeuner et la cuisine, le corps et la salle de bains, les vêtements et les couleurs ; dire bonjour, et dire où sont les choses.', 'अटारी से तहख़ाने तक घर, नाश्ता और रसोई, शरीर और स्नानघर, कपड़े और रंग; नमस्ते कहना, और बताना कि चीज़ें कहाँ हैं।', 'ਚੁਬਾਰੇ ਤੋਂ ਤਹਿਖ਼ਾਨੇ ਤੱਕ ਘਰ, ਨਾਸ਼ਤਾ ਅਤੇ ਰਸੋਈ, ਸਰੀਰ ਅਤੇ ਗੁਸਲਖ਼ਾਨਾ, ਕੱਪੜੇ ਅਤੇ ਰੰਗ; ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ ਕਹਿਣਾ, ਅਤੇ ਦੱਸਣਾ ਕਿ ਚੀਜ਼ਾਂ ਕਿੱਥੇ ਹਨ।'],
      },
      {
        name: ['Out of the door', 'On sort', 'घर से बाहर', 'ਘਰੋਂ ਬਾਹਰ'],
        what: ['The neighbours, the family and their moods, the street and the way to the post office, the market, its prices and its numbers, the classroom and the office.', 'Les voisins, la famille et leurs humeurs, la rue et le chemin de la poste, le marché, ses prix et ses nombres, la classe et le bureau.', 'पड़ोसी, परिवार और उनके मिज़ाज, सड़क और डाकघर का रास्ता, बाज़ार, उसके दाम और उसकी गिनती, कक्षा और दफ़्तर।', 'ਗੁਆਂਢੀ, ਪਰਿਵਾਰ ਅਤੇ ਉਨ੍ਹਾਂ ਦੇ ਮਿਜ਼ਾਜ, ਸੜਕ ਅਤੇ ਡਾਕਖ਼ਾਨੇ ਦਾ ਰਾਹ, ਬਜ਼ਾਰ, ਉਸ ਦੇ ਭਾਅ ਅਤੇ ਉਸ ਦੀ ਗਿਣਤੀ, ਜਮਾਤ ਅਤੇ ਦਫ਼ਤਰ।'],
      },
      {
        name: ['From noon to train time', 'De midi à l’heure du train', 'दोपहर से ट्रेन के वक़्त तक', 'ਦੁਪਹਿਰ ਤੋਂ ਰੇਲਗੱਡੀ ਦੇ ਵੇਲੇ ਤੱਕ'],
        what: ['What hurts and what helps, a table outside a café and a menu, the station, the port, a suitcase and the map of France.', 'Où l’on a mal et ce qui soigne, une table en terrasse et une carte, la gare, le port, une valise et la carte de France.', 'कहाँ दर्द है और किससे आराम मिलता है, कैफ़े के बाहर एक मेज़ और एक मेन्यू, स्टेशन, बंदरगाह, एक सूटकेस और फ़्रांस का नक़्शा।', 'ਕਿੱਥੇ ਦਰਦ ਹੈ ਅਤੇ ਕਿਸ ਨਾਲ ਆਰਾਮ ਮਿਲਦਾ ਹੈ, ਕੈਫ਼ੇ ਦੇ ਬਾਹਰ ਇੱਕ ਮੇਜ਼ ਅਤੇ ਇੱਕ ਮੇਨੂ, ਸਟੇਸ਼ਨ, ਬੰਦਰਗਾਹ, ਇੱਕ ਸੂਟਕੇਸ ਅਤੇ ਫ਼ਰਾਂਸ ਦਾ ਨਕਸ਼ਾ।'],
      },
      {
        name: ['In the open air', 'Au grand air', 'खुली हवा में', 'ਖੁੱਲ੍ਹੀ ਹਵਾ ਵਿੱਚ'],
        what: ['The park, the farm, the forest and the animals of the merry-go-round; then a whole year on the same square: weather, days, months and sports.', 'Le parc, la ferme, la forêt et les animaux du manège ; puis toute une année sur la même place : le temps, les jours, les mois et les sports.', 'पार्क, खेत, जंगल और हिंडोले के जानवर; फिर उसी चौक पर पूरा एक साल: मौसम, दिन, महीने और खेल।', 'ਪਾਰਕ, ਖੇਤ, ਜੰਗਲ ਅਤੇ ਚੰਡੋਲ ਦੇ ਜਾਨਵਰ; ਫਿਰ ਉਸੇ ਚੌਕ ਉੱਤੇ ਪੂਰਾ ਇੱਕ ਸਾਲ: ਮੌਸਮ, ਦਿਨ, ਮਹੀਨੇ ਅਤੇ ਖੇਡਾਂ।'],
      },
      {
        name: ['Night falls', 'La nuit tombe', 'रात होती है', 'ਰਾਤ ਪੈਂਦੀ ਹੈ'],
        what: ['White lines on dark blue: the carnival, the concert, the sky, the words for asking questions, and the last thing in the town that still has no name.', 'Des lignes blanches sur du bleu nuit : le carnaval, le concert, le ciel, les mots pour poser des questions, et la dernière chose de la ville qui n’a pas encore de nom.', 'गहरे नीले पर सफ़ेद रेखाएँ: कार्निवल, संगीत, आसमान, सवाल पूछने के शब्द, और शहर की आख़िरी चीज़ जिसका अब तक कोई नाम नहीं।', 'ਗੂੜ੍ਹੇ ਨੀਲੇ ਉੱਤੇ ਚਿੱਟੀਆਂ ਲਕੀਰਾਂ: ਕਾਰਨੀਵਾਲ, ਸੰਗੀਤ, ਅਸਮਾਨ, ਸਵਾਲ ਪੁੱਛਣ ਦੇ ਸ਼ਬਦ, ਅਤੇ ਸ਼ਹਿਰ ਦੀ ਆਖ਼ਰੀ ਚੀਜ਼ ਜਿਸ ਦਾ ਅਜੇ ਤੱਕ ਕੋਈ ਨਾਂ ਨਹੀਂ।'],
      },
      {
        name: ['The dictionary', 'Le dictionnaire', 'शब्दकोश', 'ਸ਼ਬਦਕੋਸ਼'],
        what: ['All the words from A to Z and place by place, the endings that tell le from la, ten words drawn at random, and five ways of keeping them.', 'Tous les mots de A à Z et lieu par lieu, les terminaisons qui annoncent « le » ou « la », dix mots tirés au hasard, et cinq façons de les garder.', 'A से Z तक और जगह-जगह के हिसाब से सारे शब्द, वे अंत जो le और la में फ़र्क़ बताते हैं, यूँ ही चुने दस शब्द, और उन्हें याद रखने के पाँच तरीक़े।', 'A ਤੋਂ Z ਤੱਕ ਅਤੇ ਥਾਂ-ਥਾਂ ਦੇ ਹਿਸਾਬ ਨਾਲ ਸਾਰੇ ਸ਼ਬਦ, ਉਹ ਅੰਤ ਜੋ le ਅਤੇ la ਵਿੱਚ ਫ਼ਰਕ ਦੱਸਦੇ ਹਨ, ਐਵੇਂ ਚੁਣੇ ਦਸ ਸ਼ਬਦ, ਅਤੇ ਉਨ੍ਹਾਂ ਨੂੰ ਯਾਦ ਰੱਖਣ ਦੇ ਪੰਜ ਤਰੀਕੇ।'],
      },
    ],
    subjects: ['French vocabulary', 'First 1000 French words', 'French picture dictionary', 'French noun gender'],
  },
  'premier-jour': {
    title: {
      en: 'French for work: an interactive business French book',
      fr: 'Le français au travail : un livre interactif',
    },
    description: {
      en: 'Learn French for work: CV, job interview, emails, phone calls, meetings, small talk, pay. An interactive book with 87 exercises and 40 models to copy.',
      fr: 'Le français au travail : CV, entretien, mails, téléphone, réunions, machine à café, salaire. Un livre interactif, 87 exercices et 40 modèles à copier.',
    },
    level: ['A2 to B2', 'A2 à B2', 'A2 से B2', 'A2 ਤੋਂ B2'],
    text: [
      [
        'At work, knowing the words is not enough. You also need to know when to say vous, how to remind a customer without annoying them, and what “on verra” really means. In this book you follow Priya, who comes from Kochi, through a whole year in a French firm. Each chapter is a room of the building, with its season, its light, and people whom you end up knowing.',
        'Au travail, il ne suffit pas de connaître les mots. Il faut aussi savoir quand dire « vous », comment relancer un client sans l’agacer, et ce que « on verra » veut dire en réalité. Dans ce livre, vous suivez Priya, venue de Kochi, pendant toute une année dans une entreprise française. Chaque chapitre est une pièce de la maison, avec sa saison, sa lumière, et des gens que l’on finit par connaître.',
        'काम की जगह पर सिर्फ़ शब्द जानना काफ़ी नहीं होता। यह भी जानना पड़ता है कि vous कब कहना है, ग्राहक को नाराज़ किए बिना याद कैसे दिलाना है, और “on verra” का असली मतलब क्या है। इस किताब में आप कोच्चि से आई प्रिया के साथ एक फ़्रांसीसी कंपनी में पूरा एक साल बिताते हैं। हर अध्याय इमारत का एक कमरा है, जिसका अपना मौसम है, अपनी रोशनी है, और ऐसे लोग हैं जिन्हें आप धीरे-धीरे पहचानने लगते हैं।',
        'ਕੰਮ ਦੀ ਥਾਂ ਉੱਤੇ ਸਿਰਫ਼ ਸ਼ਬਦ ਜਾਣਨਾ ਕਾਫ਼ੀ ਨਹੀਂ ਹੁੰਦਾ। ਇਹ ਵੀ ਜਾਣਨਾ ਪੈਂਦਾ ਹੈ ਕਿ vous ਕਦੋਂ ਕਹਿਣਾ ਹੈ, ਗਾਹਕ ਨੂੰ ਨਾਰਾਜ਼ ਕੀਤੇ ਬਿਨਾਂ ਯਾਦ ਕਿਵੇਂ ਕਰਵਾਉਣਾ ਹੈ, ਅਤੇ “on verra” ਦਾ ਅਸਲੀ ਮਤਲਬ ਕੀ ਹੈ। ਇਸ ਕਿਤਾਬ ਵਿੱਚ ਤੁਸੀਂ ਕੋਚੀ ਤੋਂ ਆਈ ਪ੍ਰਿਆ ਦੇ ਨਾਲ ਇੱਕ ਫ਼ਰਾਂਸੀਸੀ ਕੰਪਨੀ ਵਿੱਚ ਪੂਰਾ ਇੱਕ ਸਾਲ ਬਿਤਾਉਂਦੇ ਹੋ। ਹਰ ਅਧਿਆਇ ਇਮਾਰਤ ਦਾ ਇੱਕ ਕਮਰਾ ਹੈ, ਜਿਸ ਦਾ ਆਪਣਾ ਮੌਸਮ ਹੈ, ਆਪਣੀ ਰੌਸ਼ਨੀ ਹੈ, ਅਤੇ ਅਜਿਹੇ ਲੋਕ ਹਨ ਜਿਨ੍ਹਾਂ ਨੂੰ ਤੁਸੀਂ ਹੌਲੀ-ਹੌਲੀ ਪਛਾਣਨ ਲੱਗਦੇ ਹੋ।',
      ],
      [
        'The papers are on the page, and you read them line by line: the advert, the CV, the letter, the email, the minutes of a meeting, the payslip. Then it is your turn: 87 exercises with their corrections, twelve games, and, in most chapters, a page where you write your own introduction, your own apology, your own request for a pay rise. The scenes and the useful sentences are read aloud.',
        'Les documents sont dans la page, et vous les lisez ligne par ligne : l’annonce, le CV, la lettre, le mail, le compte rendu, la fiche de paie. Puis c’est à vous : 87 exercices corrigés, douze jeux et, dans la plupart des chapitres, une page où vous écrivez votre présentation, vos excuses, votre demande d’augmentation. Les scènes et les phrases utiles sont lues à voix haute.',
        'दस्तावेज़ पन्ने पर ही हैं, और आप उन्हें एक-एक पंक्ति करके पढ़ते हैं: विज्ञापन, सीवी, चिट्ठी, ईमेल, मीटिंग का ब्योरा, तनख़्वाह की पर्ची। फिर आपकी बारी आती है: सुधार के साथ 87 अभ्यास, बारह खेल, और ज़्यादातर अध्यायों में एक पन्ना जहाँ आप अपना परिचय, अपनी माफ़ी या तनख़्वाह बढ़ाने की अपनी माँग ख़ुद लिखते हैं। दृश्य और काम के वाक्य बोलकर सुनाए जाते हैं।',
        'ਦਸਤਾਵੇਜ਼ ਪੰਨੇ ਉੱਤੇ ਹੀ ਹਨ, ਅਤੇ ਤੁਸੀਂ ਉਨ੍ਹਾਂ ਨੂੰ ਇੱਕ-ਇੱਕ ਸਤਰ ਕਰਕੇ ਪੜ੍ਹਦੇ ਹੋ: ਇਸ਼ਤਿਹਾਰ, ਸੀਵੀ, ਚਿੱਠੀ, ਈਮੇਲ, ਮੀਟਿੰਗ ਦਾ ਵੇਰਵਾ, ਤਨਖ਼ਾਹ ਦੀ ਪਰਚੀ। ਫਿਰ ਤੁਹਾਡੀ ਵਾਰੀ ਆਉਂਦੀ ਹੈ: ਸੁਧਾਰ ਸਮੇਤ 87 ਅਭਿਆਸ, ਬਾਰਾਂ ਖੇਡਾਂ, ਅਤੇ ਬਹੁਤੇ ਅਧਿਆਵਾਂ ਵਿੱਚ ਇੱਕ ਪੰਨਾ ਜਿੱਥੇ ਤੁਸੀਂ ਆਪਣੀ ਜਾਣ-ਪਛਾਣ, ਆਪਣੀ ਮਾਫ਼ੀ ਜਾਂ ਤਨਖ਼ਾਹ ਵਧਾਉਣ ਦੀ ਆਪਣੀ ਮੰਗ ਆਪ ਲਿਖਦੇ ਹੋ। ਦ੍ਰਿਸ਼ ਅਤੇ ਕੰਮ ਦੇ ਵਾਕ ਬੋਲ ਕੇ ਸੁਣਾਏ ਜਾਂਦੇ ਹਨ।',
      ],
      [
        'The last chapter is under the street, in the archives: ten drawers and forty models ready to copy, from “Je me permets de revenir vers vous” to the letter of resignation, with the words that change between France and Québec.',
        'Le dernier chapitre est sous la rue, aux archives : dix tiroirs et quarante modèles prêts à copier, de « Je me permets de revenir vers vous » à la lettre de démission, avec les mots qui changent entre la France et le Québec.',
        'आख़िरी अध्याय सड़क के नीचे, अभिलेख-कक्ष में है: दस दराज़ें और नक़ल के लिए तैयार चालीस नमूने, “Je me permets de revenir vers vous” से लेकर इस्तीफ़े की चिट्ठी तक, और वे शब्द जो फ़्रांस और क्यूबेक में अलग हैं।',
        'ਆਖ਼ਰੀ ਅਧਿਆਇ ਸੜਕ ਦੇ ਹੇਠਾਂ, ਪੁਰਾਣੇ ਕਾਗ਼ਜ਼ਾਂ ਦੇ ਕਮਰੇ ਵਿੱਚ ਹੈ: ਦਸ ਦਰਾਜ਼ ਅਤੇ ਨਕਲ ਲਈ ਤਿਆਰ ਚਾਲੀ ਨਮੂਨੇ, “Je me permets de revenir vers vous” ਤੋਂ ਲੈ ਕੇ ਅਸਤੀਫ਼ੇ ਦੀ ਚਿੱਠੀ ਤੱਕ, ਅਤੇ ਉਹ ਸ਼ਬਦ ਜੋ ਫ਼ਰਾਂਸ ਅਤੇ ਕਿਊਬੈਕ ਵਿੱਚ ਵੱਖਰੇ ਹਨ।',
      ],
    ],
    parts: [
      {
        name: ['Getting the job', 'Décrocher le poste', 'नौकरी पाना', 'ਨੌਕਰੀ ਲੈਣੀ'],
        what: ['Read an advert, write a CV and a letter, and answer the ten questions of an interview.', 'Lire une annonce, écrire un CV et une lettre, et répondre aux dix questions d’un entretien.', 'विज्ञापन पढ़ना, सीवी और चिट्ठी लिखना, और इंटरव्यू के दस सवालों के जवाब देना।', 'ਇਸ਼ਤਿਹਾਰ ਪੜ੍ਹਨਾ, ਸੀਵੀ ਅਤੇ ਚਿੱਠੀ ਲਿਖਣੀ, ਅਤੇ ਇੰਟਰਵਿਊ ਦੇ ਦਸ ਸਵਾਲਾਂ ਦੇ ਜਵਾਬ ਦੇਣੇ।'],
      },
      {
        name: ['The first weeks', 'Les premières semaines', 'पहले कुछ हफ़्ते', 'ਪਹਿਲੇ ਕੁਝ ਹਫ਼ਤੇ'],
        what: ['Introduce yourself, choose between tu and vous, write emails and answer the telephone.', 'Se présenter, choisir entre « tu » et « vous », écrire des mails et répondre au téléphone.', 'अपना परिचय देना, tu और vous में से चुनना, ईमेल लिखना और फ़ोन उठाना।', 'ਆਪਣੀ ਜਾਣ-ਪਛਾਣ ਦੇਣੀ, tu ਅਤੇ vous ਵਿੱਚੋਂ ਚੁਣਨਾ, ਈਮੇਲ ਲਿਖਣੀ ਅਤੇ ਫ਼ੋਨ ਚੁੱਕਣਾ।'],
      },
      {
        name: ['Working together', 'Travailler ensemble', 'साथ मिलकर काम करना', 'ਮਿਲ ਕੇ ਕੰਮ ਕਰਨਾ'],
        what: ['Speak in a meeting, disagree politely, explain a process and present figures.', 'Prendre la parole en réunion, exprimer un désaccord avec politesse, expliquer un procédé et présenter des chiffres.', 'मीटिंग में बोलना, विनम्रता से असहमति जताना, कोई प्रक्रिया समझाना और आँकड़े पेश करना।', 'ਮੀਟਿੰਗ ਵਿੱਚ ਬੋਲਣਾ, ਨਿਮਰਤਾ ਨਾਲ ਅਸਹਿਮਤੀ ਦੱਸਣੀ, ਕੋਈ ਪ੍ਰਕਿਰਿਆ ਸਮਝਾਉਣੀ ਅਤੇ ਅੰਕੜੇ ਪੇਸ਼ ਕਰਨੇ।'],
      },
      {
        name: ['Around the coffee machine', 'Autour de la machine à café', 'कॉफ़ी मशीन के पास', 'ਕੌਫ਼ੀ ਮਸ਼ੀਨ ਦੇ ਕੋਲ'],
        what: ['Small talk, office slang, invitations, and the questions nobody asks.', 'Parler de tout et de rien, comprendre l’argot du bureau, inviter, et savoir ce qui ne se demande pas.', 'हल्की-फुल्की बातचीत, दफ़्तर की बोलचाल, न्योता देना, और वे सवाल जो नहीं पूछे जाते।', 'ਹਲਕੀ-ਫੁਲਕੀ ਗੱਲਬਾਤ, ਦਫ਼ਤਰ ਦੀ ਬੋਲਚਾਲ, ਸੱਦਾ ਦੇਣਾ, ਅਤੇ ਉਹ ਸਵਾਲ ਜੋ ਪੁੱਛੇ ਨਹੀਂ ਜਾਂਦੇ।'],
      },
      {
        name: ['Good days and bad days', 'Les bons et les mauvais jours', 'अच्छे दिन और बुरे दिन', 'ਚੰਗੇ ਦਿਨ ਅਤੇ ਮਾੜੇ ਦਿਨ'],
        what: ['Own up to a mistake, say no, ask for help, for training or for a pay rise, and give a speech.', 'Reconnaître une erreur, dire non, demander de l’aide, une formation ou une augmentation, et faire un discours.', 'ग़लती मानना, मना करना, मदद, ट्रेनिंग या ज़्यादा तनख़्वाह माँगना, और भाषण देना।', 'ਗ਼ਲਤੀ ਮੰਨਣੀ, ਨਾਂਹ ਕਹਿਣੀ, ਮਦਦ, ਸਿਖਲਾਈ ਜਾਂ ਵੱਧ ਤਨਖ਼ਾਹ ਮੰਗਣੀ, ਅਤੇ ਭਾਸ਼ਣ ਦੇਣਾ।'],
      },
      {
        name: ['Forty models to copy', 'Quarante modèles à copier', 'नक़ल के लिए चालीस नमूने', 'ਨਕਲ ਲਈ ਚਾਲੀ ਨਮੂਨੇ'],
        what: ['Emails, calls, meetings, absences, resignation, with a glossary of France and Québec.', 'Mails, appels, réunions, absences, démission, avec un lexique France et Québec.', 'ईमेल, फ़ोन, मीटिंग, छुट्टी, इस्तीफ़ा, और साथ में फ़्रांस और क्यूबेक की शब्द-सूची।', 'ਈਮੇਲ, ਫ਼ੋਨ, ਮੀਟਿੰਗ, ਛੁੱਟੀ, ਅਸਤੀਫ਼ਾ, ਅਤੇ ਨਾਲ ਫ਼ਰਾਂਸ ਅਤੇ ਕਿਊਬੈਕ ਦੀ ਸ਼ਬਦ-ਸੂਚੀ।'],
      },
    ],
    subjects: ['French for work', 'Business French', 'French job interview', 'French emails'],
  },
  'a-table': {
    title: {
      en: 'Learn French with recipes: an interactive French cookbook',
      fr: 'Apprendre le français avec des recettes : livre interactif',
    },
    description: {
      en: 'Learn French by cooking: twelve real recipes from France, Africa, Québec and beyond, food vocabulary, table manners, audio and 93 exercises with answers.',
      fr: 'Apprenez le français en cuisine : douze vraies recettes de France, d’Afrique, du Québec et d’ailleurs, les mots de la table, l’audio et 93 exercices.',
    },
    level: ['A2 to B1', 'A2 à B1', 'A2 से B1', 'A2 ਤੋਂ B1'],
    text: [
      [
        'Odile kept a canteen on the quays of Le Havre. Guests who had no money paid with a recipe, and left a cloth for the big table. Today the notebook goes to Gabin, who is twenty-four and has never cooked anything but pasta. With Lou, the seven-year-old from next door, he calls or visits the twelve cooks, one after the other: a retired sailor in Dakar, a schoolteacher in Casablanca, a plumber in Québec, a couple from Grenoble who have been arguing about cheese for forty years. One year later, they all sit at the same table.',
        'Odile tenait une cantine sur les quais du Havre. Ceux qui n’avaient pas d’argent payaient avec une recette, et laissaient une nappe pour la grande table. Aujourd’hui, le cahier revient à Gabin, vingt-quatre ans, qui n’a jamais cuisiné que des pâtes. Avec Lou, sept ans, la petite voisine, il appelle ou va voir, l’un après l’autre, les douze auteurs des recettes : un ancien marin de Dakar, une institutrice de Casablanca, un plombier de Québec, un couple de Grenoble qui se dispute depuis quarante ans à propos du fromage. Un an plus tard, tout le monde est assis à la même table.',
        'ओदील ल आव्र के बंदरगाह पर एक कैंटीन चलाती थीं। जिन मेहमानों के पास पैसे नहीं होते थे, वे एक व्यंजन की विधि देकर हिसाब चुकाते थे, और बड़ी मेज़ के लिए एक मेज़पोश छोड़ जाते थे। आज वह कॉपी गाबैं को मिलती है, जो चौबीस साल का है और जिसने पास्ता के सिवा कभी कुछ नहीं पकाया। पड़ोस की सात साल की लू के साथ वह बारहों रसोइयों को बारी-बारी से फ़ोन करता है या उनसे मिलने जाता है: डकार का एक पुराना नाविक, कासाब्लांका की एक स्कूल टीचर, क्यूबेक का एक प्लंबर, और ग्रेनोबल का एक जोड़ा जो चालीस साल से पनीर पर झगड़ रहा है। एक साल बाद सब एक ही मेज़ पर बैठे हैं।',
        'ਓਦੀਲ ਲ ਆਵਰ ਦੀ ਬੰਦਰਗਾਹ ਉੱਤੇ ਇੱਕ ਕੰਟੀਨ ਚਲਾਉਂਦੀ ਸੀ। ਜਿਨ੍ਹਾਂ ਮਹਿਮਾਨਾਂ ਕੋਲ ਪੈਸੇ ਨਹੀਂ ਹੁੰਦੇ ਸਨ, ਉਹ ਇੱਕ ਪਕਵਾਨ ਦੀ ਵਿਧੀ ਦੇ ਕੇ ਹਿਸਾਬ ਚੁਕਾਉਂਦੇ ਸਨ, ਅਤੇ ਵੱਡੀ ਮੇਜ਼ ਲਈ ਇੱਕ ਮੇਜ਼ਪੋਸ਼ ਛੱਡ ਜਾਂਦੇ ਸਨ। ਅੱਜ ਉਹ ਕਾਪੀ ਗਾਬੈਂ ਨੂੰ ਮਿਲਦੀ ਹੈ, ਜੋ ਚੌਵੀ ਸਾਲ ਦਾ ਹੈ ਅਤੇ ਜਿਸ ਨੇ ਪਾਸਤੇ ਤੋਂ ਬਿਨਾਂ ਕਦੇ ਕੁਝ ਨਹੀਂ ਪਕਾਇਆ। ਗੁਆਂਢ ਦੀ ਸੱਤ ਸਾਲਾਂ ਦੀ ਲੂ ਦੇ ਨਾਲ ਉਹ ਬਾਰਾਂ ਰਸੋਈਆਂ ਨੂੰ ਵਾਰੋ-ਵਾਰੀ ਫ਼ੋਨ ਕਰਦਾ ਹੈ ਜਾਂ ਉਨ੍ਹਾਂ ਨੂੰ ਮਿਲਣ ਜਾਂਦਾ ਹੈ: ਡਕਾਰ ਦਾ ਇੱਕ ਪੁਰਾਣਾ ਮਲਾਹ, ਕਾਸਾਬਲਾਂਕਾ ਦੀ ਇੱਕ ਸਕੂਲ ਅਧਿਆਪਕਾ, ਕਿਊਬੈਕ ਦਾ ਇੱਕ ਪਲੰਬਰ, ਅਤੇ ਗ੍ਰੇਨੋਬਲ ਦਾ ਇੱਕ ਜੋੜਾ ਜੋ ਚਾਲੀ ਸਾਲਾਂ ਤੋਂ ਪਨੀਰ ਉੱਤੇ ਝਗੜ ਰਿਹਾ ਹੈ। ਇੱਕ ਸਾਲ ਬਾਅਦ ਸਾਰੇ ਇੱਕੋ ਮੇਜ਼ ਉੱਤੇ ਬੈਠੇ ਹਨ।',
      ],
      [
        'The recipes are real, with quantities for two, four or eight, times, temperatures and advice on allergies and safety. The French arrives when you need it: du, de la, des in front of the flour, the imperative at the stove, en at the market, il faut in Casablanca, jusqu’à ce que while the gratin turns golden. Grammar is explained in English, in half a page.',
        'Les recettes sont vraies, avec les quantités pour deux, quatre ou huit personnes, les temps, les températures, les allergies et la sécurité. Le français arrive au moment où l’on en a besoin : « du, de la, des » devant la farine, l’impératif devant les casseroles, « en » au marché, « il faut » à Casablanca, « jusqu’à ce que » pendant que le gratin dore. La grammaire est expliquée en anglais, en une demi-page.',
        'विधियाँ असली हैं: दो, चार या आठ लोगों के लिए मात्राएँ, समय, तापमान, और एलर्जी व सुरक्षा की सलाह। फ़्रेंच ठीक तब आती है जब उसकी ज़रूरत होती है: आटे के सामने du, de la, des, चूल्हे के पास आज्ञार्थक, बाज़ार में en, कासाब्लांका में il faut, और जब ग्रातैं सुनहरा हो रहा हो तब jusqu’à ce que। व्याकरण अंग्रेज़ी में समझाया गया है, आधे पन्ने में।',
        'ਵਿਧੀਆਂ ਅਸਲੀ ਹਨ: ਦੋ, ਚਾਰ ਜਾਂ ਅੱਠ ਲੋਕਾਂ ਲਈ ਮਾਤਰਾਵਾਂ, ਸਮਾਂ, ਤਾਪਮਾਨ, ਅਤੇ ਐਲਰਜੀ ਤੇ ਸੁਰੱਖਿਆ ਦੀ ਸਲਾਹ। ਫ਼ਰਾਂਸੀਸੀ ਠੀਕ ਉਦੋਂ ਆਉਂਦੀ ਹੈ ਜਦੋਂ ਉਸ ਦੀ ਲੋੜ ਹੁੰਦੀ ਹੈ: ਆਟੇ ਦੇ ਸਾਹਮਣੇ du, de la, des, ਚੁੱਲ੍ਹੇ ਕੋਲ ਹੁਕਮੀ ਰੂਪ, ਬਜ਼ਾਰ ਵਿੱਚ en, ਕਾਸਾਬਲਾਂਕਾ ਵਿੱਚ il faut, ਅਤੇ ਜਦੋਂ ਗ੍ਰਾਤੈਂ ਸੁਨਹਿਰਾ ਹੋ ਰਿਹਾ ਹੋਵੇ ਉਦੋਂ jusqu’à ce que। ਵਿਆਕਰਨ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਸਮਝਾਇਆ ਗਿਆ ਹੈ, ਅੱਧੇ ਪੰਨੇ ਵਿੱਚ।',
      ],
      [
        'There are 93 exercises with their corrections. For each recipe, one is a dish to cook: the cook speaks, and you choose, count, and stop the pan at the right moment. Another takes place at table: lay it, seat the guests, serve a customer, pay the bill, or turn down a third helping without hurting anybody. The useful lines are read aloud, and each cook has a voice. The pictures were drawn for this book, most of them seen from above, as one sees a table when one is hungry.',
        'Il y a 93 exercices corrigés. Pour chaque recette, l’un d’eux est un plat à cuisiner : on vous parle, et vous choisissez, vous comptez, vous arrêtez la cuisson au bon moment. Un autre se passe à table : il faut la mettre, placer les invités, servir un client, payer l’addition, ou refuser une troisième assiette sans vexer personne. Les phrases utiles sont lues à voix haute, et chaque personnage a sa voix. Les dessins ont été faits pour ce livre, presque tous vus d’en haut, comme on voit une table quand on a faim.',
        'सुधार के साथ 93 अभ्यास हैं। हर विधि के साथ एक अभ्यास पकवान बनाने का है: रसोइया बोलता है, और आप चुनते हैं, गिनते हैं, और सही पल पर आँच रोक देते हैं। दूसरा मेज़ पर होता है: मेज़ सजाना, मेहमानों को बिठाना, ग्राहक को परोसना, बिल चुकाना, या किसी का दिल दुखाए बिना तीसरी बार लेने से मना करना। काम के वाक्य बोलकर सुनाए जाते हैं, और हर रसोइए की अपनी आवाज़ है। तस्वीरें इसी किताब के लिए बनाई गई हैं, ज़्यादातर ऊपर से देखी हुई, जैसे भूख लगने पर मेज़ दिखती है।',
        'ਸੁਧਾਰ ਸਮੇਤ 93 ਅਭਿਆਸ ਹਨ। ਹਰ ਵਿਧੀ ਦੇ ਨਾਲ ਇੱਕ ਅਭਿਆਸ ਪਕਵਾਨ ਬਣਾਉਣ ਦਾ ਹੈ: ਰਸੋਈਆ ਬੋਲਦਾ ਹੈ, ਅਤੇ ਤੁਸੀਂ ਚੁਣਦੇ ਹੋ, ਗਿਣਦੇ ਹੋ, ਅਤੇ ਸਹੀ ਪਲ ਉੱਤੇ ਅੱਗ ਬੰਦ ਕਰ ਦਿੰਦੇ ਹੋ। ਦੂਜਾ ਮੇਜ਼ ਉੱਤੇ ਹੁੰਦਾ ਹੈ: ਮੇਜ਼ ਸਜਾਉਣੀ, ਮਹਿਮਾਨਾਂ ਨੂੰ ਬਿਠਾਉਣਾ, ਗਾਹਕ ਨੂੰ ਪਰੋਸਣਾ, ਬਿੱਲ ਚੁਕਾਉਣਾ, ਜਾਂ ਕਿਸੇ ਦਾ ਦਿਲ ਦੁਖਾਏ ਬਿਨਾਂ ਤੀਜੀ ਵਾਰ ਲੈਣ ਤੋਂ ਨਾਂਹ ਕਰਨੀ। ਕੰਮ ਦੇ ਵਾਕ ਬੋਲ ਕੇ ਸੁਣਾਏ ਜਾਂਦੇ ਹਨ, ਅਤੇ ਹਰ ਰਸੋਈਏ ਦੀ ਆਪਣੀ ਆਵਾਜ਼ ਹੈ। ਤਸਵੀਰਾਂ ਇਸੇ ਕਿਤਾਬ ਲਈ ਬਣਾਈਆਂ ਗਈਆਂ ਹਨ, ਬਹੁਤੀਆਂ ਉੱਪਰੋਂ ਵੇਖੀਆਂ ਹੋਈਆਂ, ਜਿਵੇਂ ਭੁੱਖ ਲੱਗਣ ਉੱਤੇ ਮੇਜ਼ ਦਿਸਦੀ ਹੈ।',
      ],
    ],
    parts: [
      {
        name: ['Winter and spring: from Brittany to Dakar', 'Hiver et printemps : de la Bretagne à Dakar', 'सर्दी और बसंत: ब्रिटनी से डकार तक', 'ਸਰਦੀ ਅਤੇ ਬਸੰਤ: ਬ੍ਰਿਟਨੀ ਤੋਂ ਡਕਾਰ ਤੱਕ'],
        what: ['Crêpes, onion soup, alloco and chicken yassa: quantities, the verbs of cooking, trop and assez, the day before and the day after.', 'Les crêpes, la soupe à l’oignon, l’alloco et le poulet yassa : les quantités, les verbes de la cuisine, « trop » et « assez », la veille et le lendemain.', 'क्रेप, प्याज़ का सूप, आलोको और चिकन यासा: मात्राएँ, पकाने की क्रियाएँ, trop और assez, एक दिन पहले और एक दिन बाद।', 'ਕਰੇਪ, ਪਿਆਜ਼ ਦਾ ਸੂਪ, ਆਲੋਕੋ ਅਤੇ ਚਿਕਨ ਯਾਸਾ: ਮਾਤਰਾਵਾਂ, ਪਕਾਉਣ ਦੀਆਂ ਕਿਰਿਆਵਾਂ, trop ਅਤੇ assez, ਇੱਕ ਦਿਨ ਪਹਿਲਾਂ ਅਤੇ ਇੱਕ ਦਿਨ ਬਾਅਦ।'],
      },
      {
        name: ['Summer: from Casablanca to Guadeloupe', 'L’été : de Casablanca à la Guadeloupe', 'गर्मी: कासाब्लांका से ग्वादलूप तक', 'ਗਰਮੀ: ਕਾਸਾਬਲਾਂਕਾ ਤੋਂ ਗੁਆਡਲੂਪ ਤੱਕ'],
        what: ['Couscous, ratatouille and colombo: what is missing and what is left, shopping at the market, naming tastes and spices.', 'Le couscous, la ratatouille et le colombo : ce qui manque et ce qui reste, faire son marché, nommer les goûts et les épices.', 'कूसकूस, रातातूई और कोलोंबो: क्या कम है और क्या बचा है, बाज़ार से ख़रीदारी, स्वाद और मसालों के नाम।', 'ਕੂਸਕੂਸ, ਰਾਤਾਤੂਈ ਅਤੇ ਕੋਲੋਂਬੋ: ਕੀ ਘੱਟ ਹੈ ਅਤੇ ਕੀ ਬਚਿਆ ਹੈ, ਬਜ਼ਾਰ ਤੋਂ ਖ਼ਰੀਦਦਾਰੀ, ਸੁਆਦ ਅਤੇ ਮਸਾਲਿਆਂ ਦੇ ਨਾਂ।'],
      },
      {
        name: ['Autumn: Grenoble and Liège', 'L’automne : Grenoble et Liège', 'पतझड़: ग्रेनोबल और लिएज', 'ਪਤਝੜ: ਗ੍ਰੇਨੋਬਲ ਅਤੇ ਲੀਏਜ'],
        what: ['Gratin dauphinois and waffles: tell a recipe in order, disagree at table, order and pay, count as people do in Belgium.', 'Le gratin dauphinois et les gaufres : raconter dans l’ordre, ne pas être d’accord à table, commander et payer, compter comme en Belgique.', 'ग्रातैं दोफ़िनुआ और वॉफ़ल: विधि क्रम से बताना, खाने की मेज़ पर असहमत होना, ऑर्डर देना और पैसे चुकाना, बेल्जियम की तरह गिनना।', 'ਗ੍ਰਾਤੈਂ ਦੋਫ਼ਿਨੁਆ ਅਤੇ ਵੈਫ਼ਲ: ਵਿਧੀ ਤਰਤੀਬ ਨਾਲ ਦੱਸਣੀ, ਖਾਣੇ ਦੀ ਮੇਜ਼ ਉੱਤੇ ਅਸਹਿਮਤ ਹੋਣਾ, ਆਰਡਰ ਦੇਣਾ ਅਤੇ ਪੈਸੇ ਚੁਕਾਉਣੇ, ਬੈਲਜੀਅਮ ਵਾਂਗ ਗਿਣਨਾ।'],
      },
      {
        name: ['The feasts: Québec, Fribourg, Le Havre', 'Les fêtes : Québec, Fribourg, Le Havre', 'दावतें: क्यूबेक, फ़्रीबूर, ल आव्र', 'ਦਾਅਵਤਾਂ: ਕਿਊਬੈਕ, ਫ਼ਰੀਬੂਰ, ਲ ਆਵਰ'],
        what: ['Tourtière, fondue and tarte Tatin: the names of meals on both sides of the ocean, table manners, how to invite, toast and thank.', 'La tourtière, la fondue et la tarte Tatin : le nom des repas des deux côtés de l’océan, les règles d’une table, inviter, trinquer et remercier.', 'तूर्तियेर, फ़ोंड्यू और तार्त तातैं: महासागर के दोनों ओर खाने के वक़्तों के नाम, मेज़ के क़ायदे, न्योता देना, जाम टकराना और शुक्रिया कहना।', 'ਤੂਰਤੀਏਰ, ਫ਼ੋਂਡਿਊ ਅਤੇ ਤਾਰਤ ਤਾਤੈਂ: ਮਹਾਂਸਾਗਰ ਦੇ ਦੋਵੇਂ ਪਾਸੇ ਖਾਣੇ ਦੇ ਵੇਲਿਆਂ ਦੇ ਨਾਂ, ਮੇਜ਼ ਦੇ ਕਾਇਦੇ, ਸੱਦਾ ਦੇਣਾ, ਜਾਮ ਟਕਰਾਉਣਾ ਅਤੇ ਧੰਨਵਾਦ ਕਰਨਾ।'],
      },
      {
        name: ['The pantry', 'L’office', 'भंडार', 'ਭੰਡਾਰ'],
        what: ['Cups and grams, the oven in °C and °F, tools and ways of cutting, a menu to read, a table at the restaurant, and the twelve recipes on cards.', 'Les tasses et les grammes, le four en °C et en °F, les ustensiles et les façons de couper, une carte à lire, une table au restaurant et les douze recettes sur des fiches.', 'कप और ग्राम, °C और °F में ओवन, बर्तन और काटने के तरीक़े, पढ़ने के लिए एक मेन्यू, रेस्तराँ की एक मेज़, और बारहों विधियाँ कार्ड पर।', 'ਕੱਪ ਅਤੇ ਗ੍ਰਾਮ, °C ਅਤੇ °F ਵਿੱਚ ਓਵਨ, ਭਾਂਡੇ ਅਤੇ ਕੱਟਣ ਦੇ ਤਰੀਕੇ, ਪੜ੍ਹਨ ਲਈ ਇੱਕ ਮੇਨੂ, ਰੈਸਟੋਰੈਂਟ ਦੀ ਇੱਕ ਮੇਜ਼, ਅਤੇ ਬਾਰਾਂ ਵਿਧੀਆਂ ਕਾਰਡਾਂ ਉੱਤੇ।'],
      },
    ],
    subjects: ['French food vocabulary', 'French recipes', 'French table manners', 'French at the restaurant'],
  },
  'code-de-la-grammaire': {
    title: {
      en: 'Special French grammar points: an interactive book, A2 to B2',
      fr: 'Points de grammaire spéciaux : livre interactif A2 à B2',
    },
    description: {
      en: 'C’est or il est, y and en, past participles, the subjunctive: 75 French grammar rules in an illustrated interactive book, with 113 exercises and games.',
      fr: 'C’est ou il est, y et en, participe passé, subjonctif : 75 règles de grammaire dans un livre interactif illustré, avec 113 exercices et jeux.',
    },
    level: ['A2 to B2', 'A2 à B2', 'A2 से B2', 'A2 ਤੋਂ B2'],
    text: [
      [
        'In France, nobody drives before learning le code: a book of road signs, then forty questions. French grammar has its dangerous bends too, and learners skid on them whatever their level. This book takes them one by one, on a day’s drive to the sea. A triangle warns, a red ring forbids, a blue disc obliges, and a yellow plate shows what people really say when nobody is correcting them.',
        'En France, on ne conduit pas avant d’avoir appris le code : un livre de panneaux, puis quarante questions. La grammaire française a, elle aussi, ses virages dangereux, et l’on y dérape à tous les niveaux. Ce livre les prend un par un, le temps d’une journée de route vers la mer. Un triangle prévient, un cercle rouge interdit, un disque bleu oblige, et une plaque jaune montre ce que les gens disent vraiment quand personne ne les corrige.',
        'फ़्रांस में le code सीखे बिना कोई गाड़ी नहीं चलाता: सड़क-चिह्नों की एक किताब, फिर चालीस सवाल। फ़्रेंच व्याकरण के भी अपने ख़तरनाक मोड़ हैं, और हर स्तर के सीखने वाले वहाँ फिसलते हैं। यह किताब समुद्र तक एक दिन के सफ़र में उन्हें एक-एक करके पार कराती है। तिकोना चिह्न सावधान करता है, लाल घेरा मना करता है, नीला गोला बताता है कि क्या ज़रूरी है, और पीली पट्टी दिखाती है कि लोग असल में कैसे बोलते हैं।',
        'ਫ਼ਰਾਂਸ ਵਿੱਚ le code ਸਿੱਖੇ ਬਿਨਾਂ ਕੋਈ ਗੱਡੀ ਨਹੀਂ ਚਲਾਉਂਦਾ: ਸੜਕ-ਚਿੰਨ੍ਹਾਂ ਦੀ ਇੱਕ ਕਿਤਾਬ, ਫਿਰ ਚਾਲੀ ਸਵਾਲ। ਫ਼ਰਾਂਸੀਸੀ ਵਿਆਕਰਨ ਦੇ ਵੀ ਆਪਣੇ ਖ਼ਤਰਨਾਕ ਮੋੜ ਹਨ, ਅਤੇ ਹਰ ਪੱਧਰ ਦੇ ਸਿੱਖਣ ਵਾਲੇ ਉੱਥੇ ਤਿਲਕਦੇ ਹਨ। ਇਹ ਕਿਤਾਬ ਸਮੁੰਦਰ ਤੱਕ ਇੱਕ ਦਿਨ ਦੇ ਸਫ਼ਰ ਵਿੱਚ ਉਨ੍ਹਾਂ ਨੂੰ ਇੱਕ-ਇੱਕ ਕਰਕੇ ਪਾਰ ਕਰਵਾਉਂਦੀ ਹੈ। ਤਿਕੋਣਾ ਚਿੰਨ੍ਹ ਸਾਵਧਾਨ ਕਰਦਾ ਹੈ, ਲਾਲ ਘੇਰਾ ਮਨ੍ਹਾ ਕਰਦਾ ਹੈ, ਨੀਲਾ ਗੋਲਾ ਦੱਸਦਾ ਹੈ ਕਿ ਕੀ ਜ਼ਰੂਰੀ ਹੈ, ਅਤੇ ਪੀਲੀ ਪੱਟੀ ਵਿਖਾਉਂਦੀ ਹੈ ਕਿ ਲੋਕ ਅਸਲ ਵਿੱਚ ਕਿਵੇਂ ਬੋਲਦੇ ਹਨ।',
      ],
      [
        'Each article faces its exercise, and each mistake is crossed out next to the right sentence. You travel with Solange, who has taught driving for thirty years, with Nils, who translates from English, with Inès, who talks as she texts, and with Farid, who thinks of lunch. When you doubt, months later, you open the book at the last pages: the whole code is there, one line for each rule.',
        'Chaque article fait face à son exercice, et chaque faute est barrée à côté de la bonne phrase. Vous voyagez avec Solange, monitrice depuis trente ans, avec Nils, qui traduit de l’anglais, avec Inès, qui parle comme elle écrit ses messages, et avec Farid, qui pense au déjeuner. Et quand un doute revient, des mois plus tard, vous ouvrez les dernières pages : tout le code y est, une ligne par règle.',
        'हर नियम के सामने उसका अभ्यास है, और हर ग़लती सही वाक्य के बग़ल में काट दी गई है। आपके हमसफ़र हैं सोलाँज, जो तीस साल से गाड़ी चलाना सिखाती है, निल्स, जो अंग्रेज़ी से अनुवाद करता है, इनेस, जो वैसे ही बोलती है जैसे मैसेज लिखती है, और फ़रीद, जिसे दोपहर के खाने की फ़िक्र है। महीनों बाद कोई शक हो, तो आख़िरी पन्ने खोलिए: पूरा कोड वहीं है, हर नियम एक पंक्ति में।',
        'ਹਰ ਨਿਯਮ ਦੇ ਸਾਹਮਣੇ ਉਸ ਦਾ ਅਭਿਆਸ ਹੈ, ਅਤੇ ਹਰ ਗ਼ਲਤੀ ਸਹੀ ਵਾਕ ਦੇ ਕੋਲ ਕੱਟੀ ਹੋਈ ਹੈ। ਤੁਹਾਡੇ ਹਮਸਫ਼ਰ ਹਨ ਸੋਲਾਂਜ, ਜੋ ਤੀਹ ਸਾਲਾਂ ਤੋਂ ਗੱਡੀ ਚਲਾਉਣੀ ਸਿਖਾਉਂਦੀ ਹੈ, ਨਿਲਸ, ਜੋ ਅੰਗਰੇਜ਼ੀ ਤੋਂ ਅਨੁਵਾਦ ਕਰਦਾ ਹੈ, ਇਨੇਸ, ਜੋ ਉਵੇਂ ਹੀ ਬੋਲਦੀ ਹੈ ਜਿਵੇਂ ਮੈਸੇਜ ਲਿਖਦੀ ਹੈ, ਅਤੇ ਫ਼ਰੀਦ, ਜਿਸ ਨੂੰ ਦੁਪਹਿਰ ਦੇ ਖਾਣੇ ਦੀ ਫ਼ਿਕਰ ਹੈ। ਮਹੀਨਿਆਂ ਬਾਅਦ ਕੋਈ ਸ਼ੱਕ ਹੋਵੇ, ਤਾਂ ਆਖ਼ਰੀ ਪੰਨੇ ਖੋਲ੍ਹੋ: ਪੂਰਾ ਕੋਡ ਉੱਥੇ ਹੀ ਹੈ, ਹਰ ਨਿਯਮ ਇੱਕ ਲਾਈਨ ਵਿੱਚ।',
      ],
    ],
    parts: [
      {
        name: ['The small words', 'Les petits mots', 'छोटे शब्द', 'ਛੋਟੇ ਸ਼ਬਦ'],
        what: [
          'C’est or il est, un, le, du or de, le or lui, y and en: the words that English does not have, or has only once.',
          'C’est ou il est, un, le, du ou de, le ou lui, y et en : les mots que l’anglais n’a pas, ou n’a qu’une fois.',
          'c’est या il est, un, le, du या de, le या lui, y और en: वे शब्द जो अंग्रेज़ी में हैं ही नहीं, या बस एक ही हैं।',
          'c’est ਜਾਂ il est, un, le, du ਜਾਂ de, le ਜਾਂ lui, y ਅਤੇ en: ਉਹ ਸ਼ਬਦ ਜੋ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਹਨ ਹੀ ਨਹੀਂ, ਜਾਂ ਬੱਸ ਇੱਕ ਹੀ ਹਨ।',
        ],
      },
      {
        name: ['Links, time and places', 'Les liens, le temps, les lieux', 'जोड़, समय और जगहें', 'ਜੋੜ, ਸਮਾਂ ਅਤੇ ਥਾਵਾਂ'],
        what: [
          'Qui, que, où and dont, then depuis, pendant, il y a and dans, then à Lyon, en France, au Canada and chez le dentiste.',
          'Qui, que, où et dont, puis depuis, pendant, il y a et dans, puis à Lyon, en France, au Canada et chez le dentiste.',
          'qui, que, où और dont, फिर depuis, pendant, il y a और dans, फिर à Lyon, en France, au Canada और chez le dentiste।',
          'qui, que, où ਅਤੇ dont, ਫਿਰ depuis, pendant, il y a ਅਤੇ dans, ਫਿਰ à Lyon, en France, au Canada ਅਤੇ chez le dentiste।',
        ],
      },
      {
        name: ['The verb and its endings', 'Le verbe et ses accords', 'क्रिया और उसका मेल', 'ਕਿਰਿਆ ਅਤੇ ਉਸ ਦਾ ਮੇਲ'],
        what: [
          'The past participle and its agreement, ne… pas, plus, jamais and personne, and when the subjunctive is really needed.',
          'Le participe passé et son accord, ne… pas, plus, jamais et personne, et les cas où il faut vraiment le subjonctif.',
          'भूतकालिक कृदंत और उसका मेल, ne… pas, plus, jamais और personne, और सब्जंक्टिव की सचमुच ज़रूरत कब होती है।',
          'ਭੂਤਕਾਲੀ ਕਿਰਦੰਤ ਅਤੇ ਉਸ ਦਾ ਮੇਲ, ne… pas, plus, jamais ਅਤੇ personne, ਅਤੇ ਸਬਜੰਕਟਿਵ ਦੀ ਸੱਚਮੁੱਚ ਲੋੜ ਕਦੋਂ ਹੁੰਦੀ ਹੈ।',
        ],
      },
      {
        name: ['Describe, report, suppose, compare', 'Décrire, rapporter, supposer, comparer', 'वर्णन, दूसरों की बात, कल्पना, तुलना', 'ਵਰਣਨ, ਦੂਜਿਆਂ ਦੀ ਗੱਲ, ਕਲਪਨਾ, ਤੁਲਨਾ'],
        what: [
          'Bon or bien, un grand homme or un homme grand, what somebody said, si without the conditional, and the best beach in the country.',
          'Bon ou bien, un grand homme ou un homme grand, ce que quelqu’un a dit, si sans conditionnel, et la plus belle plage du pays.',
          'bon या bien, un grand homme या un homme grand, किसी ने क्या कहा, si के बाद कंडीशनल नहीं, और देश का सबसे सुंदर समुद्र-तट।',
          'bon ਜਾਂ bien, un grand homme ਜਾਂ un homme grand, ਕਿਸੇ ਨੇ ਕੀ ਕਿਹਾ, si ਤੋਂ ਬਾਅਦ ਕੰਡੀਸ਼ਨਲ ਨਹੀਂ, ਅਤੇ ਦੇਸ਼ ਦਾ ਸਭ ਤੋਂ ਸੋਹਣਾ ਸਮੁੰਦਰੀ ਕੰਢਾ।',
        ],
      },
      {
        name: ['The exam and the whole code', 'L’examen et tout le code', 'इम्तिहान और पूरा कोड', 'ਇਮਤਿਹਾਨ ਅਤੇ ਪੂਰਾ ਕੋਡ'],
        what: [
          'Forty questions in the lighthouse, with or without the clock. Each mistake sends you back to its article, and thirty-five right answers win the licence.',
          'Quarante questions dans le phare, avec ou sans chronomètre. Chaque erreur renvoie à son article, et trente-cinq bonnes réponses donnent le permis.',
          'लाइटहाउस में चालीस सवाल, घड़ी के साथ या उसके बिना। हर ग़लती आपको उसके नियम तक वापस ले जाती है, और पैंतीस सही जवाबों पर लाइसेंस मिलता है।',
          'ਲਾਈਟਹਾਊਸ ਵਿੱਚ ਚਾਲੀ ਸਵਾਲ, ਘੜੀ ਨਾਲ ਜਾਂ ਉਸ ਤੋਂ ਬਿਨਾਂ। ਹਰ ਗ਼ਲਤੀ ਤੁਹਾਨੂੰ ਉਸ ਦੇ ਨਿਯਮ ਤੱਕ ਵਾਪਸ ਲੈ ਜਾਂਦੀ ਹੈ, ਅਤੇ ਪੈਂਤੀ ਸਹੀ ਜਵਾਬਾਂ ਉੱਤੇ ਲਾਇਸੈਂਸ ਮਿਲਦਾ ਹੈ।',
        ],
      },
    ],
    subjects: ['French grammar', 'French grammar rules', 'French prepositions and pronouns'],
  },
  'toutes-les-nuances': {
    title: {
      en: 'French synonyms: an interactive book of 350 words',
      fr: 'Synonymes français : 350 nuances en livre interactif',
    },
    description: {
      en: '350 French synonyms sorted by strength and register, so that you know which one to choose: an interactive book with drawings, 89 exercises and games.',
      fr: '350 synonymes français classés par force et par registre, pour savoir lequel choisir : un livre interactif avec 89 exercices et jeux, expliqué en anglais.',
    },
    level: ['A2 to B2', 'A2 à B2', 'A2 से B2', 'A2 ਤੋਂ B2'],
    text: [
      [
        'A list of synonyms tells you that two words are the same. They almost never are. “Délicieux” is stronger than “savoureux”, a “bagnole” is a car among friends and a “véhicule” is a car in court, and a speech has a verb of its own. This book puts the words side by side, from the palest to the deepest, so that you see the difference before you learn it.',
        'Une liste de synonymes vous dit que deux mots se valent. Ce n’est presque jamais vrai. « Délicieux » est plus fort que « savoureux », la « bagnole » des amis devient un « véhicule » au tribunal, et un discours a son verbe à lui. Ce livre met les mots côte à côte, du plus pâle au plus foncé : on voit la différence avant de l’apprendre.',
        'पर्यायवाची शब्दों की सूची कहती है कि दो शब्द एक जैसे हैं। ऐसा लगभग कभी नहीं होता। “délicieux” “savoureux” से ज़्यादा ज़ोरदार है, दोस्तों के बीच जो गाड़ी “bagnole” है वही अदालत में “véhicule” हो जाती है, और भाषण देने के लिए अपनी अलग क्रिया है। यह किताब शब्दों को हल्के से गहरे तक साथ-साथ रखती है, ताकि फ़र्क़ सीखने से पहले ही दिख जाए।',
        'ਸਮਾਨਾਰਥੀ ਸ਼ਬਦਾਂ ਦੀ ਸੂਚੀ ਕਹਿੰਦੀ ਹੈ ਕਿ ਦੋ ਸ਼ਬਦ ਇੱਕੋ ਜਿਹੇ ਹਨ। ਇਹ ਲਗਭਗ ਕਦੇ ਸੱਚ ਨਹੀਂ ਹੁੰਦਾ। “délicieux” “savoureux” ਨਾਲੋਂ ਵੱਧ ਜ਼ੋਰਦਾਰ ਹੈ, ਦੋਸਤਾਂ ਵਿੱਚ ਜਿਹੜੀ ਗੱਡੀ “bagnole” ਹੈ ਉਹੀ ਅਦਾਲਤ ਵਿੱਚ “véhicule” ਬਣ ਜਾਂਦੀ ਹੈ, ਅਤੇ ਭਾਸ਼ਣ ਦੇਣ ਲਈ ਆਪਣੀ ਵੱਖਰੀ ਕਿਰਿਆ ਹੈ। ਇਹ ਕਿਤਾਬ ਸ਼ਬਦਾਂ ਨੂੰ ਹਲਕੇ ਤੋਂ ਗੂੜ੍ਹੇ ਤੱਕ ਨਾਲ-ਨਾਲ ਰੱਖਦੀ ਹੈ, ਤਾਂ ਜੋ ਫ਼ਰਕ ਸਿੱਖਣ ਤੋਂ ਪਹਿਲਾਂ ਹੀ ਦਿਸ ਜਾਵੇ।',
      ],
      [
        'Each chapter starts from one grey word, the one everybody uses too much, and gives it its colours. You compare, you sort, you repaint the messages of Basile, and a game closes the chapter. The last chapter is the whole colour chart: type a word in French or in English and find its shades, keep the ones you like, then write a postcard in colour.',
        'Chaque chapitre part d’un mot gris, celui que tout le monde emploie trop, et lui rend ses couleurs. On compare, on trie, on repeint les messages de Basile, et un jeu termine le chapitre. Le dernier chapitre est le nuancier complet : tapez un mot en français ou en anglais pour trouver ses nuances, gardez celles qui vous plaisent, puis écrivez une carte postale en couleurs.',
        'हर अध्याय एक धूसर शब्द से शुरू होता है, जिसे सब ज़रूरत से ज़्यादा बोलते हैं, और उसे उसके रंग लौटाता है। आप तुलना करते हैं, छाँटते हैं, बाज़ील के संदेशों को फिर से रंगते हैं, और अध्याय एक खेल पर ख़त्म होता है। आख़िरी अध्याय में रंगों की पूरी पट्टी है: फ़्रेंच या अंग्रेज़ी में कोई शब्द लिखकर उसके सारे रंग देखें, जो पसंद आएँ उन्हें रख लें, फिर एक रंगीन पोस्टकार्ड लिखें।',
        'ਹਰ ਅਧਿਆਇ ਇੱਕ ਸਲੇਟੀ ਸ਼ਬਦ ਤੋਂ ਸ਼ੁਰੂ ਹੁੰਦਾ ਹੈ, ਜਿਸ ਨੂੰ ਸਾਰੇ ਲੋੜ ਤੋਂ ਵੱਧ ਬੋਲਦੇ ਹਨ, ਅਤੇ ਉਸ ਨੂੰ ਉਸ ਦੇ ਰੰਗ ਮੋੜ ਦਿੰਦਾ ਹੈ। ਤੁਸੀਂ ਤੁਲਨਾ ਕਰਦੇ ਹੋ, ਛਾਂਟਦੇ ਹੋ, ਬਾਜ਼ੀਲ ਦੇ ਸੁਨੇਹਿਆਂ ਨੂੰ ਮੁੜ ਰੰਗਦੇ ਹੋ, ਅਤੇ ਅਧਿਆਇ ਇੱਕ ਖੇਡ ਉੱਤੇ ਮੁੱਕਦਾ ਹੈ। ਆਖ਼ਰੀ ਅਧਿਆਇ ਵਿੱਚ ਰੰਗਾਂ ਦੀ ਪੂਰੀ ਪੱਟੀ ਹੈ: ਫ਼ਰਾਂਸੀਸੀ ਜਾਂ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਕੋਈ ਸ਼ਬਦ ਲਿਖ ਕੇ ਉਸ ਦੇ ਸਾਰੇ ਰੰਗ ਵੇਖੋ, ਜਿਹੜੇ ਪਸੰਦ ਆਉਣ ਉਨ੍ਹਾਂ ਨੂੰ ਰੱਖ ਲਵੋ, ਫਿਰ ਇੱਕ ਰੰਗਦਾਰ ਪੋਸਟਕਾਰਡ ਲਿਖੋ।',
      ],
    ],
    parts: [
      {
        name: ['Good, bad, beautiful, ugly', 'Bon, mauvais, beau, laid', 'अच्छा, बुरा, सुंदर, बदसूरत', 'ਚੰਗਾ, ਮਾੜਾ, ਸੋਹਣਾ, ਕੋਝਾ'],
        what: [
          'What to say of a soup, a film, a friend or a view, from “not bad” to “to die for”.',
          'De quoi qualifier une soupe, un film, un ami ou un paysage, de « pas mauvais » jusqu’à « à tomber ».',
          'सूप, फ़िल्म, दोस्त या नज़ारे के बारे में क्या कहें, “बुरा नहीं” से लेकर “लाजवाब” तक।',
          'ਸੂਪ, ਫ਼ਿਲਮ, ਦੋਸਤ ਜਾਂ ਨਜ਼ਾਰੇ ਬਾਰੇ ਕੀ ਕਹੀਏ, “ਮਾੜਾ ਨਹੀਂ” ਤੋਂ ਲੈ ਕੇ “ਲਾਜਵਾਬ” ਤੱਕ।',
        ],
      },
      {
        name: ['Feelings and sizes', 'Les émotions et les tailles', 'भावनाएँ और आकार', 'ਭਾਵਨਾਵਾਂ ਅਤੇ ਆਕਾਰ'],
        what: [
          'Happy, sad, angry, tired or afraid, each with its degrees; then the big, the small, the many and the few.',
          'Content, triste, en colère, fatigué ou effrayé, à tous les degrés ; puis le grand, le petit, le beaucoup et le peu.',
          'ख़ुश, उदास, नाराज़, थका या डरा हुआ, हर एक अपनी अलग-अलग मात्रा में; फिर बड़ा, छोटा, बहुत और थोड़ा।',
          'ਖ਼ੁਸ਼, ਉਦਾਸ, ਨਾਰਾਜ਼, ਥੱਕਿਆ ਜਾਂ ਡਰਿਆ ਹੋਇਆ, ਹਰ ਇੱਕ ਆਪਣੀ ਵੱਖ-ਵੱਖ ਮਾਤਰਾ ਵਿੱਚ; ਫਿਰ ਵੱਡਾ, ਛੋਟਾ, ਬਹੁਤ ਅਤੇ ਥੋੜ੍ਹਾ।',
        ],
      },
      {
        name: ['The verbs of every day', 'Les verbes de tous les jours', 'रोज़ की क्रियाएँ', 'ਰੋਜ਼ ਦੀਆਂ ਕਿਰਿਆਵਾਂ'],
        what: [
          'To say, to do, to go, to see, to like: five chapters to choose the verb that shows how, how fast and why.',
          'Dire, faire, aller, voir, aimer : cinq chapitres pour choisir le verbe qui montre comment, à quelle vitesse et pourquoi.',
          'कहना, करना, जाना, देखना, पसंद करना: पाँच अध्याय, ताकि आप वह क्रिया चुनें जो बताए कि कैसे, कितनी तेज़ी से और क्यों।',
          'ਕਹਿਣਾ, ਕਰਨਾ, ਜਾਣਾ, ਵੇਖਣਾ, ਪਸੰਦ ਕਰਨਾ: ਪੰਜ ਅਧਿਆਇ, ਤਾਂ ਜੋ ਤੁਸੀਂ ਉਹ ਕਿਰਿਆ ਚੁਣੋ ਜੋ ਦੱਸੇ ਕਿ ਕਿਵੇਂ, ਕਿੰਨੀ ਤੇਜ਼ੀ ਨਾਲ ਅਤੇ ਕਿਉਂ।',
        ],
      },
      {
        name: ['Things, people and small words', 'Les choses, les gens et les petits mots', 'चीज़ें, लोग और छोटे शब्द', 'ਚੀਜ਼ਾਂ, ਲੋਕ ਅਤੇ ਛੋਟੇ ਸ਼ਬਦ'],
        what: [
          'What to put in place of “chose”, “gens” and “argent”, then the small words that tie two sentences together.',
          'Par quoi remplacer « chose », « gens » et « argent », puis les petits mots qui relient deux phrases.',
          '“chose”, “gens” और “argent” की जगह क्या कहें, फिर वे छोटे शब्द जो दो वाक्यों को जोड़ते हैं।',
          '“chose”, “gens” ਅਤੇ “argent” ਦੀ ਥਾਂ ਕੀ ਕਹੀਏ, ਫਿਰ ਉਹ ਛੋਟੇ ਸ਼ਬਦ ਜੋ ਦੋ ਵਾਕਾਂ ਨੂੰ ਜੋੜਦੇ ਹਨ।',
        ],
      },
      {
        name: ['The whole colour chart', 'Le nuancier complet', 'रंगों की पूरी पट्टी', 'ਰੰਗਾਂ ਦੀ ਪੂਰੀ ਪੱਟੀ'],
        what: [
          'All the words in one place, with a search, a card for the ones you keep, and a grey postcard to write again.',
          'Tous les mots au même endroit, avec une recherche, une carte pour ceux que vous gardez et une carte postale grise à récrire.',
          'सारे शब्द एक जगह, खोजने की सुविधा, आपके चुने हुए शब्दों की पत्ती, और एक धूसर पोस्टकार्ड जिसे फिर से लिखना है।',
          'ਸਾਰੇ ਸ਼ਬਦ ਇੱਕ ਥਾਂ, ਲੱਭਣ ਦੀ ਸਹੂਲਤ, ਤੁਹਾਡੇ ਚੁਣੇ ਸ਼ਬਦਾਂ ਦੀ ਪੱਤੀ, ਅਤੇ ਇੱਕ ਸਲੇਟੀ ਪੋਸਟਕਾਰਡ ਜਿਸ ਨੂੰ ਮੁੜ ਲਿਖਣਾ ਹੈ।',
        ],
      },
    ],
    subjects: ['French synonyms', 'French vocabulary', 'Synonymes français'],
  },
  'le-jour-et-la-nuit': {
    title: {
      en: 'French opposites: an interactive book of 352 pairs',
      fr: 'Les contraires en français : livre interactif, 352 paires',
    },
    description: {
      en: 'Learn French opposites two by two: 352 pairs of antonyms with drawings, prefixes, false friends, notes to read and 86 exercises and games.',
      fr: 'Les contraires en français : 352 paires d’antonymes, dessins, préfixes, pièges et 86 exercices et jeux. Les explications sont en anglais.',
    },
    level: ['A2 to B2', 'A2 à B2', 'A2 से B2', 'A2 ਤੋਂ B2'],
    text: [
      [
        'A word is easier to keep when it has company. Say heavy, and light comes by itself: in your head, opposites live next to each other. This book uses that. Every word stands on the left page, in daylight; its opposite faces it on the right page, at night. You touch a drawing and the fold moves, you hide the night and you find it again, and the loudspeaker says the two words together.',
        'Un mot se retient mieux quand il est accompagné. Dites lourd, et léger vient tout seul : dans la tête, les contraires vivent côte à côte. Ce livre en profite. Chaque mot est sur la page de gauche, en plein jour ; son contraire lui fait face sur la page de droite, la nuit. Vous touchez un dessin et le pli se déplace, vous cachez la nuit et vous la retrouvez, et le haut-parleur dit les deux mots ensemble.',
        'साथी हो तो शब्द आसानी से याद रहता है। “भारी” कहिए, और “हल्का” अपने आप आ जाता है: दिमाग़ में विलोम शब्द पास-पास रहते हैं। यह किताब इसी का फ़ायदा उठाती है। हर शब्द बाएँ पन्ने पर है, दिन की रोशनी में; उसका उलटा सामने दाएँ पन्ने पर, रात में। आप चित्र को छूते हैं तो मोड़ खिसकता है, आप रात को छिपाकर उसे फिर याद करते हैं, और लाउडस्पीकर दोनों शब्द एक साथ बोलता है।',
        'ਸਾਥੀ ਹੋਵੇ ਤਾਂ ਸ਼ਬਦ ਸੌਖਾ ਯਾਦ ਰਹਿੰਦਾ ਹੈ। “ਭਾਰਾ” ਕਹੋ, ਅਤੇ “ਹਲਕਾ” ਆਪੇ ਆ ਜਾਂਦਾ ਹੈ: ਦਿਮਾਗ਼ ਵਿੱਚ ਉਲਟ ਸ਼ਬਦ ਕੋਲ-ਕੋਲ ਰਹਿੰਦੇ ਹਨ। ਇਹ ਕਿਤਾਬ ਇਸੇ ਦਾ ਫ਼ਾਇਦਾ ਲੈਂਦੀ ਹੈ। ਹਰ ਸ਼ਬਦ ਖੱਬੇ ਪੰਨੇ ਉੱਤੇ ਹੈ, ਦਿਨ ਦੀ ਰੌਸ਼ਨੀ ਵਿੱਚ; ਉਸ ਦਾ ਉਲਟ ਸਾਹਮਣੇ ਸੱਜੇ ਪੰਨੇ ਉੱਤੇ, ਰਾਤ ਵਿੱਚ। ਤੁਸੀਂ ਚਿੱਤਰ ਨੂੰ ਛੂੰਹਦੇ ਹੋ ਤਾਂ ਮੋੜ ਖਿਸਕਦਾ ਹੈ, ਤੁਸੀਂ ਰਾਤ ਨੂੰ ਲੁਕਾ ਕੇ ਉਸ ਨੂੰ ਫਿਰ ਯਾਦ ਕਰਦੇ ਹੋ, ਅਤੇ ਲਾਊਡਸਪੀਕਰ ਦੋਵੇਂ ਸ਼ਬਦ ਇਕੱਠੇ ਬੋਲਦਾ ਹੈ।',
      ],
      [
        'A list of opposites would not be enough, because a word often has several. Dry washing becomes wet, a dry wine becomes sweet, a dry tone becomes friendly. The book shows which one goes with what, where the small words belong, why inhabité does not mean inhabited, and how the French say things the other way round: pas mal, pas bête, ce n’est pas de refus.',
        'Une liste de contraires ne suffirait pas, car un mot en a souvent plusieurs. Le linge sec devient mouillé, le vin sec devient doux, un ton sec devient aimable. Le livre montre lequel va avec quoi, où se placent les petits mots, pourquoi inhabité ne veut pas dire inhabited, et comment les Français disent les choses à l’envers : pas mal, pas bête, ce n’est pas de refus.',
        'सिर्फ़ विलोम शब्दों की सूची काफ़ी नहीं होती, क्योंकि एक शब्द के अक्सर कई उलटे होते हैं। sec कपड़े का उलटा mouillé है, sec वाइन का doux, और sec लहजे का aimable। किताब दिखाती है कि कौन-सा किसके साथ जाता है, छोटे शब्द कहाँ आते हैं, inhabité का मतलब inhabited क्यों नहीं है, और फ़्रांसीसी बात को उलटकर कैसे कहते हैं: pas mal, pas bête, ce n’est pas de refus.',
        'ਸਿਰਫ਼ ਉਲਟ ਸ਼ਬਦਾਂ ਦੀ ਸੂਚੀ ਕਾਫ਼ੀ ਨਹੀਂ ਹੁੰਦੀ, ਕਿਉਂਕਿ ਇੱਕ ਸ਼ਬਦ ਦੇ ਅਕਸਰ ਕਈ ਉਲਟ ਹੁੰਦੇ ਹਨ। sec ਕੱਪੜੇ ਦਾ ਉਲਟ mouillé ਹੈ, sec ਵਾਈਨ ਦਾ doux, ਅਤੇ sec ਲਹਿਜੇ ਦਾ aimable। ਕਿਤਾਬ ਵਿਖਾਉਂਦੀ ਹੈ ਕਿ ਕਿਹੜਾ ਕਿਸ ਨਾਲ ਜਾਂਦਾ ਹੈ, ਛੋਟੇ ਸ਼ਬਦ ਕਿੱਥੇ ਆਉਂਦੇ ਹਨ, inhabité ਦਾ ਮਤਲਬ inhabited ਕਿਉਂ ਨਹੀਂ ਹੈ, ਅਤੇ ਫ਼ਰਾਂਸੀਸੀ ਗੱਲ ਨੂੰ ਉਲਟਾ ਕੇ ਕਿਵੇਂ ਕਹਿੰਦੇ ਹਨ: pas mal, pas bête, ce n’est pas de refus.',
      ],
    ],
    parts: [
      {
        name: ['Things, people, places, time', 'Les choses, les gens, les lieux, le temps', 'चीज़ें, लोग, जगहें, समय', 'ਚੀਜ਼ਾਂ, ਲੋਕ, ਥਾਵਾਂ, ਸਮਾਂ'],
        what: [
          'Big and small, talkative and silent, upstairs and downstairs, already and not yet: the first pairs, with their feminine and their place in the sentence.',
          'Grand et petit, bavard et silencieux, en haut et en bas, déjà et pas encore : les premières paires, avec leur féminin et leur place dans la phrase.',
          'बड़ा और छोटा, बातूनी और चुप, ऊपर और नीचे, पहले ही और अभी नहीं: पहली जोड़ियाँ, उनके स्त्रीलिंग रूप और वाक्य में उनकी जगह के साथ।',
          'ਵੱਡਾ ਅਤੇ ਛੋਟਾ, ਗਾਲ੍ਹੜੀ ਅਤੇ ਚੁੱਪ, ਉੱਪਰ ਅਤੇ ਹੇਠਾਂ, ਪਹਿਲਾਂ ਹੀ ਅਤੇ ਹਾਲੇ ਨਹੀਂ: ਪਹਿਲੇ ਜੋੜੇ, ਉਨ੍ਹਾਂ ਦੇ ਇਸਤਰੀ ਲਿੰਗ ਅਤੇ ਵਾਕ ਵਿੱਚ ਉਨ੍ਹਾਂ ਦੀ ਥਾਂ ਨਾਲ।',
        ],
      },
      {
        name: ['Verbs and prefixes', 'Les verbes et les préfixes', 'क्रियाएँ और उपसर्ग', 'ਕਿਰਿਆਵਾਂ ਅਤੇ ਅਗੇਤਰ'],
        what: [
          'Lend and borrow, do and undo, possible and impossible: how two or three letters turn a word round, and when they do not.',
          'Prêter et emprunter, faire et défaire, possible et impossible : comment deux ou trois lettres retournent un mot, et quand elles ne le font pas.',
          'उधार देना और लेना, करना और खोलना, संभव और असंभव: दो-तीन अक्षर शब्द को कैसे उलट देते हैं, और कब नहीं।',
          'ਉਧਾਰ ਦੇਣਾ ਅਤੇ ਲੈਣਾ, ਕਰਨਾ ਅਤੇ ਖੋਲ੍ਹਣਾ, ਸੰਭਵ ਅਤੇ ਅਸੰਭਵ: ਦੋ-ਤਿੰਨ ਅੱਖਰ ਸ਼ਬਦ ਨੂੰ ਕਿਵੇਂ ਉਲਟਾ ਦਿੰਦੇ ਹਨ, ਅਤੇ ਕਦੋਂ ਨਹੀਂ।',
        ],
      },
      {
        name: ['True, false, and in between', 'Le vrai, le faux et l’entre-deux', 'सच, झूठ और बीच की बात', 'ਸੱਚ, ਝੂਠ ਅਤੇ ਵਿਚਕਾਰ ਦੀ ਗੱਲ'],
        what: [
          'Words with several opposites, words that are their own opposite, and the art of saying less to mean more.',
          'Des mots qui ont plusieurs contraires, des mots qui sont leur propre contraire, et l’art d’en dire moins pour en dire plus.',
          'कई विलोम वाले शब्द, ख़ुद अपने उलटे शब्द, और कम कहकर ज़्यादा जताने की कला।',
          'ਕਈ ਉਲਟਾਂ ਵਾਲੇ ਸ਼ਬਦ, ਆਪ ਹੀ ਆਪਣੇ ਉਲਟ ਸ਼ਬਦ, ਅਤੇ ਘੱਟ ਕਹਿ ਕੇ ਵੱਧ ਜਤਾਉਣ ਦੀ ਕਲਾ।',
        ],
      },
      {
        name: ['Join and compare', 'Relier et comparer', 'जोड़ना और तुलना करना', 'ਜੋੜਨਾ ਅਤੇ ਤੁਲਨਾ ਕਰਨੀ'],
        what: [
          'Whereas, on the contrary, in spite of: two sides in one sentence, then proverbs that disagree, and a page where you weigh the pros and cons yourself.',
          'Alors que, au contraire, malgré : deux côtés dans une seule phrase, puis des proverbes qui se contredisent, et une page où vous pesez vous-même le pour et le contre.',
          'जबकि, इसके उलट, के बावजूद: एक वाक्य में दो पहलू, फिर एक-दूसरे को काटती कहावतें, और एक पन्ना जहाँ आप ख़ुद पक्ष और विपक्ष तौलते हैं।',
          'ਜਦਕਿ, ਇਸ ਦੇ ਉਲਟ, ਦੇ ਬਾਵਜੂਦ: ਇੱਕ ਵਾਕ ਵਿੱਚ ਦੋ ਪਾਸੇ, ਫਿਰ ਇੱਕ-ਦੂਜੇ ਨੂੰ ਕੱਟਦੀਆਂ ਕਹਾਵਤਾਂ, ਅਤੇ ਇੱਕ ਪੰਨਾ ਜਿੱਥੇ ਤੁਸੀਂ ਆਪ ਪੱਖ ਅਤੇ ਵਿਪੱਖ ਤੋਲਦੇ ਹੋ।',
        ],
      },
      {
        name: ['From A to Z', 'De A à Z', 'A से Z तक', 'A ਤੋਂ Z ਤੱਕ'],
        what: [
          'All 352 pairs in alphabetical order, a search in French and in English, and a word at random to test yourself.',
          'Les 352 paires dans l’ordre alphabétique, une recherche en français et en anglais, et un mot au hasard pour se tester.',
          'सारी 352 जोड़ियाँ वर्णमाला के क्रम में, फ़्रेंच और अंग्रेज़ी में खोज, और ख़ुद को परखने के लिए एक शब्द यूँ ही।',
          'ਸਾਰੇ 352 ਜੋੜੇ ਵਰਣਮਾਲਾ ਦੇ ਕ੍ਰਮ ਵਿੱਚ, ਫ਼ਰਾਂਸੀਸੀ ਅਤੇ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਖੋਜ, ਅਤੇ ਆਪਣੇ ਆਪ ਨੂੰ ਪਰਖਣ ਲਈ ਇੱਕ ਸ਼ਬਦ ਐਵੇਂ ਹੀ।',
        ],
      },
    ],
    subjects: ['French opposites', 'French antonyms', 'French vocabulary'],
  },
  'un-ver-dans-un-verre': {
    title: {
      en: 'French homonyms: an interactive book of 108 word families',
      fr: 'Homonymes français : 108 familles en livre interactif',
    },
    description: {
      en: '108 families of French homonyms, each with its sound, its cards and the test that settles the doubt: an interactive book with 94 exercises and games.',
      fr: '108 familles d’homonymes français, avec le son, les cartes et le test qui lève le doute : un livre interactif avec 94 exercices et jeux.',
    },
    level: ['A2 to B2', 'A2 à B2', 'A2 से B2', 'A2 ਤੋਂ B2'],
    text: [
      [
        'Ver, vert, verre, vers: say them aloud, and nothing changes. French has lost most of its final letters in speech and kept them in writing, so the ear alone cannot tell these words apart. This book turns them into a game of cards. Every family has its sound, every word has its picture and a sentence of its own, and one small test settles the doubt: put avait in place of a, put vendre in place of aimer, look at the article in front.',
        'Ver, vert, verre, vers : dites-les à voix haute, rien ne change. À l’oral, le français a perdu presque toutes ses lettres finales ; à l’écrit, il les a gardées. L’oreille seule ne suffit donc pas. Ce livre en fait un jeu de cartes. Chaque famille a sa prononciation, chaque mot a son image et sa phrase, et un petit test lève le doute : mettez avait à la place de a, vendre à la place de aimer, ou regardez l’article qui précède.',
        'ver, vert, verre, vers: ज़ोर से बोलिए, कुछ नहीं बदलता। बोलचाल में फ़्रेंच ने अपने ज़्यादातर आख़िरी अक्षर खो दिए हैं, लेकिन लिखने में उन्हें बचाए रखा है, इसलिए सिर्फ़ कान इन शब्दों को अलग नहीं कर सकता। यह किताब इन्हें ताश का खेल बना देती है। हर परिवार की अपनी ध्वनि है, हर शब्द की अपनी तस्वीर और अपना वाक्य, और एक छोटी-सी तरकीब शक दूर कर देती है: a की जगह avait रखिए, aimer की जगह vendre, या आगे लगा आर्टिकल देखिए।',
        'ver, vert, verre, vers: ਉੱਚੀ ਬੋਲੋ, ਕੁਝ ਨਹੀਂ ਬਦਲਦਾ। ਬੋਲਚਾਲ ਵਿੱਚ ਫ਼ਰਾਂਸੀਸੀ ਨੇ ਆਪਣੇ ਬਹੁਤੇ ਆਖ਼ਰੀ ਅੱਖਰ ਗੁਆ ਲਏ ਹਨ, ਪਰ ਲਿਖਤ ਵਿੱਚ ਉਨ੍ਹਾਂ ਨੂੰ ਸਾਂਭ ਰੱਖਿਆ ਹੈ, ਇਸ ਲਈ ਇਕੱਲਾ ਕੰਨ ਇਨ੍ਹਾਂ ਸ਼ਬਦਾਂ ਨੂੰ ਵੱਖ ਨਹੀਂ ਕਰ ਸਕਦਾ। ਇਹ ਕਿਤਾਬ ਇਨ੍ਹਾਂ ਨੂੰ ਤਾਸ਼ ਦੀ ਖੇਡ ਬਣਾ ਦਿੰਦੀ ਹੈ। ਹਰ ਪਰਿਵਾਰ ਦੀ ਆਪਣੀ ਧੁਨੀ ਹੈ, ਹਰ ਸ਼ਬਦ ਦੀ ਆਪਣੀ ਤਸਵੀਰ ਅਤੇ ਆਪਣਾ ਵਾਕ, ਅਤੇ ਇੱਕ ਛੋਟੀ ਜਿਹੀ ਜੁਗਤ ਸ਼ੱਕ ਦੂਰ ਕਰ ਦਿੰਦੀ ਹੈ: a ਦੀ ਥਾਂ avait ਰੱਖੋ, aimer ਦੀ ਥਾਂ vendre, ਜਾਂ ਅੱਗੇ ਲੱਗਾ ਆਰਟੀਕਲ ਵੇਖੋ।',
      ],
      [
        'The pictures are full of puns, because puns are the best way to remember: a stag serves the wine in a greenhouse, a count counts in the school yard, a swan makes a sign. Between two families, the Vernets play and misunderstand each other. Then it is your turn, with exercises, dictations and a game in every chapter, up to the complete pack of 282 cards.',
        'Les images sont pleines de jeux de mots, car rien n’aide mieux à retenir : un cerf sert le vin dans une serre, un comte compte dans la cour de l’école, un cygne fait signe. Entre deux familles, les Vernet jouent et se comprennent de travers. Puis c’est à vous, avec des exercices, des dictées et un jeu par chapitre, jusqu’au jeu complet de 282 cartes.',
        'तस्वीरें शब्दों के खेल से भरी हैं, क्योंकि याद रखने का इससे अच्छा तरीक़ा नहीं: बारहसिंगा (cerf) काँचघर (serre) में वाइन परोसता है (sert), काउंट (comte) स्कूल के आँगन में गिनती करता है (compte), हंस (cygne) इशारा (signe) करता है। दो परिवारों के बीच वर्ने लोग खेलते हैं और एक-दूसरे की बात उलटी समझते हैं। फिर आपकी बारी है: हर अध्याय में अभ्यास, इमला और एक खेल, 282 पत्तों की पूरी गड्डी तक।',
        'ਤਸਵੀਰਾਂ ਸ਼ਬਦਾਂ ਦੀ ਖੇਡ ਨਾਲ ਭਰੀਆਂ ਹਨ, ਕਿਉਂਕਿ ਯਾਦ ਰੱਖਣ ਦਾ ਇਸ ਤੋਂ ਵਧੀਆ ਤਰੀਕਾ ਨਹੀਂ: ਬਾਰਾਂਸਿੰਗਾ (cerf) ਕੱਚ-ਘਰ (serre) ਵਿੱਚ ਵਾਈਨ ਵਰਤਾਉਂਦਾ ਹੈ (sert), ਕਾਊਂਟ (comte) ਸਕੂਲ ਦੇ ਵਿਹੜੇ ਵਿੱਚ ਗਿਣਤੀ ਕਰਦਾ ਹੈ (compte), ਹੰਸ (cygne) ਇਸ਼ਾਰਾ (signe) ਕਰਦਾ ਹੈ। ਦੋ ਪਰਿਵਾਰਾਂ ਦੇ ਵਿਚਕਾਰ ਵਰਨੇ ਲੋਕ ਖੇਡਦੇ ਹਨ ਅਤੇ ਇੱਕ-ਦੂਜੇ ਦੀ ਗੱਲ ਉਲਟੀ ਸਮਝਦੇ ਹਨ। ਫਿਰ ਤੁਹਾਡੀ ਵਾਰੀ ਹੈ: ਹਰ ਅਧਿਆਇ ਵਿੱਚ ਅਭਿਆਸ, ਇਮਲਾ ਅਤੇ ਇੱਕ ਖੇਡ, 282 ਪੱਤਿਆਂ ਦੀ ਪੂਰੀ ਗੱਡੀ ਤੱਕ।',
      ],
    ],
    parts: [
      {
        name: ['The small words', 'Les petits mots', 'छोटे शब्द', 'ਛੋਟੇ ਸ਼ਬਦ'],
        what: [
          'A or à, et or est, ces or ses, leur or leurs, sans or cent: the mistakes that everybody makes, each with its test.',
          'A ou à, et ou est, ces ou ses, leur ou leurs, sans ou cent : les fautes que tout le monde fait, chacune avec son test.',
          'a या à, et या est, ces या ses, leur या leurs, sans या cent: वे ग़लतियाँ जो सब करते हैं, हर एक की अपनी तरकीब के साथ।',
          'a ਜਾਂ à, et ਜਾਂ est, ces ਜਾਂ ses, leur ਜਾਂ leurs, sans ਜਾਂ cent: ਉਹ ਗ਼ਲਤੀਆਂ ਜੋ ਸਾਰੇ ਕਰਦੇ ਹਨ, ਹਰ ਇੱਕ ਆਪਣੀ ਜੁਗਤ ਨਾਲ।',
        ],
      },
      {
        name: ['At the table, by the sea, at the doctor’s', 'À table, à la mer, chez le docteur', 'खाने की मेज़, समुद्र, डॉक्टर के यहाँ', 'ਖਾਣੇ ਦੀ ਮੇਜ਼, ਸਮੁੰਦਰ, ਡਾਕਟਰ ਕੋਲ'],
        what: [
          'Pain and pin, mer, mère and maire, cou, coup and coût, cour, cours and court: the words of every day, in pictures.',
          'Pain et pin, mer, mère et maire, cou, coup et coût, cour, cours et court : les mots de tous les jours, en images.',
          'pain और pin, mer, mère और maire, cou, coup और coût, cour, cours और court: रोज़ के शब्द, तस्वीरों में।',
          'pain ਅਤੇ pin, mer, mère ਅਤੇ maire, cou, coup ਅਤੇ coût, cour, cours ਅਤੇ court: ਰੋਜ਼ ਦੇ ਸ਼ਬਦ, ਤਸਵੀਰਾਂ ਵਿੱਚ।',
        ],
      },
      {
        name: ['The ends of verbs', 'La fin des verbes', 'क्रियाओं के अंत', 'ਕਿਰਿਆਵਾਂ ਦੇ ਅੰਤ'],
        what: [
          'Aimer, aimé, aimez, aimais, aimait: put vendre in the sentence, and the right ending appears.',
          'Aimer, aimé, aimez, aimais, aimait : mettez vendre dans la phrase, et la bonne terminaison apparaît.',
          'aimer, aimé, aimez, aimais, aimait: वाक्य में vendre रखिए, और सही अंत सामने आ जाता है।',
          'aimer, aimé, aimez, aimais, aimait: ਵਾਕ ਵਿੱਚ vendre ਰੱਖੋ, ਅਤੇ ਸਹੀ ਅੰਤ ਸਾਹਮਣੇ ਆ ਜਾਂਦਾ ਹੈ।',
        ],
      },
      {
        name: ['One spelling, two words', 'Une écriture, deux mots', 'एक वर्तनी, दो शब्द', 'ਇੱਕ ਸ਼ਬਦ-ਜੋੜ, ਦੋ ਸ਼ਬਦ'],
        what: [
          'Le tour or la tour, le poêle or la poêle, then the words that change their sound: plus, tous, fils, couvent.',
          'Le tour ou la tour, le poêle ou la poêle, puis les mots qui changent de son : plus, tous, fils, couvent.',
          'le tour या la tour, le poêle या la poêle, फिर वे शब्द जिनकी ध्वनि बदल जाती है: plus, tous, fils, couvent।',
          'le tour ਜਾਂ la tour, le poêle ਜਾਂ la poêle, ਫਿਰ ਉਹ ਸ਼ਬਦ ਜਿਨ੍ਹਾਂ ਦੀ ਧੁਨੀ ਬਦਲ ਜਾਂਦੀ ਹੈ: plus, tous, fils, couvent।',
        ],
      },
      {
        name: ['Near twins and the complete pack', 'Presque jumeaux, puis le jeu complet', 'लगभग जुड़वाँ, और पूरी गड्डी', 'ਲਗਭਗ ਜੁੜਵਾਂ, ਅਤੇ ਪੂਰੀ ਗੱਡੀ'],
        what: [
          'Poisson is not poison: puns and tongue twisters, then all the cards, all the tests on one page and a last battle.',
          'Poisson n’est pas poison : calembours et virelangues, puis toutes les cartes, tous les tests sur une page et une dernière bataille.',
          'poisson का मतलब poison नहीं: शब्दों के खेल और ज़ुबान को उलझाने वाले वाक्य, फिर सारे पत्ते, एक पन्ने पर सारी तरकीबें और आख़िरी मुक़ाबला।',
          'poisson ਦਾ ਮਤਲਬ poison ਨਹੀਂ: ਸ਼ਬਦਾਂ ਦੀ ਖੇਡ ਅਤੇ ਜ਼ੁਬਾਨ ਨੂੰ ਉਲਝਾਉਣ ਵਾਲੇ ਵਾਕ, ਫਿਰ ਸਾਰੇ ਪੱਤੇ, ਇੱਕ ਪੰਨੇ ਉੱਤੇ ਸਾਰੀਆਂ ਜੁਗਤਾਂ ਅਤੇ ਆਖ਼ਰੀ ਮੁਕਾਬਲਾ।',
        ],
      },
    ],
    subjects: ['French homonyms', 'French homophones', 'French spelling'],
  },
  'bon-voyage': {
    title: {
      en: 'French for travel: an interactive book with all the phrases',
      fr: 'Le français du voyage : livre interactif et phrases utiles',
    },
    description: {
      en: 'Learn French for travel: airport, train, hotel, restaurant, shops, doctor. An interactive book with useful phrases, travel papers and 89 exercises.',
      fr: 'Le français du voyage : aéroport, train, hôtel, restaurant, achats, santé. Phrases utiles, documents et 89 exercices. Les explications sont en anglais.',
    },
    level: ['A2 to B1', 'A2 à B1', 'A2 से B1', 'A2 ਤੋਂ B1'],
    text: [
      [
        'A phrase book tells you what to say, and leaves you alone with the answer. This book gives you both: what you say on one side, what you will hear on the other. You read the scene, then you hide the lines of Maya and you say them yourself. The boarding pass, the menu, the timetable and the prescription are on the page too, and you learn to read them line by line.',
        'Un guide de conversation vous dit quoi dire, puis vous laisse seul avec la réponse. Ce livre vous donne les deux : ce que vous dites d’un côté, ce que vous allez entendre de l’autre. Vous lisez la scène, puis vous cachez les répliques de Maya et vous les dites vous-même. La carte d’embarquement, le menu, l’horaire et l’ordonnance sont là aussi, et vous apprenez à les lire ligne par ligne.',
        'आम फ़्रेज़ बुक बता देती है कि क्या कहना है, फिर जवाब के सामने आपको अकेला छोड़ देती है। यह किताब दोनों देती है: एक तरफ़ जो आप कहेंगे, दूसरी तरफ़ जो आप सुनेंगे। आप दृश्य पढ़ते हैं, फिर माया की पंक्तियाँ छिपाकर उन्हें ख़ुद बोलते हैं। बोर्डिंग पास, मेन्यू, ट्रेन का समय और डॉक्टर का पर्चा भी पन्ने पर हैं, और आप उन्हें एक-एक पंक्ति करके पढ़ना सीखते हैं।',
        'ਆਮ ਫ਼ਰੇਜ਼ ਬੁੱਕ ਦੱਸ ਦਿੰਦੀ ਹੈ ਕਿ ਕੀ ਕਹਿਣਾ ਹੈ, ਫਿਰ ਜਵਾਬ ਦੇ ਸਾਹਮਣੇ ਤੁਹਾਨੂੰ ਇਕੱਲਾ ਛੱਡ ਦਿੰਦੀ ਹੈ। ਇਹ ਕਿਤਾਬ ਦੋਵੇਂ ਦਿੰਦੀ ਹੈ: ਇੱਕ ਪਾਸੇ ਜੋ ਤੁਸੀਂ ਕਹੋਗੇ, ਦੂਜੇ ਪਾਸੇ ਜੋ ਤੁਸੀਂ ਸੁਣੋਗੇ। ਤੁਸੀਂ ਦ੍ਰਿਸ਼ ਪੜ੍ਹਦੇ ਹੋ, ਫਿਰ ਮਾਇਆ ਦੀਆਂ ਸਤਰਾਂ ਲੁਕਾ ਕੇ ਉਨ੍ਹਾਂ ਨੂੰ ਆਪ ਬੋਲਦੇ ਹੋ। ਬੋਰਡਿੰਗ ਪਾਸ, ਮੇਨੂ, ਰੇਲ ਦਾ ਸਮਾਂ ਅਤੇ ਡਾਕਟਰ ਦੀ ਪਰਚੀ ਵੀ ਪੰਨੇ ਉੱਤੇ ਹਨ, ਅਤੇ ਤੁਸੀਂ ਉਨ੍ਹਾਂ ਨੂੰ ਇੱਕ-ਇੱਕ ਸਤਰ ਕਰਕੇ ਪੜ੍ਹਨਾ ਸਿੱਖਦੇ ਹੋ।',
      ],
      [
        'French is not the same everywhere, and that is half of the pleasure. In Belgium seventy is septante, in Québec one has dinner at noon, in Abidjan you are welcomed with akwaba. Each place has its own words, its own habits and one point of grammar that you really need there. You are ready for a few weeks in France, and for the rest of the French-speaking world.',
        'Le français n’est pas le même partout, et c’est la moitié du plaisir. En Belgique, on dit septante ; au Québec, on dîne à midi ; à Abidjan, on vous accueille avec un akwaba. Chaque lieu a ses mots, ses habitudes et le point de grammaire dont on y a vraiment besoin. Vous voilà prêt pour quelques semaines en France, et pour tous les autres pays où l’on parle français.',
        'फ़्रेंच हर जगह एक जैसी नहीं होती, और आधा मज़ा इसी में है। बेल्जियम में सत्तर को septante कहते हैं, क्यूबेक में dîner दोपहर को खाया जाता है, आबिदजान में आपका स्वागत akwaba से होता है। हर जगह के अपने शब्द हैं, अपनी आदतें हैं, और व्याकरण की वह एक बात जो वहाँ सच में काम आती है। आप फ़्रांस में कुछ हफ़्तों के लिए तैयार हैं, और उन सब देशों के लिए भी जहाँ फ़्रेंच बोली जाती है।',
        'ਫ਼ਰਾਂਸੀਸੀ ਹਰ ਥਾਂ ਇੱਕੋ ਜਿਹੀ ਨਹੀਂ ਹੁੰਦੀ, ਅਤੇ ਅੱਧਾ ਮਜ਼ਾ ਇਸੇ ਵਿੱਚ ਹੈ। ਬੈਲਜੀਅਮ ਵਿੱਚ ਸੱਤਰ ਨੂੰ septante ਕਹਿੰਦੇ ਹਨ, ਕਿਊਬੈਕ ਵਿੱਚ dîner ਦੁਪਹਿਰ ਨੂੰ ਖਾਧਾ ਜਾਂਦਾ ਹੈ, ਆਬਿਦਜਾਨ ਵਿੱਚ ਤੁਹਾਡਾ ਸੁਆਗਤ akwaba ਨਾਲ ਹੁੰਦਾ ਹੈ। ਹਰ ਥਾਂ ਦੇ ਆਪਣੇ ਸ਼ਬਦ ਹਨ, ਆਪਣੀਆਂ ਆਦਤਾਂ ਹਨ, ਅਤੇ ਵਿਆਕਰਨ ਦੀ ਉਹ ਇੱਕ ਗੱਲ ਜੋ ਉੱਥੇ ਸੱਚਮੁੱਚ ਕੰਮ ਆਉਂਦੀ ਹੈ। ਤੁਸੀਂ ਫ਼ਰਾਂਸ ਵਿੱਚ ਕੁਝ ਹਫ਼ਤਿਆਂ ਲਈ ਤਿਆਰ ਹੋ, ਅਤੇ ਉਨ੍ਹਾਂ ਸਾਰੇ ਦੇਸ਼ਾਂ ਲਈ ਵੀ ਜਿੱਥੇ ਫ਼ਰਾਂਸੀਸੀ ਬੋਲੀ ਜਾਂਦੀ ਹੈ।',
      ],
    ],
    parts: [
      {
        name: ['Getting there', 'Partir', 'रवाना होना', 'ਰਵਾਨਾ ਹੋਣਾ'],
        what: ['Bruxelles, Abidjan, Genève: book, pack, check in, change trains, and always know from which platform.', 'Bruxelles, Abidjan, Genève : réserver, faire sa valise, enregistrer, changer de train, et savoir toujours de quelle voie il part.', 'ब्रसेल्स, आबिदजान, जिनेवा: बुकिंग, सामान, चेक-इन, ट्रेन बदलना, और हमेशा सही प्लेटफ़ॉर्म जानना।', 'ਬ੍ਰਸਲਜ਼, ਆਬਿਦਜਾਨ, ਜਨੇਵਾ: ਬੁਕਿੰਗ, ਸਾਮਾਨ, ਚੈੱਕ-ਇਨ, ਰੇਲ ਬਦਲਣੀ, ਅਤੇ ਹਮੇਸ਼ਾ ਸਹੀ ਪਲੇਟਫ਼ਾਰਮ ਜਾਣਨਾ।'],
      },
      {
        name: ['Settling in', 'S’installer', 'ठहरना', 'ਠਹਿਰਨਾ'],
        what: ['Paris, Nice, Lyon: ask the way, find a room, say that the tap leaks, and order what you really want to eat.', 'Paris, Nice, Lyon : demander son chemin, trouver une chambre, dire que le robinet fuit, et commander ce qu’on a vraiment envie de manger.', 'पेरिस, नीस, लियों: रास्ता पूछना, कमरा ढूँढना, बताना कि नल टपक रहा है, और वही मँगाना जो आप सच में खाना चाहते हैं।', 'ਪੈਰਿਸ, ਨੀਸ, ਲਿਓਂ: ਰਾਹ ਪੁੱਛਣਾ, ਕਮਰਾ ਲੱਭਣਾ, ਦੱਸਣਾ ਕਿ ਟੂਟੀ ਚੋਂਦੀ ਹੈ, ਅਤੇ ਉਹੀ ਮੰਗਵਾਉਣਾ ਜੋ ਤੁਸੀਂ ਸੱਚਮੁੱਚ ਖਾਣਾ ਚਾਹੁੰਦੇ ਹੋ।'],
      },
      {
        name: ['Going out', 'Sortir', 'घूमना', 'ਘੁੰਮਣਾ'],
        what: ['Marrakech and Fort-de-France: discuss a price with a smile, visit a museum, climb a volcano and read the weather.', 'Marrakech et Fort-de-France : discuter un prix avec le sourire, visiter un musée, monter sur un volcan et lire la météo.', 'मराकेश और फ़ोर-द-फ़्रांस: मुस्कुराकर दाम तय करना, संग्रहालय देखना, ज्वालामुखी पर चढ़ना और मौसम का हाल पढ़ना।', 'ਮਰਾਕੇਸ਼ ਅਤੇ ਫ਼ੋਰ-ਦ-ਫ਼ਰਾਂਸ: ਮੁਸਕਰਾ ਕੇ ਕੀਮਤ ਤੈਅ ਕਰਨੀ, ਅਜਾਇਬ ਘਰ ਵੇਖਣਾ, ਜੁਆਲਾਮੁਖੀ ਉੱਤੇ ਚੜ੍ਹਨਾ ਅਤੇ ਮੌਸਮ ਦਾ ਹਾਲ ਪੜ੍ਹਨਾ।'],
      },
      {
        name: ['When things go wrong', 'Quand ça va mal', 'जब गड़बड़ हो जाए', 'ਜਦੋਂ ਗੜਬੜ ਹੋ ਜਾਵੇ'],
        what: ['Luxembourg and Québec: a lost wallet, a swollen ankle, and the words for the police, the chemist and the doctor.', 'Luxembourg et Québec : un portefeuille perdu, une cheville gonflée, et les mots pour la police, la pharmacie et le médecin.', 'लक्ज़मबर्ग और क्यूबेक: खोया हुआ बटुआ, सूजा हुआ टखना, और पुलिस, दवा की दुकान और डॉक्टर के लिए शब्द।', 'ਲਕਜ਼ਮਬਰਗ ਅਤੇ ਕਿਊਬੈਕ: ਗੁਆਚਿਆ ਬਟੂਆ, ਸੁੱਜਿਆ ਗਿੱਟਾ, ਅਤੇ ਪੁਲਿਸ, ਦਵਾਈਆਂ ਦੀ ਦੁਕਾਨ ਅਤੇ ਡਾਕਟਰ ਲਈ ਸ਼ਬਦ।'],
      },
      {
        name: ['Meeting people', 'Rencontrer', 'लोगों से मिलना', 'ਲੋਕਾਂ ਨੂੰ ਮਿਲਣਾ'],
        what: ['Dakar and Papeete: be a good guest, keep a conversation going, and tell the story of your journey.', 'Dakar et Papeete : être un bon invité, faire durer une conversation, et raconter son voyage.', 'डकार और पापीते: अच्छा मेहमान बनना, बातचीत को आगे बढ़ाना, और अपने सफ़र की कहानी सुनाना।', 'ਡਕਾਰ ਅਤੇ ਪਾਪੀਤੇ: ਚੰਗਾ ਮਹਿਮਾਨ ਬਣਨਾ, ਗੱਲਬਾਤ ਨੂੰ ਅੱਗੇ ਤੋਰਨਾ, ਅਤੇ ਆਪਣੇ ਸਫ਼ਰ ਦੀ ਕਹਾਣੀ ਸੁਣਾਉਣੀ।'],
      },
      {
        name: ['The pocket guide', 'Le guide de poche', 'जेबी गाइड', 'ਜੇਬੀ ਗਾਈਡ'],
        what: ['All the useful sentences of the book, by situation, with the English beside them, which you can hide.', 'Toutes les phrases utiles du livre, par situation, avec l’anglais à côté, que l’on peut cacher.', 'किताब के सारे काम के वाक्य, स्थिति के हिसाब से, और अंग्रेज़ी जिसे आप छिपा सकते हैं।', 'ਕਿਤਾਬ ਦੇ ਸਾਰੇ ਕੰਮ ਦੇ ਵਾਕ, ਸਥਿਤੀ ਦੇ ਹਿਸਾਬ ਨਾਲ, ਅਤੇ ਅੰਗਰੇਜ਼ੀ ਜਿਸ ਨੂੰ ਤੁਸੀਂ ਲੁਕਾ ਸਕਦੇ ਹੋ।'],
      },
    ],
    subjects: ['French for travel', 'French phrases', 'French conversation'],
  },
  'poser-un-lapin': {
    title: {
      en: '100 French expressions and idioms: an interactive book',
      fr: '100 expressions françaises expliquées : livre interactif',
    },
    description: {
      en: '100 French expressions and idioms, each with a drawing, its meaning, examples and how to use it, in an interactive book with 77 exercises and games.',
      fr: '100 expressions françaises avec leur dessin, leur sens, des exemples et 77 exercices, dans un livre interactif. Les explications sont en anglais.',
    },
    level: ['A2 to C1', 'A2 à C1', 'A2 से C1', 'A2 ਤੋਂ C1'],
    text: [
      [
        'In French, someone who does not come to a date has “put down a rabbit”. When you give up a riddle, you give your tongue to the cat. You know every word, and you understand nothing: that is what an expression is. This book has the hundred that you will hear at work, among friends and in films, and none that only grandparents say.',
        'En français, quelqu’un qui ne vient pas à un rendez-vous « pose un lapin ». Quand on renonce à une devinette, on donne sa langue au chat. Vous connaissez tous les mots, et vous ne comprenez rien : c’est cela, une expression. Ce livre réunit les cent que vous entendrez au travail, entre amis et dans les films, et aucune de celles que plus personne ne dit.',
        'फ़्रेंच में जो इंसान मिलने नहीं आता, वह “ख़रगोश रख देता है”। जब आप पहेली से हार मान लेते हैं, तो अपनी जीभ बिल्ली को दे देते हैं। हर शब्द आपको आता है, और समझ कुछ नहीं आता: मुहावरा यही होता है। इस किताब में वे सौ मुहावरे हैं जो आप दफ़्तर में, दोस्तों के बीच और फ़िल्मों में सुनेंगे, और ऐसा एक भी नहीं जो अब कोई नहीं बोलता।',
        'ਫ਼ਰਾਂਸੀਸੀ ਵਿੱਚ ਜਿਹੜਾ ਮਿਲਣ ਨਹੀਂ ਆਉਂਦਾ, ਉਹ “ਖ਼ਰਗੋਸ਼ ਰੱਖ ਦਿੰਦਾ ਹੈ”। ਜਦੋਂ ਤੁਸੀਂ ਬੁਝਾਰਤ ਤੋਂ ਹਾਰ ਮੰਨ ਲੈਂਦੇ ਹੋ, ਤਾਂ ਆਪਣੀ ਜੀਭ ਬਿੱਲੀ ਨੂੰ ਦੇ ਦਿੰਦੇ ਹੋ। ਹਰ ਸ਼ਬਦ ਤੁਹਾਨੂੰ ਆਉਂਦਾ ਹੈ, ਅਤੇ ਸਮਝ ਕੁਝ ਨਹੀਂ ਆਉਂਦਾ: ਮੁਹਾਵਰਾ ਇਹੀ ਹੁੰਦਾ ਹੈ। ਇਸ ਕਿਤਾਬ ਵਿੱਚ ਉਹ ਸੌ ਮੁਹਾਵਰੇ ਹਨ ਜੋ ਤੁਸੀਂ ਕੰਮ ਉੱਤੇ, ਦੋਸਤਾਂ ਵਿੱਚ ਅਤੇ ਫ਼ਿਲਮਾਂ ਵਿੱਚ ਸੁਣੋਗੇ, ਅਤੇ ਅਜਿਹਾ ਇੱਕ ਵੀ ਨਹੀਂ ਜੋ ਹੁਣ ਕੋਈ ਨਹੀਂ ਬੋਲਦਾ।',
      ],
      [
        'Each page says when you can use the expression: with everyone, with friends, or never in front of your boss. It also shows the small word that people get wrong, because an expression is a block: change one word and the smile stops. Then you guess, find, sort and tell a story, and you can go through the hundred by theme or by letter.',
        'Chaque page dit quand employer l’expression : avec tout le monde, entre amis, ou jamais devant son patron. Elle montre aussi le petit mot sur lequel on se trompe, car une expression est un bloc : changez un seul mot, et le sourire disparaît. Ensuite, vous devinez, vous cherchez, vous triez, vous racontez une histoire, et vous pouvez parcourir les cent par thème ou par lettre.',
        'हर पन्ना बताता है कि मुहावरा कब बोलना है: सबके साथ, दोस्तों के बीच, या बॉस के सामने कभी नहीं। वह छोटा-सा शब्द भी दिखाया जाता है जिसमें लोग ग़लती करते हैं, क्योंकि मुहावरा एक पूरा टुकड़ा होता है: एक शब्द बदलिए और मज़ा ख़त्म। फिर आप अंदाज़ा लगाते हैं, ढूँढते हैं, छाँटते हैं, एक कहानी सुनाते हैं, और सौ के सौ मुहावरे विषय या अक्षर के हिसाब से देख सकते हैं।',
        'ਹਰ ਪੰਨਾ ਦੱਸਦਾ ਹੈ ਕਿ ਮੁਹਾਵਰਾ ਕਦੋਂ ਬੋਲਣਾ ਹੈ: ਸਾਰਿਆਂ ਨਾਲ, ਦੋਸਤਾਂ ਵਿੱਚ, ਜਾਂ ਬੌਸ ਦੇ ਸਾਹਮਣੇ ਕਦੇ ਨਹੀਂ। ਉਹ ਛੋਟਾ ਜਿਹਾ ਸ਼ਬਦ ਵੀ ਵਿਖਾਇਆ ਜਾਂਦਾ ਹੈ ਜਿਸ ਵਿੱਚ ਲੋਕ ਗ਼ਲਤੀ ਕਰਦੇ ਹਨ, ਕਿਉਂਕਿ ਮੁਹਾਵਰਾ ਇੱਕ ਪੂਰਾ ਟੁਕੜਾ ਹੁੰਦਾ ਹੈ: ਇੱਕ ਸ਼ਬਦ ਬਦਲੋ ਅਤੇ ਮਜ਼ਾ ਖ਼ਤਮ। ਫਿਰ ਤੁਸੀਂ ਅੰਦਾਜ਼ਾ ਲਾਉਂਦੇ ਹੋ, ਲੱਭਦੇ ਹੋ, ਛਾਂਟਦੇ ਹੋ, ਇੱਕ ਕਹਾਣੀ ਸੁਣਾਉਂਦੇ ਹੋ, ਅਤੇ ਸੌ ਦੇ ਸੌ ਮੁਹਾਵਰੇ ਵਿਸ਼ੇ ਜਾਂ ਅੱਖਰ ਦੇ ਹਿਸਾਬ ਨਾਲ ਵੇਖ ਸਕਦੇ ਹੋ।',
      ],
    ],
    parts: [
      {
        name: ['Animals and food', 'Les animaux et la table', 'जानवर और खाना', 'ਜਾਨਵਰ ਅਤੇ ਖਾਣਾ'],
        what: ['The rabbit of the one who does not come, the cat in the throat, and what the French put on the table to talk about everything else.', 'Le lapin de celui qui ne vient pas, le chat dans la gorge, et tout ce que les Français mettent sur la table pour parler d’autre chose.', 'न आने वाले का ख़रगोश, गले की बिल्ली, और खाने की वे चीज़ें जिनसे फ़्रांसीसी बाक़ी हर बात कहते हैं।', 'ਨਾ ਆਉਣ ਵਾਲੇ ਦਾ ਖ਼ਰਗੋਸ਼, ਗਲੇ ਦੀ ਬਿੱਲੀ, ਅਤੇ ਖਾਣੇ ਦੀਆਂ ਉਹ ਚੀਜ਼ਾਂ ਜਿਨ੍ਹਾਂ ਨਾਲ ਫ਼ਰਾਂਸੀਸੀ ਲੋਕ ਬਾਕੀ ਹਰ ਗੱਲ ਕਹਿੰਦੇ ਹਨ।'],
      },
      {
        name: ['The body and clothes', 'Le corps et les vêtements', 'शरीर और कपड़े', 'ਸਰੀਰ ਅਤੇ ਕੱਪੜੇ'],
        what: ['From head to foot, then through the wardrobe: twenty ways to help, to annoy, to run away and to take the blame.', 'De la tête aux pieds, puis dans l’armoire : vingt façons d’aider, d’agacer, de s’enfuir ou de payer pour les autres.', 'सिर से पैर तक, फिर अलमारी में: मदद करने, तंग करने, भाग जाने और दूसरों का दोष अपने सिर लेने के बीस मुहावरे।', 'ਸਿਰ ਤੋਂ ਪੈਰਾਂ ਤੱਕ, ਫਿਰ ਅਲਮਾਰੀ ਵਿੱਚ: ਮਦਦ ਕਰਨ, ਤੰਗ ਕਰਨ, ਭੱਜ ਜਾਣ ਅਤੇ ਦੂਜਿਆਂ ਦਾ ਦੋਸ਼ ਆਪਣੇ ਸਿਰ ਲੈਣ ਦੇ ਵੀਹ ਮੁਹਾਵਰੇ।'],
      },
      {
        name: ['Weather and colours', 'Le ciel et les couleurs', 'मौसम और रंग', 'ਮੌਸਮ ਅਤੇ ਰੰਗ'],
        what: ['Ropes of rain, the moon and the roses, then all the colours of anger, fear and happiness.', 'La pluie, la lune et les roses, puis toutes les couleurs de la colère, de la peur et du bonheur.', 'बारिश, चाँद और गुलाब, फिर गुस्से, डर और ख़ुशी के सारे रंग।', 'ਮੀਂਹ, ਚੰਨ ਅਤੇ ਗੁਲਾਬ, ਫਿਰ ਗੁੱਸੇ, ਡਰ ਅਤੇ ਖ਼ੁਸ਼ੀ ਦੇ ਸਾਰੇ ਰੰਗ।'],
      },
      {
        name: ['Home, work and time', 'La maison, le travail et le temps', 'घर, काम और समय', 'ਘਰ, ਕੰਮ ਅਤੇ ਸਮਾਂ'],
        what: ['Thirty expressions for the house, the office and the clock, with the ones you can keep for a meeting.', 'Trente expressions pour la maison, le bureau et l’horloge, avec celles que l’on peut garder pour une réunion.', 'घर, दफ़्तर और घड़ी के तीस मुहावरे, और उनमें से वे भी जो मीटिंग में बोले जा सकते हैं।', 'ਘਰ, ਦਫ਼ਤਰ ਅਤੇ ਘੜੀ ਦੇ ਤੀਹ ਮੁਹਾਵਰੇ, ਅਤੇ ਉਨ੍ਹਾਂ ਵਿੱਚੋਂ ਉਹ ਵੀ ਜੋ ਮੀਟਿੰਗ ਵਿੱਚ ਬੋਲੇ ਜਾ ਸਕਦੇ ਹਨ।'],
      },
      {
        name: ['Between people', 'Entre nous', 'लोगों के बीच', 'ਲੋਕਾਂ ਵਿਚਕਾਰ'],
        what: ['To sulk, to have had enough, to fall in love too often, to cheer a friend on. Some come from Quebec, Belgium and Africa.', 'Bouder, en avoir assez, tomber trop souvent amoureux, encourager un ami. Certaines viennent du Québec, de Belgique et d’Afrique.', 'मुँह फुलाना, तंग आ जाना, बार-बार प्यार में पड़ना, दोस्त का हौसला बढ़ाना। कुछ मुहावरे क्यूबेक, बेल्जियम और अफ़्रीका के हैं।', 'ਮੂੰਹ ਵੱਟਣਾ, ਤੰਗ ਆ ਜਾਣਾ, ਵਾਰ-ਵਾਰ ਪਿਆਰ ਵਿੱਚ ਪੈਣਾ, ਦੋਸਤ ਦਾ ਹੌਸਲਾ ਵਧਾਉਣਾ। ਕੁਝ ਮੁਹਾਵਰੇ ਕਿਊਬੈਕ, ਬੈਲਜੀਅਮ ਅਤੇ ਅਫ਼ਰੀਕਾ ਦੇ ਹਨ।'],
      },
      {
        name: ['The hundred together', 'Les cent réunies', 'सौ के सौ एक साथ', 'ਸੌ ਦੇ ਸੌ ਇਕੱਠੇ'],
        what: ['One wall with all the drawings, two lists, by theme and by letter, and the last games.', 'Un mur avec tous les dessins, deux listes, par thème et par lettre, et les derniers jeux.', 'सारे चित्रों की एक दीवार, विषय और अक्षर के हिसाब से दो सूचियाँ, और आख़िरी खेल।', 'ਸਾਰੇ ਚਿੱਤਰਾਂ ਦੀ ਇੱਕ ਕੰਧ, ਵਿਸ਼ੇ ਅਤੇ ਅੱਖਰ ਦੇ ਹਿਸਾਬ ਨਾਲ ਦੋ ਸੂਚੀਆਂ, ਅਤੇ ਆਖ਼ਰੀ ਖੇਡਾਂ।'],
      },
    ],
    subjects: ['French idioms', 'French expressions', 'French vocabulary'],
  },
  'parler-sans-hesiter': {
    title: {
      en: 'Speak French fluently: 12 keys, an interactive book',
      fr: 'Parler français couramment : 12 clés, livre interactif',
    },
    description: {
      en: 'An interactive book to speak French without stopping at every word: 12 keys, tips for the same day, 75 exercises and a 30-day speaking programme.',
      fr: 'Un livre interactif pour parler français sans hésiter : 12 clés, des astuces, 75 exercices et un programme de 30 jours. Explications en anglais.',
    },
    level: ['A2 to B2', 'A2 à B2', 'A2 से B2', 'A2 ਤੋਂ B2'],
    text: [
      [
        'You know more French than you can say. When you speak, you look for a word, you go silent, and the conversation goes on without you. This book is about that moment. Fluency is not speed, and it is not a perfect accent: it is groups of words that come out in one piece, and always something to say while you look for the rest.',
        'Vous savez plus de français que vous n’arrivez à en dire. Quand vous parlez, vous cherchez un mot, vous vous taisez, et la conversation continue sans vous. Ce livre s’occupe de ce moment-là. Parler couramment, ce n’est ni parler vite ni avoir un accent parfait : c’est dire des groupes de mots d’un seul élan, et toujours avoir quelque chose à dire pendant que vous cherchez la suite.',
        'आपको जितनी फ़्रेंच आती है, उतनी आप बोल नहीं पाते। बोलते समय आप कोई शब्द ढूँढते हैं, चुप हो जाते हैं, और बातचीत आपके बिना आगे बढ़ जाती है। यह किताब उसी पल के बारे में है। धाराप्रवाह बोलने का मतलब न तेज़ बोलना है, न बिल्कुल सही उच्चारण: इसका मतलब है शब्दों के समूह एक साँस में बोलना, और बाक़ी ढूँढते समय भी कुछ न कुछ कहते रहना।',
        'ਤੁਹਾਨੂੰ ਜਿੰਨੀ ਫ਼ਰਾਂਸੀਸੀ ਆਉਂਦੀ ਹੈ, ਓਨੀ ਤੁਸੀਂ ਬੋਲ ਨਹੀਂ ਪਾਉਂਦੇ। ਬੋਲਦੇ ਸਮੇਂ ਤੁਸੀਂ ਕੋਈ ਸ਼ਬਦ ਲੱਭਦੇ ਹੋ, ਚੁੱਪ ਹੋ ਜਾਂਦੇ ਹੋ, ਅਤੇ ਗੱਲਬਾਤ ਤੁਹਾਡੇ ਬਿਨਾਂ ਅੱਗੇ ਵਧ ਜਾਂਦੀ ਹੈ। ਇਹ ਕਿਤਾਬ ਉਸੇ ਪਲ ਬਾਰੇ ਹੈ। ਰਵਾਨੀ ਨਾਲ ਬੋਲਣ ਦਾ ਮਤਲਬ ਨਾ ਤੇਜ਼ ਬੋਲਣਾ ਹੈ, ਨਾ ਬਿਲਕੁਲ ਸਹੀ ਉਚਾਰਨ: ਇਸ ਦਾ ਮਤਲਬ ਹੈ ਸ਼ਬਦਾਂ ਦੇ ਸਮੂਹ ਇੱਕ ਸਾਹ ਵਿੱਚ ਬੋਲਣਾ, ਅਤੇ ਬਾਕੀ ਲੱਭਦੇ ਸਮੇਂ ਵੀ ਕੁਝ ਨਾ ਕੁਝ ਕਹਿੰਦੇ ਰਹਿਣਾ।',
      ],
      [
        'Each key has short lessons, exercises and a tip to try the same day. Then the book goes silent and you speak: thirty seconds against the clock, then sixty, then ninety; a story told three times, faster each time; a word to explain without saying it; a sentence to say with the voice, then alone. A curve keeps every try, and your recordings stay on your device.',
        'Chaque clé contient des leçons courtes, des exercices et une astuce à essayer le jour même. Puis le livre se tait, et c’est vous qui parlez : trente secondes contre la montre, puis soixante, puis quatre-vingt-dix ; une histoire racontée trois fois, de plus en plus vite ; un mot à expliquer sans le dire ; une phrase à dire en même temps que la voix, puis sans elle. Une courbe garde chaque essai, et vos enregistrements restent sur votre appareil.',
        'हर कुंजी में छोटे पाठ, अभ्यास और उसी दिन आज़माने लायक एक तरकीब है। फिर किताब चुप हो जाती है और आप बोलते हैं: घड़ी के सामने तीस सेकंड, फिर साठ, फिर नब्बे; एक कहानी तीन बार, हर बार कम समय में; एक शब्द, जिसे बोले बिना समझाना है; एक वाक्य, पहले आवाज़ के साथ, फिर अकेले। एक रेखा आपकी हर कोशिश दर्ज करती है, और आपकी रिकॉर्डिंग आपके डिवाइस पर ही रहती है।',
        'ਹਰ ਕੁੰਜੀ ਵਿੱਚ ਛੋਟੇ ਪਾਠ, ਅਭਿਆਸ ਅਤੇ ਉਸੇ ਦਿਨ ਅਜ਼ਮਾਉਣ ਵਾਲਾ ਇੱਕ ਨੁਕਤਾ ਹੈ। ਫਿਰ ਕਿਤਾਬ ਚੁੱਪ ਹੋ ਜਾਂਦੀ ਹੈ ਅਤੇ ਤੁਸੀਂ ਬੋਲਦੇ ਹੋ: ਘੜੀ ਦੇ ਸਾਹਮਣੇ ਤੀਹ ਸਕਿੰਟ, ਫਿਰ ਸੱਠ, ਫਿਰ ਨੱਬੇ; ਇੱਕ ਕਹਾਣੀ ਤਿੰਨ ਵਾਰ, ਹਰ ਵਾਰ ਘੱਟ ਸਮੇਂ ਵਿੱਚ; ਇੱਕ ਸ਼ਬਦ, ਜਿਸ ਨੂੰ ਬੋਲੇ ਬਿਨਾਂ ਸਮਝਾਉਣਾ ਹੈ; ਇੱਕ ਵਾਕ, ਪਹਿਲਾਂ ਆਵਾਜ਼ ਦੇ ਨਾਲ, ਫਿਰ ਇਕੱਲੇ। ਇੱਕ ਰੇਖਾ ਤੁਹਾਡੀ ਹਰ ਕੋਸ਼ਿਸ਼ ਦਰਜ ਕਰਦੀ ਹੈ, ਅਤੇ ਤੁਹਾਡੀਆਂ ਰਿਕਾਰਡਿੰਗਾਂ ਤੁਹਾਡੇ ਡਿਵਾਈਸ ਉੱਤੇ ਹੀ ਰਹਿੰਦੀਆਂ ਹਨ।',
      ],
    ],
    parts: [
      {
        name: ['Start, and speak in blocks', 'Se lancer et parler par blocs', 'शुरू करना और समूहों में बोलना', 'ਸ਼ੁਰੂ ਕਰਨਾ ਅਤੇ ਸਮੂਹਾਂ ਵਿੱਚ ਬੋਲਣਾ'],
        what: ['The first ten seconds, three sentences that are always ready, and the blocks French people say without thinking.', 'Les dix premières secondes, trois phrases toujours prêtes, et les blocs que les Français disent sans y penser.', 'पहले दस सेकंड, हमेशा तैयार तीन वाक्य, और वे शब्द-समूह जिन्हें फ़्रांसीसी बिना सोचे बोलते हैं।', 'ਪਹਿਲੇ ਦਸ ਸਕਿੰਟ, ਹਮੇਸ਼ਾ ਤਿਆਰ ਤਿੰਨ ਵਾਕ, ਅਤੇ ਉਹ ਸ਼ਬਦ-ਸਮੂਹ ਜੋ ਫ਼ਰਾਂਸੀਸੀ ਲੋਕ ਬਿਨਾਂ ਸੋਚੇ ਬੋਲਦੇ ਹਨ।'],
      },
      {
        name: ['When the word will not come', 'Quand le mot ne vient pas', 'जब शब्द याद न आए', 'ਜਦੋਂ ਸ਼ਬਦ ਯਾਦ ਨਾ ਆਵੇ'],
        what: ['How to gain time (alors, du coup, enfin) and five ways to say a thing whose name you do not know.', 'Gagner du temps (alors, du coup, enfin) et cinq façons de dire une chose dont on ignore le nom.', 'समय कैसे पाएँ (alors, du coup, enfin) और जिस चीज़ का नाम न पता हो, उसे बताने के पाँच तरीके।', 'ਸਮਾਂ ਕਿਵੇਂ ਲਈਏ (alors, du coup, enfin) ਅਤੇ ਜਿਸ ਚੀਜ਼ ਦਾ ਨਾਂ ਨਾ ਪਤਾ ਹੋਵੇ, ਉਸ ਨੂੰ ਦੱਸਣ ਦੇ ਪੰਜ ਤਰੀਕੇ।'],
      },
      {
        name: ['French as it is spoken', 'Le français tel qu’on le parle', 'बोलचाल की फ़्रेंच', 'ਬੋਲਚਾਲ ਦੀ ਫ਼ਰਾਂਸੀਸੀ'],
        what: ['The rhythm, the liaisons, the e that falls, and what people swallow: chais pas, t’as vu, y a du monde.', 'Le rythme, les liaisons, le e qui tombe, et ce que les gens avalent : chais pas, t’as vu, y a du monde.', 'लय, लिएज़ों, ग़ायब हो जाने वाला e, और वे शब्द जिन्हें लोग खा जाते हैं: chais pas, t’as vu, y a du monde।', 'ਲੈਅ, ਲਿਏਜ਼ੋਂ, ਗ਼ਾਇਬ ਹੋ ਜਾਣ ਵਾਲਾ e, ਅਤੇ ਉਹ ਸ਼ਬਦ ਜੋ ਲੋਕ ਖਾ ਜਾਂਦੇ ਹਨ: chais pas, t’as vu, y a du monde।'],
      },
      {
        name: ['Conversation and opinions', 'La conversation et les opinions', 'बातचीत और राय', 'ਗੱਲਬਾਤ ਅਤੇ ਰਾਏ'],
        what: ['Ask, react, keep the talk going, leave politely, and disagree without a quarrel.', 'Questionner, réagir, relancer, partir poliment, et ne pas être d’accord sans se fâcher.', 'सवाल पूछना, प्रतिक्रिया देना, बात आगे बढ़ाना, शिष्टता से विदा लेना, और बिना झगड़े असहमत होना।', 'ਸਵਾਲ ਪੁੱਛਣਾ, ਪ੍ਰਤੀਕਿਰਿਆ ਦੇਣਾ, ਗੱਲ ਅੱਗੇ ਵਧਾਉਣਾ, ਨਿਮਰਤਾ ਨਾਲ ਵਿਦਾ ਲੈਣਾ, ਅਤੇ ਬਿਨਾਂ ਝਗੜੇ ਅਸਹਿਮਤ ਹੋਣਾ।'],
      },
      {
        name: ['Tell a story, and mend a mistake', 'Raconter, et se rattraper', 'कहानी सुनाना और ग़लती सँभालना', 'ਕਹਾਣੀ ਸੁਣਾਉਣਾ ਅਤੇ ਗ਼ਲਤੀ ਸੰਭਾਲਣਾ'],
        what: ['Four moments for any story, and one small word to correct yourself and go on.', 'Quatre moments pour n’importe quelle histoire, et un petit mot pour se corriger et continuer.', 'किसी भी कहानी के चार पड़ाव, और ख़ुद को सुधारकर आगे बढ़ने के लिए एक छोटा-सा शब्द।', 'ਕਿਸੇ ਵੀ ਕਹਾਣੀ ਦੇ ਚਾਰ ਪੜਾਅ, ਅਤੇ ਆਪਣੇ ਆਪ ਨੂੰ ਸੁਧਾਰ ਕੇ ਅੱਗੇ ਵਧਣ ਲਈ ਇੱਕ ਛੋਟਾ ਜਿਹਾ ਸ਼ਬਦ।'],
      },
      {
        name: ['Real life, and thirty days', 'La vraie vie, et trente jours', 'असली ज़िंदगी और तीस दिन', 'ਅਸਲ ਜ਼ਿੰਦਗੀ ਅਤੇ ਤੀਹ ਦਿਨ'],
        what: ['The phone, a noisy table, a meeting, a joke. Then a programme of ten minutes a day, with a task for each day.', 'Le téléphone, une table bruyante, une réunion, une blague. Puis un programme de dix minutes par jour, avec une tâche pour chaque jour.', 'फ़ोन, शोर वाली मेज़, मीटिंग, मज़ाक़। फिर रोज़ दस मिनट का कार्यक्रम, हर दिन के लिए एक काम के साथ।', 'ਫ਼ੋਨ, ਰੌਲੇ ਵਾਲਾ ਮੇਜ਼, ਮੀਟਿੰਗ, ਮਜ਼ਾਕ। ਫਿਰ ਰੋਜ਼ ਦਸ ਮਿੰਟ ਦਾ ਪ੍ਰੋਗਰਾਮ, ਹਰ ਦਿਨ ਲਈ ਇੱਕ ਕੰਮ ਦੇ ਨਾਲ।'],
      },
    ],
    subjects: ['French speaking', 'French fluency', 'French conversation'],
  },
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
  'tcf-canada-oral': {
    title: {
      en: 'TCF Canada speaking book: tasks 2 and 3, with model answers',
      fr: 'TCF Canada, expression orale : le livre interactif',
    },
    description: {
      en: 'An interactive book for the TCF Canada speaking test, tasks 2 and 3: the method, 15 role plays, 10 themes with arguments, 195 words and 107 exercises.',
      fr: 'Un livre interactif pour l’expression orale du TCF Canada, tâches 2 et 3 : la méthode, 15 jeux de rôle, 10 thèmes et 107 exercices. Explications en anglais.',
    },
    level: ['B1 to C1', 'B1 à C1', 'B1 से C1', 'B1 ਤੋਂ C1'],
    text: [
      [
        'The speaking test of the TCF Canada lasts twelve minutes, face to face with an examiner. In Task 2, you are the one who asks the questions, in a scene of everyday life. In Task 3, you defend an opinion without any time to prepare. This book trains you for these two tasks, and each one starts with a method you can use again on the day of the test.',
        'L’expression orale du TCF Canada dure douze minutes, face à un examinateur. À la tâche 2, c’est vous qui posez les questions, dans une scène de la vie quotidienne. À la tâche 3, vous défendez une opinion sans temps de préparation. Ce livre vous entraîne à ces deux tâches, et chacune commence par une méthode que vous pourrez réutiliser le jour de l’examen.',
        'TCF Canada की बोलने की परीक्षा बारह मिनट की होती है, परीक्षक के आमने-सामने। टास्क 2 में सवाल आप पूछते हैं, रोज़मर्रा के किसी दृश्य में। टास्क 3 में आप बिना तैयारी के समय के अपनी राय का बचाव करते हैं। यह किताब इन दोनों टास्क की तैयारी कराती है, और हर टास्क एक ऐसे तरीके से शुरू होता है जो परीक्षा के दिन काम आएगा।',
        'TCF Canada ਦੀ ਬੋਲਣ ਦੀ ਪ੍ਰੀਖਿਆ ਬਾਰਾਂ ਮਿੰਟ ਦੀ ਹੁੰਦੀ ਹੈ, ਪ੍ਰੀਖਿਅਕ ਦੇ ਆਹਮੋ-ਸਾਹਮਣੇ। ਟਾਸਕ 2 ਵਿੱਚ ਸਵਾਲ ਤੁਸੀਂ ਪੁੱਛਦੇ ਹੋ, ਰੋਜ਼ਾਨਾ ਜ਼ਿੰਦਗੀ ਦੇ ਕਿਸੇ ਦ੍ਰਿਸ਼ ਵਿੱਚ। ਟਾਸਕ 3 ਵਿੱਚ ਤੁਸੀਂ ਬਿਨਾਂ ਤਿਆਰੀ ਦੇ ਸਮੇਂ ਦੇ ਆਪਣੀ ਰਾਏ ਦਾ ਪੱਖ ਰੱਖਦੇ ਹੋ। ਇਹ ਕਿਤਾਬ ਇਨ੍ਹਾਂ ਦੋਵਾਂ ਟਾਸਕਾਂ ਦੀ ਤਿਆਰੀ ਕਰਾਉਂਦੀ ਹੈ, ਅਤੇ ਹਰ ਟਾਸਕ ਇੱਕ ਅਜਿਹੇ ਤਰੀਕੇ ਨਾਲ ਸ਼ੁਰੂ ਹੁੰਦਾ ਹੈ ਜੋ ਪ੍ਰੀਖਿਆ ਵਾਲੇ ਦਿਨ ਕੰਮ ਆਵੇਗਾ।',
      ],
      [
        'Then you speak. You choose your questions, start the clock and play the scene aloud: the page shows the French, and what the examiner answers, only once you have said it. For Task 3, you build a plan with two arguments and a nuance, then you talk while a line shows where you should be. You can record yourself and listen again at once: the recording stays on your device.',
        'Ensuite, vous parlez. Vous choisissez vos questions, vous lancez l’horloge et vous jouez la scène à voix haute : la page ne montre le français, et la réponse de l’examinateur, qu’une fois que vous l’avez dit. Pour la tâche 3, vous préparez un plan avec deux arguments et une nuance, puis vous parlez pendant qu’une ligne vous indique où vous devriez en être. Vous pouvez vous enregistrer et vous réécouter aussitôt : l’enregistrement reste sur votre appareil.',
        'फिर आप बोलते हैं। आप अपने सवाल चुनते हैं, घड़ी चलाते हैं और दृश्य को ज़ोर से बोलकर निभाते हैं: पन्ना फ़्रेंच वाक्य और परीक्षक का जवाब तभी दिखाता है जब आप बोल चुके हों। टास्क 3 के लिए आप दो तर्कों और एक बारीकी वाली योजना बनाते हैं, फिर बोलते हैं और एक रेखा बताती है कि अब तक आपको कहाँ पहुँचना चाहिए। आप अपनी आवाज़ रिकॉर्ड करके तुरंत सुन सकते हैं: रिकॉर्डिंग आपके डिवाइस पर ही रहती है।',
        'ਫਿਰ ਤੁਸੀਂ ਬੋਲਦੇ ਹੋ। ਤੁਸੀਂ ਆਪਣੇ ਸਵਾਲ ਚੁਣਦੇ ਹੋ, ਘੜੀ ਚਲਾਉਂਦੇ ਹੋ ਅਤੇ ਦ੍ਰਿਸ਼ ਨੂੰ ਉੱਚੀ ਬੋਲ ਕੇ ਨਿਭਾਉਂਦੇ ਹੋ: ਪੰਨਾ ਫ਼ਰਾਂਸੀਸੀ ਵਾਕ ਅਤੇ ਪ੍ਰੀਖਿਅਕ ਦਾ ਜਵਾਬ ਉਦੋਂ ਹੀ ਵਿਖਾਉਂਦਾ ਹੈ ਜਦੋਂ ਤੁਸੀਂ ਬੋਲ ਚੁੱਕੇ ਹੋਵੋ। ਟਾਸਕ 3 ਲਈ ਤੁਸੀਂ ਦੋ ਦਲੀਲਾਂ ਅਤੇ ਇੱਕ ਬਾਰੀਕੀ ਵਾਲੀ ਯੋਜਨਾ ਬਣਾਉਂਦੇ ਹੋ, ਫਿਰ ਬੋਲਦੇ ਹੋ ਅਤੇ ਇੱਕ ਰੇਖਾ ਦੱਸਦੀ ਹੈ ਕਿ ਹੁਣ ਤੱਕ ਤੁਹਾਨੂੰ ਕਿੱਥੇ ਪਹੁੰਚਣਾ ਚਾਹੀਦਾ ਹੈ। ਤੁਸੀਂ ਆਪਣੀ ਆਵਾਜ਼ ਰਿਕਾਰਡ ਕਰਕੇ ਤੁਰੰਤ ਸੁਣ ਸਕਦੇ ਹੋ: ਰਿਕਾਰਡਿੰਗ ਤੁਹਾਡੇ ਡਿਵਾਈਸ ਉੱਤੇ ਹੀ ਰਹਿੰਦੀ ਹੈ।',
      ],
    ],
    parts: [
      {
        name: ['The test at a glance', 'L’épreuve en un coup d’œil', 'परीक्षा एक नज़र में', 'ਪ੍ਰੀਖਿਆ ਇੱਕ ਨਜ਼ਰ ਵਿੱਚ'],
        what: ['The three tasks in twelve minutes, and what the examiner listens for.', 'Les trois tâches en douze minutes, et ce que l’examinateur écoute.', 'बारह मिनट में तीनों टास्क, और परीक्षक किस बात पर ध्यान देता है।', 'ਬਾਰਾਂ ਮਿੰਟਾਂ ਵਿੱਚ ਤਿੰਨੇ ਟਾਸਕ, ਅਤੇ ਪ੍ਰੀਖਿਅਕ ਕਿਸ ਗੱਲ ਉੱਤੇ ਧਿਆਨ ਦਿੰਦਾ ਹੈ।'],
      },
      {
        name: ['Task 2: you ask the questions', 'Tâche 2 : c’est vous qui posez les questions', 'टास्क 2: सवाल आप पूछते हैं', 'ਟਾਸਕ 2: ਸਵਾਲ ਤੁਸੀਂ ਪੁੱਛਦੇ ਹੋ'],
        what: ['The method, then fifteen scenes: to find a flat, a job, a school, to prepare a trip, to return a purchase, to adopt a pet. Fourteen questions for each one.', 'La méthode, puis quinze scènes : trouver un logement, un emploi, une école, préparer un voyage, rapporter un achat, adopter un animal. Quatorze questions pour chacune.', 'तरीका, फिर पंद्रह दृश्य: घर, नौकरी या स्कूल ढूँढना, यात्रा की तैयारी करना, ख़रीदी हुई चीज़ लौटाना, पालतू जानवर गोद लेना। हर दृश्य के लिए चौदह सवाल।', 'ਤਰੀਕਾ, ਫਿਰ ਪੰਦਰਾਂ ਦ੍ਰਿਸ਼: ਘਰ, ਨੌਕਰੀ ਜਾਂ ਸਕੂਲ ਲੱਭਣਾ, ਯਾਤਰਾ ਦੀ ਤਿਆਰੀ ਕਰਨਾ, ਖ਼ਰੀਦੀ ਹੋਈ ਚੀਜ਼ ਵਾਪਸ ਕਰਨਾ, ਪਾਲਤੂ ਜਾਨਵਰ ਗੋਦ ਲੈਣਾ। ਹਰ ਦ੍ਰਿਸ਼ ਲਈ ਚੌਦਾਂ ਸਵਾਲ।'],
      },
      {
        name: ['Task 3: you defend an opinion', 'Tâche 3 : vous défendez une opinion', 'टास्क 3: आप अपनी राय का बचाव करते हैं', 'ਟਾਸਕ 3: ਤੁਸੀਂ ਆਪਣੀ ਰਾਏ ਦਾ ਪੱਖ ਰੱਖਦੇ ਹੋ'],
        what: ['Seven simple structures to learn by heart, then ten themes with fifty questions and eighty arguments: work, school, family, health, cities, money.', 'Sept structures simples à mémoriser, puis dix thèmes avec cinquante questions et quatre-vingts arguments : le travail, l’école, la famille, la santé, la ville, l’argent.', 'याद करने के लिए सात आसान ढाँचे, फिर दस विषय, पचास सवाल और अस्सी तर्क: काम, स्कूल, परिवार, सेहत, शहर, पैसा।', 'ਯਾਦ ਕਰਨ ਲਈ ਸੱਤ ਸੌਖੇ ਢਾਂਚੇ, ਫਿਰ ਦਸ ਵਿਸ਼ੇ, ਪੰਜਾਹ ਸਵਾਲ ਅਤੇ ਅੱਸੀ ਦਲੀਲਾਂ: ਕੰਮ, ਸਕੂਲ, ਪਰਿਵਾਰ, ਸਿਹਤ, ਸ਼ਹਿਰ, ਪੈਸਾ।'],
      },
      {
        name: ['The words to know', 'Les mots à connaître', 'ज़रूरी शब्द', 'ਜ਼ਰੂਰੀ ਸ਼ਬਦ'],
        what: ['195 words and expressions, each one with an example, in thirteen lists that each have an exercise.', '195 mots et expressions, chacun avec un exemple, en treize listes suivies d’un exercice.', '195 शब्द और वाक्यांश, हर एक के साथ एक उदाहरण, तेरह सूचियों में, और हर सूची के बाद एक अभ्यास।', '195 ਸ਼ਬਦ ਅਤੇ ਵਾਕਾਂਸ਼, ਹਰ ਇੱਕ ਨਾਲ ਇੱਕ ਉਦਾਹਰਣ, ਤੇਰਾਂ ਸੂਚੀਆਂ ਵਿੱਚ, ਅਤੇ ਹਰ ਸੂਚੀ ਤੋਂ ਬਾਅਦ ਇੱਕ ਅਭਿਆਸ।'],
      },
      {
        name: ['The day of the test', 'Le jour de l’examen', 'परीक्षा का दिन', 'ਪ੍ਰੀਖਿਆ ਦਾ ਦਿਨ'],
        what: ['The phrases that save you when your mind goes blank, a plan of four weeks, and a mock test of twelve minutes.', 'Les formules qui vous sauvent en cas de trou de mémoire, un plan de quatre semaines et une épreuve blanche de douze minutes.', 'दिमाग़ ख़ाली हो जाए तो काम आने वाले वाक्य, चार हफ़्तों की योजना और बारह मिनट की अभ्यास परीक्षा।', 'ਦਿਮਾਗ਼ ਖ਼ਾਲੀ ਹੋ ਜਾਵੇ ਤਾਂ ਕੰਮ ਆਉਣ ਵਾਲੇ ਵਾਕ, ਚਾਰ ਹਫ਼ਤਿਆਂ ਦੀ ਯੋਜਨਾ ਅਤੇ ਬਾਰਾਂ ਮਿੰਟਾਂ ਦੀ ਅਭਿਆਸ ਪ੍ਰੀਖਿਆ।'],
      },
    ],
    subjects: ['TCF Canada', 'French speaking', 'French exam preparation'],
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
