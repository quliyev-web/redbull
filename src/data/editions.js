import blueCan from '../components/Images/redbull-blue.jpg';
import apricotCan from '../components/Images/redbull-apricot.jpg';
import yellowCan from '../components/Images/redbull-yellow.jpg';

// Üç çeşiddə mətnlər eynidir, yalnız ad dəyişir. Ona görə bir dəfə yazırıq
const getBenefits = (name) => [
  {
    id: 1,
    title: 'Ayıq saxlayır',
    text: `${name} tərkibindəki kofein konsentrasiyanı artırmağa və ayıqlığı yüksəltməyə kömək edir.`,
  },
  {
    id: 2,
    title: 'Yorğunluğu azaldır',
    text: `${name} tərkibindəki B qrupu vitaminləri (niasin, pantoten turşusu, B6, B12) yorğunluğun və halsızlığın azalmasına töhfə verir.`,
  },
  {
    id: 3,
    title: 'Günə güclü başla',
    text: `${name} tərkibindəki şəkər sürətli sorulan karbohidrat formasıdır və beynin və əzələlərin enerji mənbəyi kimi bir çox bioloji proseslərdə iştirak edir.`,
  },
];

const getIngredients = (name) => [
  {
    id: 'caffeine',
    title: 'Kofein',
    text: `${name} 250 ml-lik hər bir bankasında 80 mq kofein var. Kofein diqqəti artırmağa və konsentrasiyanı yaxşılaşdırmağa kömək edir.`,
  },
  {
    id: 'taurine',
    title: 'Taurin',
    text: 'Taurin ürəkdə və əzələlərdə ən çox rast gəlinən amin turşularından biridir. Bu maddə hüceyrə səviyyəsində su və elektrolit balansının tənzimlənməsi daxil olmaqla bir sıra proseslərdə iştirak edir.',
  },
  {
    id: 'vitamins',
    title: 'B-qrupu vitaminləri',
    text: 'B qrupu vitaminləri (niasin, pantoten turşusu, B6, B12) orqanizmdə yorğunluq və tükənmənin azalmasına töhfə verir.',
  },
  {
    id: 'sugar',
    title: 'Şəkər',
    text: `${name} 250 ml-lik bir bankasında 27 q şəkər mövcuddur. Şəkər beyin və əzələlər də daxil olmaqla bədən üçün enerji mənbəyi olan karbohidrat növüdür.`,
  },
  {
    id: 'water',
    title: 'Su',
    text: `Su ${name} əsas inqrediyentidir. Onun keyfiyyətinə olan diqqət hər qurtumda ikonik dadı təmin edir.`,
  },
];

// Bütün suallar bir yerdə. Hər çeşid aşağıda özünə lazım olanları seçir
const allQuestions = {
  whereToBuy: {
    question: 'Red Bull Editions (Çeşidlərini) haradan ala bilərəm?',
    answer:
      'Red Bull Editions (Çeşidləri), Red Bull Enerji İçkisinin satıldığı bir çox yerdə – supermarketlərdə, yanacaqdoldurma məntəqələrində, mağazalarda və restoranlarda əldə oluna bilər.',
  },
  whatAreEditions: {
    question: 'Red Bull Editions nədir?',
    answer:
      'Red Bull Editions — eynən Red Bull Enerji İçkisi kimi, amma fərqli dadlarla qanadlandırııır!',
  },
  flavors: {
    question: 'Red Bull-un fərqli dadları hansılardır?',
    answer:
      'Blue Edition albalı və meşə meyvələri, Apricot Edition ərik və çiyələk, Yellow Edition isə tropik meyvələr dadındadır.',
  },
  difference: {
    question:
      'Red Bull Enerji İçkisi ilə Red Bull Editions arasındakı fərq nədir?',
    answer:
      'Əsas formula eynidir. Fərq yalnız daddadır və bankanın dizaynındadır.',
  },
  future: {
    question: 'Gələcəkdə daha çox Red Bull Editions olacaqmı?',
    answer: 'Bəli, eyni əsas tərkiblə, amma yeni dadlarla çeşidlər gələcək.',
  },
  vegetarian: {
    question: 'Red Bull Enerji İçkisi vegetarianlar üçün uyğundurmu?',
    answer:
      'Bəli, uyğundur: tərkibində heyvan mənşəli maddə yoxdur. Bu, Red Bull Sugarfree və Red Bull Editions üçün də belədir.',
  },
  sizes: {
    question: 'Red Bull enerji içkisi hansı ölçülərdə mövcuddur?',
    answer:
      'Red Bull enerji içkisi 250 ml və 355 ml-lik qablarda mövcuddur. Qab ölçüləri satış məntəqəsindən asılı olaraq dəyişə bilər.',
  },
  origin: {
    question:
      'Red Bull Enerji İçkisinin tərkibindəki inqrediyentlər haradan əldə olunur?',
    answer:
      'Su istehsal yerində, yerli mənbədən götürülür. Şəkər şəkər çuğundurundan alınır. Taurin, kofein və vitaminlər isə sintetik yolla hazırlanır.',
  },
};

// Adları verilən sualları siyahıya yığır və hərəsinə 1-dən başlayan id verir
const pickQuestions = (names) =>
  names.map((name, index) => ({ id: index + 1, ...allQuestions[name] }));

// Ünvandakı söz (/ickiler/cesidler/blue) → həmin çeşidin məlumatı
const editions = {
  blue: {
    name: 'Red Bull Blue Edition',
    title: 'The Blue Edition',
    word: 'Albalı və Meşə\nmeyvələri', // \n = yeni sətir
    intro: 'Red Bull Blue Edition albalı və meşə meyvələrinin dadı ilə.',
    can: blueCan,
    benefits: getBenefits('Red Bull Blue Edition'),
    ingredients: getIngredients('Red Bull Blue Edition'),
    // Bu dəyişənləri CSS oxuyur: var(--drink-color) və s.
    theme: {
      '--drink-color': '#0988b9',
      '--drink-text': '#ffffff',
      '--cap-filter': 'none', // qapaq gümüşü qalır
      '--word-size': '12.8vw',
      '--hero-art':
        'radial-gradient(circle at 46% 57%, rgba(150, 225, 240, 0.35) 0 2.5vw, transparent 4vw), radial-gradient(circle at 96% 72%, rgba(190, 240, 250, 0.55) 0 5vw, transparent 9vw), radial-gradient(ellipse at 45% 95%, rgba(40, 200, 225, 0.65), transparent 38%)',
      '--word-fill':
        'linear-gradient(100deg, #45aacd 5%, #1fc3d9 22%, #7fdbe9 34%, #e6f6fa 48%, #f3c9e6 58%, #35b8d6 68%, #7cc9de 85%)',
    },
    questions: pickQuestions([
      'whereToBuy',
      'difference',
      'future',
      'vegetarian',
      'sizes',
    ]),
  },
  apricot: {
    name: 'Red Bull Apricot Edition',
    title: 'The Apricot Edition',
    word: 'Ərik &\nÇiyələk',
    intro: 'Red Bull Apricot Edition – ərik, çiyələk dadı və şaftalı notları ilə.',
    can: apricotCan,
    benefits: getBenefits('Red Bull Apricot Edition'),
    ingredients: getIngredients('Red Bull Apricot Edition'),
    theme: {
      '--drink-color': '#f38005',
      '--drink-text': '#000f1e',
      '--cap-filter': 'none', // qapaq gümüşü qalır
      '--word-size': '17.6vw',
      '--hero-art':
        'radial-gradient(ellipse at 100% 78%, #e00a05 0, rgba(224, 10, 5, 0.7) 14%, transparent 32%), radial-gradient(ellipse at 48% 85%, rgba(240, 70, 10, 0.75), transparent 38%)',
      '--word-fill':
        'linear-gradient(100deg, #dd5f08 5%, #ee3d0a 26%, #f25a10 34%, #ffd873 44%, #fff6dc 50%, #e8230a 60%, #c9200a 80%)',
    },
    questions: pickQuestions([
      'whatAreEditions',
      'flavors',
      'difference',
      'vegetarian',
      'origin',
    ]),
  },
  yellow: {
    name: 'Red Bull Yellow Edition',
    title: 'The Yellow Edition',
    word: 'Tropik\nmeyvələr',
    intro: 'Red Bull Yellow Edition tropik meyvələrin dadı ilə.',
    can: yellowCan,
    benefits: getBenefits('Red Bull Yellow Edition'),
    ingredients: getIngredients('Red Bull Yellow Edition'),
    theme: {
      '--drink-color': '#f7c608',
      '--drink-text': '#000f1e',
      '--cap-filter': 'none', // qapaq gümüşü qalır
      '--word-size': '17vw',
      '--hero-art':
        'radial-gradient(ellipse at 45% 80%, rgba(226, 165, 0, 0.55), transparent 45%)',
      '--word-fill':
        'linear-gradient(100deg, #e0a100 5%, #f0aa05 24%, #ffd21f 34%, #fff352 48%, #ffd21f 58%, #f0ae0a 75%)',
    },
    questions: pickQuestions([
      'whatAreEditions',
      'flavors',
      'future',
      'vegetarian',
      'sizes',
    ]),
  },
};

export default editions;