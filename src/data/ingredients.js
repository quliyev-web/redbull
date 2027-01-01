import originalCan from '../components/Images/redbull-energy-drink.jpg';
import sugarfreeCan from '../components/Images/redbull-sugarfree.jpg';
import blueCan from '../components/Images/redbull-blue.jpg';
import apricotCan from '../components/Images/redbull-apricot.jpg';
import yellowCan from '../components/Images/redbull-yellow.jpg';

// "Bilirdin?" qutusunda solda duran rəsmlər
import originalDrawing from '../components/Images/original-anime.png';
import sugarfreeDrawing from '../components/Images/Sugarfree-anime.png';
import editionsDrawing from '../components/Images/The-Blue-Edition-anime.png';

// Sağdakı kartların rəsmləri
import colaImage from '../components/Images/Cola-Anime.png';
import filterCoffeeImage from '../components/Images/Coffee-Anime-filer.png';
import blackTeaImage from '../components/Images/Black-Tea-Anime.png';
import instantCoffeeImage from '../components/Images/Coffee-Anime.png';
import athleteImage from '../components/Images/athlete.png';
import orangeJuiceImage from '../components/Images/orange-syrup.png';
import softDrinkImage from '../components/Images/non-alcoholic-drink.png';
import appleJuiceImage from '../components/Images/apple-syrup.png';
import grapeJuiceImage from '../components/Images/grape-juice.png';

const perCan = 'Hər 250 ml-də';

// ---- Bütün içkilərdə eyni olan kartlar ----
const caffeineCards = [
  { id: 'cola', title: 'Kola', image: colaImage, amount: '~28', unit: 'mq', note: perCan },
  { id: 'filter', title: 'Filterdən keçirilmiş qəhvə', image: filterCoffeeImage, amount: '~113', unit: 'mq', note: perCan },
  { id: 'tea', title: 'Qara Çay', image: blackTeaImage, amount: '~57', unit: 'mq', note: perCan },
  { id: 'instant', title: 'Həll olunan qəhvə', image: instantCoffeeImage, amount: '79', unit: 'mq', note: perCan },
];

// Bir kart var, ona görə oxlar görünməyəcək
const taurineCards = [
  { id: 'athlete', title: '70 kq-lıq insanda', image: athleteImage, amount: '70', unit: 'dəfə çox', note: '250 ml ilə müqayisədə' },
];

const sugarCards = [
  { id: 'orange', title: 'Portağal Şirəsi', image: orangeJuiceImage, amount: '15–27', unit: 'q', note: perCan },
  { id: 'soft', title: 'Alkoqolsuz İçkilər', image: softDrinkImage, amount: '25–30', unit: 'q', note: perCan },
  { id: 'apple', title: 'Alma Şirəsi', image: appleJuiceImage, amount: '17–25', unit: 'q', note: perCan },
  { id: 'grape', title: 'Üzüm Şirəsi', image: grapeJuiceImage, amount: '30–45', unit: 'q', note: perCan },
];

// ---- Bölmələr ----
// Mətnlər bütün içkilərdə eynidir, yalnız ad dəyişir. Ona görə bir dəfə yazırıq.
// main = { title, image }: qutunun solunda duran içki
const getCaffeine = ({ nameOf, main }) => ({
  id: 'caffeine',
  title: 'Kofein',
  texts: [
    'Kofeinin insan bədənindəki əsas təsirlərindən biri onun zehni funksiyaları stimullaşdırmasıdır.',
    `${nameOf} 250 ml-lik hər bir bankasında 80 mq kofein var.`,
    'Kofein diqqəti artırmağa və ayıqlığı gücləndirməyə kömək edir.',
  ],
  compare: {
    text: `${nameOf} 250 ml-lik bir bankasında olan 80 mq kofein, təxminən bir fincan qəhvədəki kofein miqdarına bərabərdi.`,
    // ...main = title və image-i bura köçür, yanına rəqəmi əlavə et
    main: { ...main, amount: '80', unit: 'mq', note: perCan },
    cards: caffeineCards,
  },
});

const getTaurine = ({ nameFrom, main }) => ({
  id: 'taurine',
  title: 'Taurin',
  texts: [
    'Taurin insan orqanizmində təbii şəkildə mövcud olan amin turşusudur və gündəlik qidalanmada da yer alır.',
    'Osmoregulyasiya daxil olmaqla (hüceyrə səviyyəsində su və elektrolit balansının tənzimlənməsi) geniş bioloji proseslərdə rol oynayır.',
    'Taurin beyində, ürəkdə və əzələlərdə ən çox rast gəlinən amin turşularından biridir.',
  ],
  compare: {
    text: `70 kq çəkidə olan bir insanın bədənində, bir 250 ml-lik ${nameFrom} 70 dəfə çox taurin olur.`,
    main,
    cards: taurineCards,
  },
});

const getVitamins = ({ name, shortNameOf }) => ({
  id: 'vitamins',
  title: 'B-qrupu vitaminləri',
  texts: [
    `Vitaminlər bədənin normal fəaliyyətini qorumaq üçün vacib olan əsas mikroqida maddələridir. Onlar iki qrupa bölünür: yağda həll olunan və suda həll olunan vitaminlər. ${name} isə suda həll olunan vitaminlərlə hazırlanır.`,
    `Suda həll olunan vitaminlər bədəndə uzun müddət toplanmır. Onlar qan dövranı ilə yayılır və orqanizmin istifadə etmədiyi miqdar bədəndən xaric olunur. ${shortNameOf} tərkibində olan suda həll olunan B qrupu vitaminlərinə niasin (B3), pantoten turşusu (B5), B6 və B12 vitaminləri daxildir.`,
    'Bu vitaminlər enerji hasilatı ilə bağlı mübadilə proseslərinə məsələn, karbohidratların və zülalların yığılması və parçalanmasına kömək edir. Həmçinin, yorğunluğun və halsızlığın azalmasına dəstək olur. Pantoten turşusu (B5) isə zehni performansın normal səviyyədə qalmasına töhfə verir.',
    'B qrupu vitaminləri eyni zamanda beynin sağlam işləməsində mühüm rol oynayır. Niasin, B6 və B12 vitaminləri sinir sisteminin normal fəaliyyətini dəstəkləyir.',
  ],
});

const getSugar = ({ name, nameOf, nameIn, main }) => ({
  id: 'sugar',
  title: 'Şəkər',
  texts: [
    `${name} bitki mənşəli mənbələrdən əldə olunan şəkərlə hazırlanır.`,
    'Şəkər — sürətlə sorulan karbohidrat formasıdır və bir çox bioloji proseslərdə iştirak edir. Beyin və əzələlər üçün əsas enerji mənbələrindən biridir.',
    `${nameOf} 250 ml-lik bir bankasında 27 qram şəkər mövcuddur.`,
  ],
  // Mətnin sonunda başqa səhifəyə keçid
  link: {
    text: 'Red Bull-un şəkərsiz alternativi də mövcuddur:',
    label: 'Red Bull Sugarfree',
    to: '/ickiler/sekersiz',
  },
  compare: {
    text: `${nameIn} şəkər miqdarı, eyni həcmdəki alma və ya portağal şirəsindəki şəkərlə təxminən eynidir.`,
    main: { ...main, amount: '27', unit: 'q', note: perCan },
    cards: sugarCards,
  },
});

// Yalnız Sugarfree-də var: "Şəkər"in yerinə
const sweeteners = {
  id: 'sweeteners',
  title: 'Sukraloz və Acesulfam K',
  texts: [
    'Acesulfam K və sukraloz dünyada ən çox test edilmiş və ən geniş istifadə olunan şəkər əvəzedicilərindən sayılır.',
    'Acesulfam K — kalori olmayan şirinləşdiricidir. Bu maddə dünyada minlərlə fərqli məhsulda, o cümlədən saqqızlar, süd məhsulları, bişmiş məmulatlar və digər qida və içkilərdə istifadə olunur.',
    'Sukraloz isə şəkərdən əldə edilən, kalori olmayan şirinləşdiricidir və dad baxımından şəkərə çox bənzəyir. O, sintetik şəkildə istehsal olunur və içkilər, bişmiş məmulatlar, desertlər, süd məhsulları, konservləşdirilmiş meyvələr və şərbətlər daxil olmaqla müxtəlif məhsullarda geniş şəkildə istifadə edilir.',
    'Acesulfam K və sukraloz həm ən çox test edilmiş, həm də ən çox istifadə edilən şəkər əvəzediciləri sırasında yer alır. Hər ikisi əla təhlükəsizlik profilinə malikdir.',
    'Çoxsaylı elmi tədqiqatlar bu maddələrin şirinləşdirici kimi istifadəsinin təhlükəsiz olduğunu sübut edir.',
    'Bu şirinləşdiricilərin təhlükəsizliyi dünyanın müxtəlif ölkələrindəki tənzimləyici qurumlar tərəfindən qiymətləndirilib (məsələn, ABŞ-da FDA).',
    'Səhiyyə orqanları bu maddələrin təhlükəsizliyini Avropa Qida Təhlükəsizliyi Təşkilatı (EFSA), ABŞ Qida və Dərman İdarəsi (FDA) və FAO/ÜST Qida Əlavələri üzrə Mütəxəssis Komitəsi (JECFA) kimi müstəqil elmi məsləhətçi qurumların qiymətləndirmələrinə əsasən təsdiqləyir.',
  ],
};

const getWater = ({ shortNameOf }) => ({
  id: 'water',
  title: 'Su',
  texts: [
    `Su, ${shortNameOf} əsas tərkib hissəsidir. Onun keyfiyyətinə verilən xüsusi diqqət hər qurtumda ikonik dadı təmin edir.`,
  ],
});

// "Qida tərkibi" cədvəli: içkilər arasında yalnız bu üç rəqəm fərqlidir
const getNutrition = (calories, carbs, sugar) => [
  { name: 'Kalori', value: calories },
  { name: 'Yağ', value: '0 q / 0% GD' },
  { name: 'Karbohidrat', value: carbs },
  { name: 'Şəkər', value: sugar },
  { name: 'Zülal', value: '0 q' },
  { name: 'Natrium', value: '105 mq / 4% GD' },
  { name: 'Kalsium', value: '30 mq / 2% GD' },
  { name: 'Niasin (Vitamin B3)', value: '20 mq / 125% GD' },
  { name: 'Pantoten turşusu (Vitamin B5)', value: '5 mq / 100% GD' },
  { name: 'Vitamin B6', value: '5 mq / 294% GD' },
  { name: 'Vitamin B12', value: '5 µg / 208% GD' },
  { name: 'Kofein', value: '80 mq' },
  { name: 'Taurin', value: '1000 mq' },
];

// ---- Adlar ----
// Orijinalın adı şəkilçi alır: İçkisinin, İçkisindən, İçkisindəki
const classicNames = {
  name: 'Red Bull Enerji İçkisi',
  nameOf: 'Red Bull Enerji İçkisinin',
  nameFrom: 'Red Bull Enerji İçkisindən',
  nameIn: 'Red Bull Enerji İçkisindəki',
  shortNameOf: 'Red Bull-un',
  main: { title: 'Red Bull Enerji İçkisi', image: originalDrawing },
};

// Qalan içkilərdə ad heç yerdə dəyişmir, hamısına eyni sözü veririk
const getNames = (name, main) => ({
  name,
  nameOf: name,
  nameFrom: name,
  nameIn: name,
  shortNameOf: name,
  main,
});

const sugarfreeNames = getNames('Red Bull Sugarfree', {
  title: 'Red Bull Sugarfree',
  image: sugarfreeDrawing,
});

// Şəkərli içkilərin beş bölməsi
const getSections = (names) => [
  getCaffeine(names),
  getTaurine(names),
  getVitamins(names),
  getSugar(names),
  getWater(names),
];

// Blue, Apricot və Yellow səhifələri eyni quruluşdadır
const getEdition = (name, cardTitle, can) => ({
  eyebrow: `${name} TƏRKİBİ`,
  title: 'Yüksək keyfiyyətli tərkibi kəşf et',
  intro: `${name} xüsusi formulu yüksək keyfiyyətli maddələrdən ibarətdir.`,
  can,
  canAlt: name,
  sections: getSections(
    getNames(name, { title: cardTitle, image: editionsDrawing })
  ),
  nutrition: getNutrition('110', '27 q', '27 q / 27% GD'),
});

// ---- Hər içkinin "Tərkibə bax" səhifəsi ----
const ingredients = {
  classic: {
    eyebrow: 'RED BULL ENERJİ İÇKİSİNİN TƏRKİBİ',
    title: 'Yüksək keyfiyyətli tərkibi kəşf et',
    intro:
      'Red Bull Enerji İçkisinin xüsusi formulu yüksək keyfiyyətli maddələrdən ibarətdir.',
    can: originalCan,
    canAlt: 'Red Bull Energy Drink',
    sections: getSections(classicNames),
    nutrition: getNutrition('110', '27 q', '27 q / 27% GD'),
  },

  sugarfree: {
    eyebrow: 'RED BULL SUGARFREE TƏRKİBİ',
    title: 'Yüksək keyfiyyətli tərkiblə tanış ol',
    intro:
      'Səni qanadlandıran formula: Günə Red Bull Sugarfree-nin yüksək keyfiyyətli tərkibindən ibarət unikal formuluyla başla!',
    can: sugarfreeCan,
    canAlt: 'Red Bull Sugarfree',
    // Gümüşü qapağı mavi edir (SugarfreeStory.css-dəki filter)
    capFilter: 'sepia(1) saturate(2.4) hue-rotate(140deg)',
    sections: [
      getCaffeine(sugarfreeNames),
      getTaurine(sugarfreeNames),
      getVitamins(sugarfreeNames),
      sweeteners,
      getWater(sugarfreeNames),
    ],
    nutrition: getNutrition('10', '0 q', '0 q / 0% GD'),
  },

  // Bu adlar ünvandakı sözlə eynidir: /ickiler/cesidler/blue/terkib
  blue: getEdition('Red Bull Blue Edition', 'The Blue Edition', blueCan),
  apricot: getEdition('Red Bull Apricot Edition', 'Red Bull Apricot Edition', apricotCan),
  yellow: getEdition('Red Bull Yellow Edition', 'The Yellow Edition', yellowCan),
};

export default ingredients;