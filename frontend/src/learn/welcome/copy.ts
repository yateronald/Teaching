// Words of the one-time welcome to the learning space and of its guided tour,
// in the four languages of the learner's interface (see workspace/copy.ts).
import { locale } from '../../locale/core';
import type { Lang } from '../types';

export function welcomeCopy(lang: Lang) {
  const index = lang === 'fr' ? 1 : locale() === 'hi' ? 2 : locale() === 'pa' ? 3 : 0;
  const t = (en: string, fr: string, hi: string, pa: string) => [en, fr, hi, pa][index];
  return {
    // The welcome itself.
    badgeNew: t('New design', 'Nouveau design', 'नया डिज़ाइन', 'ਨਵਾਂ ਡਿਜ਼ਾਈਨ'),
    badgeFirst: t('Welcome', 'Bienvenue', 'स्वागत है', 'ਜੀ ਆਇਆਂ ਨੂੰ'),
    titleNew: t(
      'Welcome to your new learning platform',
      'Bienvenue sur votre nouvelle plateforme d’apprentissage',
      'आपके नए लर्निंग प्लैटफ़ॉर्म में आपका स्वागत है',
      'ਤੁਹਾਡੇ ਨਵੇਂ ਲਰਨਿੰਗ ਪਲੇਟਫਾਰਮ ਵਿੱਚ ਜੀ ਆਇਆਂ ਨੂੰ',
    ),
    titleFirst: (name: string) => t(`Welcome, ${name}!`, `Bienvenue, ${name} !`, `स्वागत है, ${name}!`, `ਜੀ ਆਇਆਂ ਨੂੰ, ${name}!`),
    textNew: t(
      'This is the new design. Everything is easier to find: your path, your courses, practice and exam preparation, in one space. Your progress is exactly where you left it.',
      'Voici le nouveau design. Tout est plus facile à trouver : votre parcours, vos cours, l’entraînement et la préparation à l’examen, dans un seul espace. Votre progression est exactement là où vous l’avez laissée.',
      'यह नया डिज़ाइन है। अब सब कुछ ढूँढना आसान है: आपका पाठ्यक्रम, आपके कोर्स, अभ्यास और परीक्षा की तैयारी, एक ही जगह पर। आपकी प्रगति वहीं है जहाँ आपने छोड़ी थी।',
      'ਇਹ ਨਵਾਂ ਡਿਜ਼ਾਈਨ ਹੈ। ਹੁਣ ਸਭ ਕੁਝ ਲੱਭਣਾ ਸੌਖਾ ਹੈ: ਤੁਹਾਡਾ ਸਿੱਖਣ ਦਾ ਰਾਹ, ਤੁਹਾਡੇ ਕੋਰਸ, ਅਭਿਆਸ ਅਤੇ ਪ੍ਰੀਖਿਆ ਦੀ ਤਿਆਰੀ, ਇੱਕੋ ਥਾਂ। ਤੁਹਾਡੀ ਤਰੱਕੀ ਉੱਥੇ ਹੀ ਹੈ ਜਿੱਥੇ ਤੁਸੀਂ ਛੱਡੀ ਸੀ।',
    ),
    textFirst: t(
      'This is your learning space: your path, your courses, practice and exam preparation, in one place. One minute is enough to see where everything is.',
      'Voici votre espace d’apprentissage : votre parcours, vos cours, l’entraînement et la préparation à l’examen, au même endroit. Une minute suffit pour voir où tout se trouve.',
      'यह आपका लर्निंग स्पेस है: आपका पाठ्यक्रम, आपके कोर्स, अभ्यास और परीक्षा की तैयारी, एक ही जगह पर। सब कुछ कहाँ है, यह देखने के लिए एक मिनट काफ़ी है।',
      'ਇਹ ਤੁਹਾਡੀ ਸਿੱਖਣ ਦੀ ਥਾਂ ਹੈ: ਤੁਹਾਡਾ ਸਿੱਖਣ ਦਾ ਰਾਹ, ਤੁਹਾਡੇ ਕੋਰਸ, ਅਭਿਆਸ ਅਤੇ ਪ੍ਰੀਖਿਆ ਦੀ ਤਿਆਰੀ, ਇੱਕੋ ਥਾਂ। ਸਭ ਕੁਝ ਕਿੱਥੇ ਹੈ, ਇਹ ਦੇਖਣ ਲਈ ਇੱਕ ਮਿੰਟ ਕਾਫ਼ੀ ਹੈ।',
    ),
    // For a teacher or an administrator: what their learners now see.
    textStaff: t(
      'This is the new learning platform, as your learners see it: their path, their courses, practice and exam preparation, in one space. Take a minute to look around, and enjoy.',
      'Voici la nouvelle plateforme d’apprentissage, telle que vos apprenants la voient : leur parcours, leurs cours, l’entraînement et la préparation à l’examen, dans un seul espace. Prenez une minute pour la découvrir.',
      'यह नया लर्निंग प्लैटफ़ॉर्म है, जैसा आपके शिक्षार्थी इसे देखते हैं: उनका पाठ्यक्रम, उनके कोर्स, अभ्यास और परीक्षा की तैयारी, एक ही जगह पर। इसे देखने के लिए एक मिनट निकालें।',
      'ਇਹ ਨਵਾਂ ਲਰਨਿੰਗ ਪਲੇਟਫਾਰਮ ਹੈ, ਜਿਵੇਂ ਤੁਹਾਡੇ ਸਿਖਿਆਰਥੀ ਇਸਨੂੰ ਦੇਖਦੇ ਹਨ: ਉਨ੍ਹਾਂ ਦਾ ਸਿੱਖਣ ਦਾ ਰਾਹ, ਉਨ੍ਹਾਂ ਦੇ ਕੋਰਸ, ਅਭਿਆਸ ਅਤੇ ਪ੍ਰੀਖਿਆ ਦੀ ਤਿਆਰੀ, ਇੱਕੋ ਥਾਂ। ਇਸਨੂੰ ਦੇਖਣ ਲਈ ਇੱਕ ਮਿੰਟ ਕੱਢੋ।',
    ),
    // The same for a team account made after the new design: nothing is "new" for them.
    textStaffFirst: t(
      'This is the learning platform, as your learners see it: their path, their courses, practice and exam preparation, in one space. Take a minute to look around.',
      'Voici la plateforme d’apprentissage, telle que vos apprenants la voient : leur parcours, leurs cours, l’entraînement et la préparation à l’examen, dans un seul espace. Prenez une minute pour la découvrir.',
      'यह लर्निंग प्लैटफ़ॉर्म है, जैसा आपके शिक्षार्थी इसे देखते हैं: उनका पाठ्यक्रम, उनके कोर्स, अभ्यास और परीक्षा की तैयारी, एक ही जगह पर। इसे देखने के लिए एक मिनट निकालें।',
      'ਇਹ ਲਰਨਿੰਗ ਪਲੇਟਫਾਰਮ ਹੈ, ਜਿਵੇਂ ਤੁਹਾਡੇ ਸਿਖਿਆਰਥੀ ਇਸਨੂੰ ਦੇਖਦੇ ਹਨ: ਉਨ੍ਹਾਂ ਦਾ ਸਿੱਖਣ ਦਾ ਰਾਹ, ਉਨ੍ਹਾਂ ਦੇ ਕੋਰਸ, ਅਭਿਆਸ ਅਤੇ ਪ੍ਰੀਖਿਆ ਦੀ ਤਿਆਰੀ, ਇੱਕੋ ਥਾਂ। ਇਸਨੂੰ ਦੇਖਣ ਲਈ ਇੱਕ ਮਿੰਟ ਕੱਢੋ।',
    ),
    start: t('Show me around', 'Faire la visite', 'मुझे दिखाएँ', 'ਮੈਨੂੰ ਦਿਖਾਓ'),
    skip: t('Explore on my own', 'Découvrir par moi-même', 'खुद देखें', 'ਆਪ ਦੇਖੋ'),
    note: t(
      'About one minute. You can open the tour again from the menu.',
      'Environ une minute. Vous pouvez rouvrir la visite depuis le menu.',
      'लगभग एक मिनट। आप मेन्यू से यह परिचय दोबारा खोल सकते हैं।',
      'ਲਗਭਗ ਇੱਕ ਮਿੰਟ। ਤੁਸੀਂ ਮੀਨੂ ਤੋਂ ਇਹ ਜਾਣਕਾਰੀ ਦੁਬਾਰਾ ਖੋਲ੍ਹ ਸਕਦੇ ਹੋ।',
    ),
    // The tour.
    tour: t('Platform tour', 'Visite guidée', 'प्लैटफ़ॉर्म का परिचय', 'ਪਲੇਟਫਾਰਮ ਦੀ ਜਾਣਕਾਰੀ'),
    next: t('Next', 'Suivant', 'आगे', 'ਅੱਗੇ'),
    back: t('Back', 'Retour', 'पीछे', 'ਪਿੱਛੇ'),
    finish: t('Finish', 'Terminer', 'समाप्त करें', 'ਮੁਕੰਮਲ ਕਰੋ'),
    skipTour: t('Close the tour', 'Fermer la visite', 'परिचय बंद करें', 'ਜਾਣਕਾਰੀ ਬੰਦ ਕਰੋ'),
    stepOf: (i: number, n: number) => t(`${i} of ${n}`, `${i} sur ${n}`, `${n} में से ${i}`, `${n} ਵਿੱਚੋਂ ${i}`),
    steps: {
      home: {
        title: t('Start here, every day', 'Commencez ici, chaque jour', 'हर दिन यहीं से शुरू करें', 'ਹਰ ਰੋਜ਼ ਇੱਥੋਂ ਸ਼ੁਰੂ ਕਰੋ'),
        text: t(
          'Your home shows what to do next: where you stopped, your goal for today and what is waiting for you.',
          'Votre accueil montre quoi faire ensuite : là où vous vous êtes arrêté, votre objectif du jour et ce qui vous attend.',
          'आपका होम बताता है कि आगे क्या करना है: आप कहाँ रुके थे, आज का लक्ष्य और क्या बाक़ी है।',
          'ਤੁਹਾਡਾ ਹੋਮ ਦੱਸਦਾ ਹੈ ਕਿ ਅੱਗੇ ਕੀ ਕਰਨਾ ਹੈ: ਤੁਸੀਂ ਕਿੱਥੇ ਰੁਕੇ ਸੀ, ਅੱਜ ਦਾ ਟੀਚਾ ਅਤੇ ਕੀ ਬਾਕੀ ਹੈ।',
        ),
      },
      path: {
        title: t('Your path, step by step', 'Votre parcours, étape par étape', 'आपका पाठ्यक्रम, क़दम-दर-क़दम', 'ਤੁਹਾਡਾ ਸਿੱਖਣ ਦਾ ਰਾਹ, ਕਦਮ-ਦਰ-ਕਦਮ'),
        text: t(
          'Choose a goal and follow its modules in order, from A1 to C2. The level test places you at the right step.',
          'Choisissez un objectif et suivez ses modules dans l’ordre, de A1 à C2. Le test de niveau vous place à la bonne étape.',
          'एक लक्ष्य चुनें और उसके मॉड्यूल क्रम से पूरे करें, A1 से C2 तक। लेवल टेस्ट आपको सही क़दम पर रखता है।',
          'ਇੱਕ ਟੀਚਾ ਚੁਣੋ ਅਤੇ ਉਸਦੇ ਮਾਡਿਊਲ ਤਰਤੀਬ ਨਾਲ ਪੂਰੇ ਕਰੋ, A1 ਤੋਂ C2 ਤੱਕ। ਲੈਵਲ ਟੈਸਟ ਤੁਹਾਨੂੰ ਸਹੀ ਕਦਮ ’ਤੇ ਰੱਖਦਾ ਹੈ।',
        ),
      },
      courses: {
        title: t('Every course in one library', 'Tous les cours dans une bibliothèque', 'सारे कोर्स एक ही लाइब्रेरी में', 'ਸਾਰੇ ਕੋਰਸ ਇੱਕੋ ਲਾਇਬ੍ਰੇਰੀ ਵਿੱਚ'),
        text: t(
          'All the courses and readings, by level and by theme. Open any of them whenever you like.',
          'Tous les cours et toutes les lectures, par niveau et par thème. Ouvrez-les quand vous voulez.',
          'सारे कोर्स और पाठ, लेवल और विषय के अनुसार। जब चाहें, कोई भी खोलें।',
          'ਸਾਰੇ ਕੋਰਸ ਅਤੇ ਪਾਠ, ਲੈਵਲ ਅਤੇ ਵਿਸ਼ੇ ਅਨੁਸਾਰ। ਜਦੋਂ ਚਾਹੋ, ਕੋਈ ਵੀ ਖੋਲ੍ਹੋ।',
        ),
      },
      practice: {
        title: t('Practice and play', 'Entraînez-vous et jouez', 'अभ्यास करें और खेलें', 'ਅਭਿਆਸ ਕਰੋ ਅਤੇ ਖੇਡੋ'),
        text: t(
          'Listening, reading, dictation and games: short exercises to train between two lessons.',
          'Écoute, lecture, dictée et jeux : de courts exercices pour s’entraîner entre deux leçons.',
          'सुनना, पढ़ना, डिक्टेशन और खेल: दो पाठों के बीच अभ्यास के लिए छोटे अभ्यास।',
          'ਸੁਣਨਾ, ਪੜ੍ਹਨਾ, ਡਿਕਟੇਸ਼ਨ ਅਤੇ ਖੇਡਾਂ: ਦੋ ਪਾਠਾਂ ਵਿਚਕਾਰ ਅਭਿਆਸ ਲਈ ਛੋਟੇ ਅਭਿਆਸ।',
        ),
      },
      exam: {
        title: t('Get ready for the exam', 'Préparez l’examen', 'परीक्षा की तैयारी करें', 'ਪ੍ਰੀਖਿਆ ਦੀ ਤਿਆਰੀ ਕਰੋ'),
        text: t(
          'Train for the TCF in its four skills, in real exam conditions, and follow your results on your exam dashboard.',
          'Entraînez-vous au TCF dans ses quatre épreuves, dans les conditions de l’examen, et suivez vos résultats sur votre tableau de bord.',
          'TCF के चारों कौशलों का अभ्यास असली परीक्षा जैसी स्थिति में करें और अपने नतीजे परीक्षा डैशबोर्ड पर देखें।',
          'TCF ਦੇ ਚਾਰੇ ਹੁਨਰਾਂ ਦਾ ਅਭਿਆਸ ਅਸਲ ਪ੍ਰੀਖਿਆ ਵਰਗੀ ਹਾਲਤ ਵਿੱਚ ਕਰੋ ਅਤੇ ਆਪਣੇ ਨਤੀਜੇ ਪ੍ਰੀਖਿਆ ਡੈਸ਼ਬੋਰਡ ’ਤੇ ਦੇਖੋ।',
        ),
      },
      mine: {
        title: t('Everything that is yours', 'Tout ce qui est à vous', 'जो कुछ आपका है', 'ਜੋ ਕੁਝ ਤੁਹਾਡਾ ਹੈ'),
        text: t(
          'Your words to review, your progress, your points and your subscription are kept here.',
          'Vos mots à réviser, votre progression, vos points et votre abonnement sont ici.',
          'दोहराने के लिए आपके शब्द, आपकी प्रगति, आपके अंक और आपकी सदस्यता यहाँ हैं।',
          'ਦੁਹਰਾਉਣ ਲਈ ਤੁਹਾਡੇ ਸ਼ਬਦ, ਤੁਹਾਡੀ ਤਰੱਕੀ, ਤੁਹਾਡੇ ਅੰਕ ਅਤੇ ਤੁਹਾਡੀ ਗਾਹਕੀ ਇੱਥੇ ਹਨ।',
        ),
      },
      switch: {
        title: t('One account, two platforms', 'Un compte, deux plateformes', 'एक खाता, दो प्लैटफ़ॉर्म', 'ਇੱਕ ਖਾਤਾ, ਦੋ ਪਲੇਟਫਾਰਮ'),
        text: (platform: string) => t(
          `Go back to your ${platform.charAt(0).toLowerCase()}${platform.slice(1)} from here, at any time. The same link there brings you back to the courses.`,
          `Revenez à votre ${platform.charAt(0).toLowerCase()}${platform.slice(1)} d’ici, à tout moment. Le même lien, là-bas, vous ramène aux cours.`,
          `यहाँ से कभी भी अपने दूसरे प्लैटफ़ॉर्म (${platform}) पर लौटें। वहाँ का वही लिंक आपको कोर्स पर वापस लाता है।`,
          `ਇੱਥੋਂ ਕਿਸੇ ਵੀ ਵੇਲੇ ਆਪਣੇ ਦੂਜੇ ਪਲੇਟਫਾਰਮ (${platform}) ’ਤੇ ਵਾਪਸ ਜਾਓ। ਉੱਥੇ ਦਾ ਉਹੀ ਲਿੰਕ ਤੁਹਾਨੂੰ ਕੋਰਸਾਂ ’ਤੇ ਵਾਪਸ ਲਿਆਉਂਦਾ ਹੈ।`,
        ),
      },
      search: {
        title: t('Find anything, fast', 'Trouvez tout, vite', 'कुछ भी जल्दी खोजें', 'ਕੁਝ ਵੀ ਛੇਤੀ ਲੱਭੋ'),
        text: t(
          'Search a course or an exercise from the top bar. Next to it: the language of the pages, your streak and your account menu.',
          'Cherchez un cours ou un exercice depuis la barre du haut. À côté : la langue des pages, votre série et le menu de votre compte.',
          'ऊपर की पट्टी से कोई कोर्स या अभ्यास खोजें। उसके पास: पन्नों की भाषा, आपकी लगातार पढ़ाई और आपके खाते का मेन्यू।',
          'ਉੱਪਰਲੀ ਪੱਟੀ ਤੋਂ ਕੋਈ ਕੋਰਸ ਜਾਂ ਅਭਿਆਸ ਲੱਭੋ। ਉਸਦੇ ਨਾਲ: ਪੰਨਿਆਂ ਦੀ ਭਾਸ਼ਾ, ਤੁਹਾਡੀ ਲਗਾਤਾਰ ਪੜ੍ਹਾਈ ਅਤੇ ਤੁਹਾਡੇ ਖਾਤੇ ਦਾ ਮੀਨੂ।',
        ),
      },
    },
    // The end.
    doneTitle: t('Everything is ready', 'Tout est prêt', 'सब तैयार है', 'ਸਭ ਤਿਆਰ ਹੈ'),
    doneText: t(
      'Enjoy your new space, and have a good time learning French. Bon apprentissage !',
      'Profitez de votre nouvel espace. Bon apprentissage !',
      'अपने नए स्पेस का आनंद लें। Bon apprentissage !',
      'ਆਪਣੀ ਨਵੀਂ ਥਾਂ ਦਾ ਅਨੰਦ ਮਾਣੋ। Bon apprentissage !',
    ),
    startLearning: t('Start learning', 'Commencer', 'सीखना शुरू करें', 'ਸਿੱਖਣਾ ਸ਼ੁਰੂ ਕਰੋ'),
  };
}
