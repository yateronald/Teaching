// The words around the books: the library, and what is written beside a closed
// book. What is inside a book has its own language.
import { locale } from '../../locale/core';
import type { Lang } from '../types';
import { booksLabel } from './menu';

export function booksCopy(lang: Lang) {
  const index = lang === 'fr' ? 1 : locale() === 'hi' ? 2 : locale() === 'pa' ? 3 : 0;
  const t = (en: string, fr: string, hi: string, pa: string) => [en, fr, hi, pa][index];
  return {
    pick: <T>(words: readonly [T, T, T, T]) => words[index],
    title: booksLabel(lang),
    sub: t('Open a book, read it page by page and write in it.', 'Ouvrez un livre, lisez-le page après page et écrivez dedans.', 'किताब खोलें, एक-एक पन्ना पढ़ें और उसी में लिखें।', 'ਕਿਤਾਬ ਖੋਲ੍ਹੋ, ਇੱਕ-ਇੱਕ ਪੰਨਾ ਪੜ੍ਹੋ ਅਤੇ ਉਸੇ ਵਿੱਚ ਲਿਖੋ।'),
    /** The library as a visitor sees it: every book, and an account to read them. */
    shop: {
      title: t('Interactive books to learn French', 'Des livres interactifs pour apprendre le français', 'फ़्रेंच सीखने के लिए इंटरैक्टिव किताबें', 'ਫ਼ਰੈਂਚ ਸਿੱਖਣ ਲਈ ਇੰਟਰੈਕਟਿਵ ਕਿਤਾਬਾਂ'),
      sub: t('You turn the pages, you answer in the book itself, and your answers are corrected at once.', 'Vous tournez les pages, vous répondez directement dans le livre et vos réponses sont corrigées aussitôt.', 'आप पन्ने पलटते हैं, किताब में ही जवाब देते हैं, और आपके जवाब तुरंत जाँचे जाते हैं।', 'ਤੁਸੀਂ ਪੰਨੇ ਪਲਟਦੇ ਹੋ, ਕਿਤਾਬ ਵਿੱਚ ਹੀ ਜਵਾਬ ਦਿੰਦੇ ਹੋ, ਅਤੇ ਤੁਹਾਡੇ ਜਵਾਬ ਤੁਰੰਤ ਜਾਂਚੇ ਜਾਂਦੇ ਹਨ।'),
      account: t('You need an account to read. Creating one is free.', 'Il faut un compte pour lire. Sa création est gratuite.', 'पढ़ने के लिए खाता ज़रूरी है। खाता बनाना मुफ़्त है।', 'ਪੜ੍ਹਨ ਲਈ ਖਾਤਾ ਜ਼ਰੂਰੀ ਹੈ। ਖਾਤਾ ਬਣਾਉਣਾ ਮੁਫ਼ਤ ਹੈ।'),
      see: t('See the book', 'Voir le livre', 'किताब देखें', 'ਕਿਤਾਬ ਵੇਖੋ'),
      inside: t('Inside the books', 'À l’intérieur des livres', 'किताबों के अंदर', 'ਕਿਤਾਬਾਂ ਦੇ ਅੰਦਰ'),
      lesson: t('Lessons you can see', 'Des leçons illustrées', 'चित्रों वाले पाठ', 'ਤਸਵੀਰਾਂ ਵਾਲੇ ਪਾਠ'),
      lessonText: t('Short explanations in English, French examples to use again, and drawings that show the idea.', 'Des explications courtes en anglais, des exemples français à réutiliser et des dessins qui font comprendre l’idée.', 'अंग्रेज़ी में छोटी समझाइश, दोबारा काम आने वाले फ़्रेंच उदाहरण, और बात को साफ़ करने वाले चित्र।', 'ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਛੋਟੀ ਸਮਝਾਉਣੀ, ਦੁਬਾਰਾ ਕੰਮ ਆਉਣ ਵਾਲੀਆਂ ਫ਼ਰੈਂਚ ਮਿਸਾਲਾਂ, ਅਤੇ ਗੱਲ ਨੂੰ ਸਾਫ਼ ਕਰਨ ਵਾਲੀਆਂ ਤਸਵੀਰਾਂ।'),
      practice: t('Exercises corrected at once', 'Des exercices corrigés aussitôt', 'तुरंत जाँचे जाने वाले अभ्यास', 'ਤੁਰੰਤ ਜਾਂਚੇ ਜਾਣ ਵਾਲੇ ਅਭਿਆਸ'),
      practiceText: t('You answer on the page. The book shows what is right, and explains what is not.', 'Vous répondez sur la page. Le livre montre ce qui est juste et explique ce qui ne l’est pas.', 'आप पन्ने पर जवाब देते हैं। किताब दिखाती है कि क्या सही है, और गलती समझाती है।', 'ਤੁਸੀਂ ਪੰਨੇ ਉੱਤੇ ਜਵਾਬ ਦਿੰਦੇ ਹੋ। ਕਿਤਾਬ ਦਿਖਾਉਂਦੀ ਹੈ ਕਿ ਕੀ ਸਹੀ ਹੈ, ਅਤੇ ਗਲਤੀ ਸਮਝਾਉਂਦੀ ਹੈ।'),
      writing: t('Pages to write your own texts', 'Des pages pour écrire vos textes', 'अपने लेख लिखने के पन्ने', 'ਆਪਣੇ ਲੇਖ ਲਿਖਣ ਦੇ ਪੰਨੇ'),
      writingText: t('For the TCF Canada, you write on a real type of topic with the word count and the clock beside you, then you compare with a model answer.', 'Pour le TCF Canada, vous écrivez sur un sujet comme à l’examen, avec le nombre de mots et le temps sous les yeux, puis vous comparez avec un modèle.', 'TCF Canada के लिए आप परीक्षा जैसे विषय पर लिखते हैं, शब्दों की गिनती और घड़ी साथ में रहती है, फिर नमूना उत्तर से तुलना करते हैं।', 'TCF Canada ਲਈ ਤੁਸੀਂ ਪ੍ਰੀਖਿਆ ਵਰਗੇ ਵਿਸ਼ੇ ਉੱਤੇ ਲਿਖਦੇ ਹੋ, ਸ਼ਬਦਾਂ ਦੀ ਗਿਣਤੀ ਅਤੇ ਘੜੀ ਨਾਲ ਰਹਿੰਦੀ ਹੈ, ਫਿਰ ਨਮੂਨਾ ਜਵਾਬ ਨਾਲ ਤੁਲਨਾ ਕਰਦੇ ਹੋ।'),
      kids: t('A picture book for children', 'Un livre d’images pour les enfants', 'बच्चों के लिए चित्रों वाली किताब', 'ਬੱਚਿਆਂ ਲਈ ਤਸਵੀਰਾਂ ਵਾਲੀ ਕਿਤਾਬ'),
      kidsText: t('A cat hides in every chapter. Children touch the pictures, hear the words in French and play.', 'Un chat se cache dans chaque chapitre. L’enfant touche les images, entend les mots en français et joue.', 'हर अध्याय में एक बिल्ला छिपा है। बच्चे चित्र छूते हैं, फ़्रेंच में शब्द सुनते हैं और खेलते हैं।', 'ਹਰ ਅਧਿਆਇ ਵਿੱਚ ਇੱਕ ਬਿੱਲਾ ਲੁਕਿਆ ਹੈ। ਬੱਚੇ ਤਸਵੀਰਾਂ ਛੂਹਦੇ ਹਨ, ਫ਼ਰੈਂਚ ਵਿੱਚ ਸ਼ਬਦ ਸੁਣਦੇ ਹਨ ਅਤੇ ਖੇਡਦੇ ਹਨ।'),
      start: t('Start your first book', 'Commencez votre premier livre', 'अपनी पहली किताब शुरू करें', 'ਆਪਣੀ ਪਹਿਲੀ ਕਿਤਾਬ ਸ਼ੁਰੂ ਕਰੋ'),
      startText: t('Your pages, your answers and your texts stay in your account. Each book opens again where you stopped, on your phone or your computer.', 'Vos pages, vos réponses et vos textes restent dans votre compte. Chaque livre se rouvre là où vous vous êtes arrêté, sur votre téléphone ou votre ordinateur.', 'आपके पन्ने, जवाब और लेख आपके खाते में रहते हैं। हर किताब फ़ोन या कंप्यूटर पर वहीं से खुलती है जहाँ आप रुके थे।', 'ਤੁਹਾਡੇ ਪੰਨੇ, ਜਵਾਬ ਅਤੇ ਲੇਖ ਤੁਹਾਡੇ ਖਾਤੇ ਵਿੱਚ ਰਹਿੰਦੇ ਹਨ। ਹਰ ਕਿਤਾਬ ਫ਼ੋਨ ਜਾਂ ਕੰਪਿਊਟਰ ਉੱਤੇ ਉੱਥੋਂ ਹੀ ਖੁੱਲ੍ਹਦੀ ਹੈ ਜਿੱਥੇ ਤੁਸੀਂ ਰੁਕੇ ਸੀ।'),
    },
    back: t('Back to books', 'Retour aux livres', 'किताबों पर वापस', 'ਕਿਤਾਬਾਂ ’ਤੇ ਵਾਪਸ'),
    open: t('Open the book', 'Ouvrir le livre', 'किताब खोलें', 'ਕਿਤਾਬ ਖੋਲ੍ਹੋ'),
    goOn: t('Go on reading', 'Reprendre la lecture', 'आगे पढ़ें', 'ਅੱਗੇ ਪੜ੍ਹੋ'),
    opening: t('Opening…', 'Ouverture…', 'खुल रही है…', 'ਖੁੱਲ੍ਹ ਰਹੀ ਹੈ…'),
    failed: t('The pages could not be downloaded. Check your connection and try again.', 'Les pages n’ont pas pu être téléchargées. Vérifiez votre connexion et réessayez.', 'पन्ने डाउनलोड नहीं हो सके। अपना इंटरनेट जाँचें और फिर कोशिश करें।', 'ਪੰਨੇ ਡਾਊਨਲੋਡ ਨਹੀਂ ਹੋ ਸਕੇ। ਆਪਣਾ ਇੰਟਰਨੈੱਟ ਚੈੱਕ ਕਰੋ ਅਤੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।'),
    ribbon: t('The ribbon is in', 'Le ruban est dans le chapitre', 'रिबन इस अध्याय में है:', 'ਰਿਬਨ ਇਸ ਅਧਿਆਇ ਵਿੱਚ ਹੈ:'),
    reading: t('Reading now', 'En cours de lecture', 'अभी पढ़ रहे हैं', 'ਹੁਣ ਪੜ੍ਹ ਰਹੇ ਹੋ'),
    find: t('Find a book', 'Chercher un livre', 'किताब खोजें', 'ਕਿਤਾਬ ਲੱਭੋ'),
    none: t('No book has these words in its title.', 'Aucun titre ne contient ces mots.', 'इन शब्दों वाली कोई किताब नहीं है।', 'ਇਹਨਾਂ ਸ਼ਬਦਾਂ ਵਾਲੀ ਕੋਈ ਕਿਤਾਬ ਨਹੀਂ ਹੈ।'),
    subjects: {
      exam: t('TCF Canada', 'TCF Canada', 'TCF Canada', 'TCF Canada'),
      beginner: t('For beginners', 'Pour débuter', 'शुरुआत के लिए', 'ਸ਼ੁਰੂਆਤ ਲਈ'),
      everyday: t('Everyday French', 'Le français de tous les jours', 'रोज़मर्रा की फ़्रेंच', 'ਰੋਜ਼ਾਨਾ ਦੀ ਫ਼ਰਾਂਸੀਸੀ'),
      grammar: t('Grammar', 'Grammaire', 'व्याकरण', 'ਵਿਆਕਰਨ'),
      words: t('Words', 'Les mots', 'शब्द', 'ਸ਼ਬਦ'),
      kids: t('For children', 'Pour les enfants', 'बच्चों के लिए', 'ਬੱਚਿਆਂ ਲਈ'),
    },
    chapters: (n: number) => t(`${n} chapters`, `${n} chapitres`, `${n} अध्याय`, `${n} ਅਧਿਆਇ`),
    exercises: (n: number) => t(`${n} exercises`, `${n} exercices`, `${n} अभ्यास`, `${n} ਅਭਿਆਸ`),
    /** On the shelf, for a reader who has no plan. `Infinity`: the whole book. */
    free: (n: number) => (n === Infinity ? t('Free book', 'Livre gratuit', 'मुफ़्त किताब', 'ਮੁਫ਼ਤ ਕਿਤਾਬ')
      : n === 0 ? t('With Premium', 'Avec Premium', 'Premium के साथ', 'Premium ਨਾਲ')
      : n === 1 ? t('First chapter free', 'Premier chapitre gratuit', 'पहला अध्याय मुफ़्त', 'ਪਹਿਲਾ ਅਧਿਆਇ ਮੁਫ਼ਤ')
        : t(`First ${n} chapters free`, `Les ${n} premiers chapitres gratuits`, `पहले ${n} अध्याय मुफ़्त`, `ਪਹਿਲੇ ${n} ਅਧਿਆਇ ਮੁਫ਼ਤ`)),
    freeThen: (n: number) => (n === Infinity ? t('The whole book is free.', 'Tout le livre est gratuit.', 'पूरी किताब मुफ़्त है।', 'ਪੂਰੀ ਕਿਤਾਬ ਮੁਫ਼ਤ ਹੈ।')
      : n === 0 ? t('This book opens with Premium.', 'Ce livre s’ouvre avec Premium.', 'यह किताब Premium के साथ खुलती है।', 'ਇਹ ਕਿਤਾਬ Premium ਨਾਲ ਖੁੱਲ੍ਹਦੀ ਹੈ।')
      : n === 1 ? t('The first chapter is free. The others open with Premium.', 'Le premier chapitre est gratuit. Les autres s’ouvrent avec Premium.', 'पहला अध्याय मुफ़्त है। बाकी अध्याय Premium के साथ खुलते हैं।', 'ਪਹਿਲਾ ਅਧਿਆਇ ਮੁਫ਼ਤ ਹੈ। ਬਾਕੀ ਅਧਿਆਇ Premium ਨਾਲ ਖੁੱਲ੍ਹਦੇ ਹਨ।')
        : t(`The first ${n} chapters are free. The others open with Premium.`, `Les ${n} premiers chapitres sont gratuits. Les autres s’ouvrent avec Premium.`, `पहले ${n} अध्याय मुफ़्त हैं। बाकी अध्याय Premium के साथ खुलते हैं।`, `ਪਹਿਲੇ ${n} ਅਧਿਆਇ ਮੁਫ਼ਤ ਹਨ। ਬਾਕੀ ਅਧਿਆਇ Premium ਨਾਲ ਖੁੱਲ੍ਹਦੇ ਹਨ।`)),
    needsPremium: t('Opens with Premium', 'S’ouvre avec Premium', 'Premium के साथ खुलता है', 'Premium ਨਾਲ ਖੁੱਲ੍ਹਦਾ ਹੈ'),
    done: (n: number, total: number) => t(`${n} of ${total} exercises done`, `${n} ${n > 1 ? 'exercices terminés' : 'exercice terminé'} sur ${total}`, `${total} में से ${n} अभ्यास पूरे`, `${total} ਵਿੱਚੋਂ ${n} ਅਭਿਆਸ ਪੂਰੇ`),
    about: {
      link: t('What is in this book', 'Ce que contient ce livre', 'इस किताब में क्या है', 'ਇਸ ਕਿਤਾਬ ਵਿੱਚ ਕੀ ਹੈ'),
      title: t('About this book', 'À propos de ce livre', 'इस किताब के बारे में', 'ਇਸ ਕਿਤਾਬ ਬਾਰੇ'),
      inside: t('Inside the book', 'Au fil du livre', 'किताब के अंदर', 'ਕਿਤਾਬ ਦੇ ਅੰਦਰ'),
      next: t('To go further', 'Pour aller plus loin', 'आगे के लिए', 'ਅੱਗੇ ਲਈ'),
      courses: t('The courses that go with this book.', 'Les cours qui accompagnent ce livre.', 'इस किताब के साथ के कोर्स।', 'ਇਸ ਕਿਤਾਬ ਦੇ ਨਾਲ ਦੇ ਕੋਰਸ।'),
      level: t('Level', 'Niveau', 'स्तर', 'ਪੱਧਰ'),
      chapters: t('Chapters', 'Chapitres', 'अध्याय', 'ਅਧਿਆਇ'),
      exercises: t('Exercises', 'Exercices', 'अभ्यास', 'ਅਭਿਆਸ'),
      language: t('Explanations', 'Explications', 'समझाइश', 'ਸਮਝਾਉਣੀ'),
      english: t('In English', 'En anglais', 'अंग्रेज़ी में', 'ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ'),
    },
    progress: {
      title: t('Book progress', 'Suivi de lecture', 'किताबों की प्रगति', 'ਕਿਤਾਬਾਂ ਦੀ ਪ੍ਰਗਤੀ'),
      sub: t('What you have read, practised and written in your books.', 'Ce que vous avez lu, travaillé et écrit dans vos livres.', 'आपने अपनी किताबों में क्या पढ़ा, क्या अभ्यास किया और क्या लिखा।', 'ਤੁਸੀਂ ਆਪਣੀਆਂ ਕਿਤਾਬਾਂ ਵਿੱਚ ਕੀ ਪੜ੍ਹਿਆ, ਕੀ ਅਭਿਆਸ ਕੀਤਾ ਅਤੇ ਕੀ ਲਿਖਿਆ।'),
      all: t('All the books', 'Tous les livres', 'सभी किताबें', 'ਸਾਰੀਆਂ ਕਿਤਾਬਾਂ'),
      last: t('Your last book', 'Votre dernier livre', 'आपकी पिछली किताब', 'ਤੁਹਾਡੀ ਪਿਛਲੀ ਕਿਤਾਬ'),
      ofBook: t('of the book read', 'du livre lu', 'किताब पढ़ी', 'ਕਿਤਾਬ ਪੜ੍ਹੀ'),
      pageOf: (n: number, total: number) => t(`page ${n} of ${total}`, `page ${n} sur ${total}`, `पन्ना ${n}/${total}`, `ਪੰਨਾ ${n}/${total}`),
      pages: (n: number, total: number) => t(`${n} of ${total} pages`, `${n} ${n > 1 ? 'pages' : 'page'} sur ${total}`, `${total} में से ${n} पन्ने`, `${total} ਵਿੱਚੋਂ ${n} ਪੰਨੇ`),
      exercises: (n: number, total: number) => t(`${n} of ${total} exercises`, `${n} ${n > 1 ? 'exercices' : 'exercice'} sur ${total}`, `${total} में से ${n} अभ्यास`, `${total} ਵਿੱਚੋਂ ${n} ਅਭਿਆਸ`),
      time: t('spent reading', 'de lecture', 'पढ़ने का समय', 'ਪੜ੍ਹਨ ਦਾ ਸਮਾਂ'),
      pagesRead: (n: number, total: number) => t(`${n === 1 ? 'page' : 'pages'} read of ${total}`, `${n > 1 ? 'pages lues' : 'page lue'} sur ${total}`, `${total} में से पढ़े पन्ने`, `${total} ਵਿੱਚੋਂ ਪੜ੍ਹੇ ਪੰਨੇ`),
      exercisesDone: (n: number, total: number) => t(`${n === 1 ? 'exercise' : 'exercises'} finished of ${total}`, `${n > 1 ? 'exercices terminés' : 'exercice terminé'} sur ${total}`, `${total} में से पूरे अभ्यास`, `${total} ਵਿੱਚੋਂ ਪੂਰੇ ਅਭਿਆਸ`),
      written: (n: number) => t(`${n === 1 ? 'text' : 'texts'} written`, n > 1 ? 'textes écrits' : 'texte écrit', 'लिखे हुए लेख', 'ਲਿਖੇ ਹੋਏ ਲੇਖ'),
      reading: t('Reading time', 'Temps de lecture', 'पढ़ने का समय', 'ਪੜ੍ਹਨ ਦਾ ਸਮਾਂ'),
      twoWeeks: t('2 weeks', '2 semaines', '2 हफ़्ते', '2 ਹਫ਼ਤੇ'),
      threeMonths: t('3 months', '3 mois', '3 महीने', '3 ਮਹੀਨੇ'),
      onDays: (time: string, n: number) => t(`${time} over ${n} ${n === 1 ? 'day' : 'days'}`, `${time} sur ${n} ${n > 1 ? 'jours' : 'jour'}`, `${n} दिन में ${time}`, `${n} ਦਿਨਾਂ ਵਿੱਚ ${time}`),
      noTime: t('No reading in this period', 'Aucune lecture sur cette période', 'इस अवधि में कुछ नहीं पढ़ा', 'ਇਸ ਸਮੇਂ ਵਿੱਚ ਕੁਝ ਨਹੀਂ ਪੜ੍ਹਿਆ'),
      today: t('Today', 'Aujourd’hui', 'आज', 'ਅੱਜ'),
      yesterday: t('Yesterday', 'Hier', 'कल', 'ਕੱਲ੍ਹ'),
      thisWeek: t('This week', 'Cette semaine', 'इस हफ़्ते', 'ਇਸ ਹਫ਼ਤੇ'),
      weekOf: (day: string) => t(`Week of ${day}`, `Semaine du ${day}`, `${day} का हफ़्ता`, `${day} ਦਾ ਹਫ਼ਤਾ`),
      hours: (n: number) => t(`${n} h`, `${n} h`, `${n} घं`, `${n} ਘੰ`),
      minutes: (n: number) => t(`${n} min`, `${n} min`, `${n} मि`, `${n} ਮਿੰ`),
      lately: t('Recently finished', 'Terminé récemment', 'हाल में पूरा किया', 'ਹਾਲ ਹੀ ਵਿੱਚ ਪੂਰਾ ਕੀਤਾ'),
      nothing: t('The exercises and the texts you finish in a book appear here.', 'Les exercices et les textes que vous terminez dans un livre apparaissent ici.', 'किताब में आप जो अभ्यास और लेख पूरे करेंगे, वे यहाँ दिखेंगे।', 'ਕਿਤਾਬ ਵਿੱਚ ਤੁਸੀਂ ਜੋ ਅਭਿਆਸ ਅਤੇ ਲੇਖ ਪੂਰੇ ਕਰੋਗੇ, ਉਹ ਇੱਥੇ ਦਿਸਣਗੇ।'),
      exercise: (right: number, of: number) => t(`Exercise, ${right} of ${of} right`, `Exercice, ${right} ${right > 1 ? 'bonnes réponses' : 'bonne réponse'} sur ${of}`, `अभ्यास, ${of} में से ${right} सही`, `ਅਭਿਆਸ, ${of} ਵਿੱਚੋਂ ${right} ਸਹੀ`),
      text: (n: number) => t(`Text of ${n} words`, `Texte de ${n} mots`, `${n} शब्दों का लेख`, `${n} ਸ਼ਬਦਾਂ ਦਾ ਲੇਖ`),
      allDone: t('All the exercises done', 'Tous les exercices terminés', 'सभी अभ्यास पूरे', 'ਸਾਰੇ ਅਭਿਆਸ ਪੂਰੇ'),
      chapterDone: t('Chapter finished', 'Chapitre terminé', 'अध्याय पूरा', 'ਅਧਿਆਇ ਪੂਰਾ'),
      yours: t('Book by book', 'Livre par livre', 'एक-एक किताब', 'ਇੱਕ-ਇੱਕ ਕਿਤਾਬ'),
      yoursSub: t('Touch a chapter to open the book there.', 'Touchez un chapitre pour ouvrir le livre à cet endroit.', 'किसी अध्याय को छुएँ, किताब वहीं खुलेगी।', 'ਕਿਸੇ ਅਧਿਆਇ ਨੂੰ ਛੂਹੋ, ਕਿਤਾਬ ਉੱਥੇ ਹੀ ਖੁੱਲ੍ਹੇਗੀ।'),
      opened: (day: string) => t(`Last opened: ${day}`, `Dernière ouverture : ${day}`, `पिछली बार खोली: ${day}`, `ਪਿਛਲੀ ਵਾਰ ਖੋਲ੍ਹੀ: ${day}`),
      never: t('Not opened yet', 'Pas encore ouvert', 'अभी नहीं खोली', 'ਹਾਲੇ ਨਹੀਂ ਖੋਲ੍ਹੀ'),
      chapter: t('Chapter', 'Chapitre', 'अध्याय', 'ਅਧਿਆਇ'),
      none: t('No book opened yet', 'Aucun livre ouvert pour le moment', 'अभी कोई किताब नहीं खोली', 'ਹਾਲੇ ਕੋਈ ਕਿਤਾਬ ਨਹੀਂ ਖੋਲ੍ਹੀ'),
      noneSub: t('Open one and read a few pages: your reading time, your pages and your exercises will be shown here.', 'Ouvrez-en un et lisez quelques pages : votre temps de lecture, vos pages et vos exercices s’afficheront ici.', 'एक किताब खोलें और कुछ पन्ने पढ़ें: आपका समय, पन्ने और अभ्यास यहाँ दिखेंगे।', 'ਇੱਕ ਕਿਤਾਬ ਖੋਲ੍ਹੋ ਅਤੇ ਕੁਝ ਪੰਨੇ ਪੜ੍ਹੋ: ਤੁਹਾਡਾ ਸਮਾਂ, ਪੰਨੇ ਅਤੇ ਅਭਿਆਸ ਇੱਥੇ ਦਿਸਣਗੇ।'),
      choose: t('Choose a book', 'Choisir un livre', 'किताब चुनें', 'ਕਿਤਾਬ ਚੁਣੋ'),
      guest: t('Sign in to see your progress', 'Connectez-vous pour voir votre progression', 'अपनी प्रगति देखने के लिए साइन इन करें', 'ਆਪਣੀ ਪ੍ਰਗਤੀ ਦੇਖਣ ਲਈ ਸਾਈਨ ਇਨ ਕਰੋ'),
      guestSub: t('Your pages, your answers and your texts are kept in your account, and each book opens where you stopped, on any device.', 'Vos pages, vos réponses et vos textes sont gardés dans votre compte, et chaque livre s’ouvre là où vous vous êtes arrêté, sur tous vos appareils.', 'आपके पन्ने, उत्तर और लेख आपके खाते में रहते हैं, और हर किताब किसी भी डिवाइस पर वहीं खुलती है जहाँ आप रुके थे।', 'ਤੁਹਾਡੇ ਪੰਨੇ, ਜਵਾਬ ਅਤੇ ਲੇਖ ਤੁਹਾਡੇ ਖਾਤੇ ਵਿੱਚ ਰਹਿੰਦੇ ਹਨ, ਅਤੇ ਹਰ ਕਿਤਾਬ ਕਿਸੇ ਵੀ ਡਿਵਾਈਸ ਉੱਤੇ ਉੱਥੇ ਹੀ ਖੁੱਲ੍ਹਦੀ ਹੈ ਜਿੱਥੇ ਤੁਸੀਂ ਰੁਕੇ ਸੀ।'),
      signIn: t('Sign in', 'Se connecter', 'साइन इन करें', 'ਸਾਈਨ ਇਨ ਕਰੋ'),
      alone: t('Your account could not be reached. These figures come from this device only.', 'Votre compte n’a pas pu être joint. Ces chiffres viennent uniquement de cet appareil.', 'आपके खाते से संपर्क नहीं हो सका। ये आँकड़े केवल इसी डिवाइस के हैं।', 'ਤੁਹਾਡੇ ਖਾਤੇ ਨਾਲ ਸੰਪਰਕ ਨਹੀਂ ਹੋ ਸਕਿਆ। ਇਹ ਅੰਕੜੇ ਸਿਰਫ਼ ਇਸੇ ਡਿਵਾਈਸ ਦੇ ਹਨ।'),
    },
    turnPhone: t('Turn your phone upright to read.', 'Tenez votre téléphone droit pour lire.', 'पढ़ने के लिए फ़ोन सीधा पकड़ें।', 'ਪੜ੍ਹਨ ਲਈ ਫ਼ੋਨ ਸਿੱਧਾ ਫੜੋ।'),
    tooLow: t('This window is too low for the book. Make it taller to read.', 'Cette fenêtre est trop basse pour le livre. Agrandissez-la pour lire.', 'यह विंडो किताब के लिए छोटी है। पढ़ने के लिए इसे ऊँचा करें।', 'ਇਹ ਵਿੰਡੋ ਕਿਤਾਬ ਲਈ ਛੋਟੀ ਹੈ। ਪੜ੍ਹਨ ਲਈ ਇਸ ਨੂੰ ਉੱਚਾ ਕਰੋ।'),
  };
}
export type BooksCopy = ReturnType<typeof booksCopy>;
