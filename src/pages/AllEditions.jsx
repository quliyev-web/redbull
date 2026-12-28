import { useEffect } from 'react';
import editions from '../data/editions';

// Yalnız bu səhifənin komponentləri
import EditionsHero from '../components/AllEditions/EditionsHero/EditionsHero';
import EditionsFlavors from '../components/AllEditions/EditionsFlavors/EditionsFlavors';
import EditionRow from '../components/AllEditions/EditionRow/EditionRow';

// Hazır komponentlər
import CanSlider from '../components/AllDrinks/CanSlider/CanSlider';
import ProductQuestions from '../components/ClassicDrink/ProductQuestions/ProductQuestions';

const questions = [
  {
    id: 1,
    question: 'Red Bull Enerji İçkisi qlütensiz, laktozasız və südsüzdürmü?',
    answer: 'Red Bull Enerji İçkisi qlütensiz, laktozasız və südsüzdür.',
  },
  {
    id: 2,
    question: 'Red Bull Enerji İçkisi veganlar üçün uyğundurmu?',
    answer:
      'Red Bull Enerji İçkisi, Red Bull Sugarfree və Red Bull Editions tərkibində heyvan mənşəli heç bir məhsul və ya maddə yoxdur.',
  },
  {
    id: 3,
    question: 'Red Bull Enerji İçkisi harada istehsal olunur?',
    answer:
      'Red Bull-un qlobal istehsal mərkəzləri əsasən Avstriya, İsveçrə və ABŞ-da yerləşir.',
  },
  {
    id: 4,
    question: 'Red Bull Enerji İçkisi təhlükəsizdirmi?',
    answer:
      'Red Bull Enerji İçkisi 175-dən çox ölkədə satılır. Müxtəlif ölkələrin səhiyyə qurumları onun istehlak üçün təhlükəsiz olduğunu təsdiqləyib.',
  },
  {
    id: 5,
    question: 'Red Bull Enerji İçkisi tərkibində dopinq maddələri varmı?',
    answer: 'Xeyr, Red Bull Enerji İçkisinin tərkibində dopinq maddəsi yoxdur.',
  },
];

function AllEditions() {
  // Səhifə açılanda ən yuxarıdan başlasın
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="app">
      <EditionsHero />
      <EditionsFlavors />

      {/* Blue: şəkil sağda, Apricot: solda (isReversed), Yellow: sağda */}
            <EditionRow
        id="blue"
        edition={editions.blue}
        flavor="Albalı və Meşə meyvələri"
      />
      <EditionRow
        id="apricot"
        edition={editions.apricot}
        flavor="Ərik və Çiyələk"
        isReversed
      />
      <EditionRow
        id="yellow"
        edition={editions.yellow}
        flavor="Tropik meyvələrin dadı ilə"
      />

      <CanSlider
        eyebrow="RED BULL ENERJİ İÇKİSİ"
        description="Red Bull Enerji İçkilərinin bütün çeşidlərini kəşf et."
        startIndex={0}
      />
      <ProductQuestions questions={questions} />
    </div>
  );
}

export default AllEditions;