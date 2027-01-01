import { useEffect } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import ingredients from '../data/ingredients';

// Yalnız bu səhifənin komponenti
import IngredientsStory from '../components/DrinkIngredients/IngredientsStory/IngredientsStory';

// Hazır komponent
import CanSlider from '../components/AllDrinks/CanSlider/CanSlider';

// Orijinal və şəkərsizdə drinkId App.jsx-dən gəlir ("classic", "sugarfree").
// Çeşidlərdə isə ünvandan: /ickiler/cesidler/blue/terkib → editionId = 'blue'
function DrinkIngredients({ drinkId }) {
  const { editionId } = useParams();
  const drink = ingredients[drinkId || editionId];

  // Səhifə açılanda ən yuxarıdan başlasın
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [drinkId, editionId]);

  // Belə içki yoxdursa, bütün içkilər səhifəsinə qaytar
  if (!drink) return <Navigate to="/ickiler" replace />;

  return (
    <div className="app">
      <IngredientsStory drink={drink} />

      {/* Çeşidlərdə slayder 3 çeşidi, qalanlarında bütün içkiləri göstərir */}
      {editionId ? (
        <CanSlider
          eyebrow="HƏR DADA UYĞUN QANADLAAAR"
          description="Red Bull Enerji İçkisi Çeşidləri"
          slideIds={['blue', 'apricot', 'yellow']}
          startIndex={0}
        />
      ) : (
        <CanSlider
          eyebrow="RED BULL ENERJİ İÇKİSİ"
          description="Red Bull Enerji İçkilərinin bütün çeşidlərini kəşf et."
          startIndex={0}
        />
      )}
    </div>
  );
}

export default DrinkIngredients;