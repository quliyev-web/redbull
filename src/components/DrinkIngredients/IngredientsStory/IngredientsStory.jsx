import { useRef } from 'react';
import { Link } from 'react-router-dom';
import './IngredientsStory.css';
import useScrollProgress from '../../../hooks/useScrollProgress';
import CompareBox from '../CompareBox/CompareBox';
import NutritionTable from '../NutritionTable/NutritionTable';
import capImage from '../../Images/cap.png';

function IngredientsStory({ drink }) {
  const trackRef = useRef(null);
  const progress = useScrollProgress(trackRef);

  // Səhifə bir az scroll olunan kimi bankanın qapağı açılır
  const isOpen = progress > 0.01;

  return (
    <div className="ingredients-story" ref={trackRef}>
      {/* Sol sütun: desktopda banka ekranda ilişib qalır */}
      <div className="ingredients-story__side">
        <div
          className={
            isOpen
              ? 'ingredients-story__can-box is-open'
              : 'ingredients-story__can-box'
          }
        >
          <img
            className="ingredients-story__cap"
            src={capImage}
            alt=""
            // Yalnız Sugarfree-də capFilter var. Qalanlarında boşdur, qapaq gümüşü qalır
            style={{ filter: drink.capFilter }}
          />
          <img
            className="ingredients-story__can"
            src={drink.can}
            alt={drink.canAlt}
          />
        </div>
      </div>

      {/* Başlıq hissəsi ayrıca qutudadır: tablet və mobildə bankadan əvvələ keçir */}
      <div className="ingredients-story__top">
        <p className="ingredients-story__eyebrow">{drink.eyebrow}</p>
        <h1 className="ingredients-story__title">{drink.title}</h1>
        <p className="ingredients-story__intro">{drink.intro}</p>
      </div>

      {/* Mündəricat, bölmələr və qida cədvəli */}
      <div className="ingredients-story__content">
        {/* Mündəricat: basanda həmin başlığa aparır.
            href="#sugar" → id="sugar" olan div */}
        <ol className="ingredients-story__list">
          {drink.sections.map((section, index) => (
            <li key={section.id}>
              <a href={`#${section.id}`}>
                <span>{index + 1}</span>
                {section.title}
              </a>
            </li>
          ))}
        </ol>

        {drink.sections.map((section) => (
          <div
            key={section.id}
            id={section.id}
            className="ingredients-story__section"
          >
            <h2>{section.title}</h2>

            {section.texts.map((text) => (
              <p key={text}>{text}</p>
            ))}

            {/* link yalnız "Şəkər"də var */}
            {section.link && (
              <p>
                {section.link.text}{' '}
                <Link to={section.link.to}>{section.link.label}</Link>
              </p>
            )}

            {/* compare olmayan bölmədə (vitaminlər, su) qutu çıxmır */}
            {section.compare && <CompareBox compare={section.compare} />}
          </div>
        ))}

        <NutritionTable rows={drink.nutrition} />
      </div>
    </div>
  );
}

export default IngredientsStory;