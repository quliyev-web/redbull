import { useEffect } from 'react';

// Yalnız bu səhifənin komponentləri
import ProductHero from '../components/ClassicDrink/ProductHero/ProductHero';
import ProductBenefits from '../components/ClassicDrink/ProductBenefits/ProductBenefits';
import ProductFormula from '../components/ClassicDrink/ProductFormula/ProductFormula';
import ProductOutro from '../components/ClassicDrink/ProductOutro/ProductOutro';
import ProductQuestions from '../components/ClassicDrink/ProductQuestions/ProductQuestions';

// Hər iki səhifədə işlənən hazır komponentlər
import CompanyVideo from '../components/AllDrinks/CompanyVideo/CompanyVideo';
import CanSlider from '../components/AllDrinks/CanSlider/CanSlider';

function ClassicDrink() {
  // Səhifə açılanda ən yuxarıdan başlasın
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="app">
      <ProductHero />
      <ProductBenefits />
      <ProductFormula />
      <CompanyVideo />
      <CanSlider
        eyebrow="RED BULL ENERJİ İÇKİSİ"
        description="Red Bull Enerji İçkilərinin bütün çeşidlərini kəşf et."
        startIndex={0}
      />
      <ProductOutro />
      <ProductQuestions />
    </div>
  );
}

export default ClassicDrink;