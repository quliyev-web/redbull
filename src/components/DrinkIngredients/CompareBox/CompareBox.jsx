import { useState } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import InfoBox from '../InfoBox/InfoBox';
import './CompareBox.css';

// Bir içkinin içi: ad, şəkil, rəqəm. Həm Red Bull, həm də kartlar bunu işlədir
function DrinkInfo({ drink }) {
  return (
    <>
      <h4 className="compare-box__name">{drink.title}</h4>
      <img className="compare-box__image" src={drink.image} alt="" />
      {/* Taurində Red Bull-un rəqəmi yoxdur, onda bu hissə yazılmır */}
      {drink.amount && (
        <p className="compare-box__amount">
          <b>{drink.amount}</b> {drink.unit}
          <small>{drink.note}</small>
        </p>
      )}
    </>
  );
}

function CompareBox({ compare }) {
  const { text, main, cards } = compare;
  const count = cards.length;

  // Öndə duran kartın nömrəsi
  const [activeIndex, setActiveIndex] = useState(0);
  // Son basılan ox: 'next', 'prev' və ya hələ heç biri (null)
  const [direction, setDirection] = useState(null);

  // % count: sonuncudan irəli gedəndə 0-a qayıtsın
  const showNext = () => {
    setActiveIndex((activeIndex + 1) % count);
    setDirection('next');
  };

  // + count: 0-dan geri gedəndə -1 yox, sonuncu kart alınsın
  const showPrev = () => {
    setActiveIndex((activeIndex - 1 + count) % count);
    setDirection('prev');
  };

  const getCardClass = (index) => {
    // Kart öndən neçəncidir: 0 = öndə, 1 və 2 = arxadan görünür, qalanı gizli
    const position = (index - activeIndex + count) % count;
    let className = `compare-box__card is-position-${Math.min(position, 3)}`;

    // İrəli: indicə öndən çıxan kart sıranın axırına düşüb, o, sağa uçur
    if (direction === 'next' && position === count - 1) className += ' is-leaving';
    // Geri: yeni ön kart soldan uçub gəlir
    if (direction === 'prev' && position === 0) className += ' is-entering';

    return className;
  };

  return (
    <div className="compare-box">
      <InfoBox title="Bilirdin?" text={text}>
        <div className="compare-box__drinks">
          <div className="compare-box__main">
            <DrinkInfo drink={main} />
          </div>

          <div className="compare-box__deck">
            <span className="compare-box__vs">VS</span>
            {cards.map((card, index) => (
              <div
                key={card.id}
                className={getCardClass(index)}
                // Arxadakı kartları ekran oxuyan proqram oxumasın
                aria-hidden={index !== activeIndex}
              >
                <DrinkInfo drink={card} />
              </div>
            ))}
          </div>

          {/* Oxlar yalnız birdən çox kart olanda görünür */}
          {count > 1 && (
            <div className="compare-box__arrows">
              <button type="button" aria-label="Əvvəlki" onClick={showPrev}>
                <FiChevronLeft />
              </button>
              <button type="button" aria-label="Növbəti" onClick={showNext}>
                <FiChevronRight />
              </button>
            </div>
          )}
        </div>
      </InfoBox>

      <p className="compare-box__source">Source: IFIC (2008 &amp; 2015), EFSA (2015)</p>
    </div>
  );
}

export default CompareBox;