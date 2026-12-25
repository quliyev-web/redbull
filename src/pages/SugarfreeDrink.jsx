import { useEffect } from 'react';

// Yalnız bu səhifənin komponentləri
import SugarfreeHero from '../components/SugarfreeDrink/SugarfreeHero/SugarfreeHero';
import SugarfreeStory from '../components/SugarfreeDrink/SugarfreeStory/SugarfreeStory';

// Başqa səhifələrdə yazdığımız hazır komponentlər
import CompanyVideo from '../components/AllDrinks/CompanyVideo/CompanyVideo';
import CanSlider from '../components/AllDrinks/CanSlider/CanSlider';
import ProductOutro from '../components/ClassicDrink/ProductOutro/ProductOutro';
import ProductQuestions from '../components/ClassicDrink/ProductQuestions/ProductQuestions';

// Bu səhifənin öz sualları
const sugarfreeQuestions = [
  {
    id: 1,
    question: 'Red Bull içməyin hər hansı üstünlükləri var?',
    answer:
      'Red Bull Enerji İçkisi ehtiyacın olduğu vaxt qanadlandırııır. Onun əsas inqrediyentləri ilə zəngin unikal formulu peşəkar idmançılar, məşğul peşə sahibləri, tələbələr və səyyahlar tərəfindən yüksək qiymətləndirilir!',
  },
  {
    id: 2,
    question: 'Red Bull Enerji İçkisi qlütensiz, laktozasız və südsüzdürmü?',
    answer: 'Red Bull Enerji İçkisi qlütensiz, laktozasız və südsüzdür.',
  },
  {
    id: 3,
    question:
      'Red Bull Enerji İçkisinin tərkibindəki inqrediyentlər haradan əldə olunur?',
    answer:
      'Su istehsal yerində, yerli mənbədən götürülür. Şəkər şəkər çuğundurundan alınır. Taurin, kofein və vitaminlər isə sintetik yolla hazırlanır.',
  },
  {
    id: 4,
    question: 'Red Bull Sugarfree-in qida dəyərləri nədir?',
    answer:
      'Red Bull Sugarfree-in tərkibində kofein, taurin və B qrupu vitaminləri var. Ən son qida məlumatı üçün bankanın üzərindəki etiketə bax.',
  },
  {
    id: 5,
    question: 'Bir banka Red Bull Sugarfree-də nə qədər şəkər var?',
    answer:
      'Red Bull Sugarfree şəkərsizdir. Şəkərin yerinə sukraloza və acesulfam K adlı şirinləşdiricilər istifadə olunur.',
  },
];

function SugarfreeDrink() {
  // Səhifə açılanda ən yuxarıdan başlasın
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="app">
      <SugarfreeHero />
      <SugarfreeStory />
      <CompanyVideo />
      <CanSlider
        eyebrow="RED BULL ENERJİ İÇKİSİ"
        description="Red Bull Enerji İçkilərinin bütün çeşidlərini kəşf et."
        startIndex={0}
      />
      <ProductOutro />
      <ProductQuestions questions={sugarfreeQuestions} />
    </div>
  );
}

export default SugarfreeDrink;