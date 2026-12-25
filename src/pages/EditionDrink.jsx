import { useEffect } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import editions from '../data/editions';

// Şəkərsiz səhifəsinin komponentləri: eyni quruluş, başqa məlumat
import SugarfreeHero from '../components/SugarfreeDrink/SugarfreeHero/SugarfreeHero';
import SugarfreeStory from '../components/SugarfreeDrink/SugarfreeStory/SugarfreeStory';

import CompanyVideo from '../components/AllDrinks/CompanyVideo/CompanyVideo';
import CanSlider from '../components/AllDrinks/CanSlider/CanSlider';
import ProductOutro from '../components/ClassicDrink/ProductOutro/ProductOutro';
import ProductQuestions from '../components/ClassicDrink/ProductQuestions/ProductQuestions';

function EditionDrink() {
  // Ünvandakı son söz: /ickiler/cesidler/blue → editionId = 'blue'
  const { editionId } = useParams();
  const edition = editions[editionId];

  // Hər dəfə başqa çeşidə keçəndə səhifə yuxarıdan başlasın
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [editionId]);

  // Belə çeşid yoxdursa, bütün içkilər səhifəsinə qaytar
  if (!edition) return <Navigate to="/ickiler" replace />;

  return (
    // key: çeşid dəyişəndə səhifə sıfırdan qurulur.
    // style: rənglər CSS-ə buradan gedir
    <div className="app" key={editionId} style={edition.theme}>
      <SugarfreeHero
        eyebrow="RED BULL EDITIONS"
        title={edition.title}
        word={edition.word}
        can={edition.can}
        isEdition
      />
      <SugarfreeStory drink={edition} />
      <CompanyVideo />
      <CanSlider
        eyebrow="HƏR DADA UYĞUN QANADLAAAR"
        description="Red Bull Enerji İçkisi Çeşidləri"
        slideIds={['blue', 'apricot', 'yellow']}
        startIndex={0}
      />
      <ProductOutro />
      <ProductQuestions questions={edition.questions} />
    </div>
  );
}

export default EditionDrink;