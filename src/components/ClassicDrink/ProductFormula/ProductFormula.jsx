import { useRef } from 'react';
import { FaInfoCircle } from 'react-icons/fa';
import './ProductFormula.css';
import useScrollProgress, { getStep } from '../../../hooks/useScrollProgress';
import originalCan from '../../Images/redbull-energy-drink.jpg';
import capImage from '../../Images/cap.png';

const ingredients = [
  {
    id: 'caffeine',
    title: 'Kofein',
    text: 'Red Bull enerji içkisinin 250 ml-lik hər bir bankasında 80 mq kofein var. Kofein diqqəti artırmağa və konsentrasiyanı yaxşılaşdırmağa kömək edir.',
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
    text: 'Red Bull enerji içkisinin 250 ml-lik bir bankasında 27 q şəkər mövcuddur. Şəkər beyin və əzələlər də daxil olmaqla bədən üçün enerji mənbəyi olan karbohidrat növüdür.',
  },
  {
    id: 'water',
    title: 'Su',
    text: 'Su Red Bull-un əsas inqrediyentidir. Onun keyfiyyətinə olan diqqət hər qurtumda ikonik dadı təmin edir.',
  },
];

const sizes = ['250 ml', '355 ml'];

function ProductFormula() {
  const trackRef = useRef(null);
  const progress = useScrollProgress(trackRef);

  // Bölmə ekranda ilişən kimi qapaq açılır
  const isOpen = progress > 0.02;

  // Hər kartın nə qədər gəldiyi (0..1): kartlar növbə ilə gəlir
  const cardSteps = ingredients.map((_, index) => {
    const start = 0.14 + index * 0.16;
    return getStep(progress, start, start + 0.1);
  });

  const getCardStyle = (index) => {
    const step = cardSteps[index];
    // Bu kartın üstünə neçə kart gəlib: 0 = öndədir, 1 = bir kart arxada...
    const depth = cardSteps
      .slice(index + 1)
      .reduce((sum, nextStep) => sum + nextStep, 0);

    return {
      // Üstünə 3 kart gələndə artıq görünmür
      opacity: step * Math.min(1, Math.max(0, 3 - depth)),
      // Kart aşağıdan qalxır, arxaya keçdikcə yuxarı sürüşür və daralır
      transform: `translateY(${(1 - step) * 120 - depth * 16}px) scale(${
        1 - depth * 0.06
      })`,
    };
  };

  return (
    <div className="product-formula">
      <div className="product-formula__track" ref={trackRef}>
        <div className="product-formula__stage">
          <div
            className={
              isOpen
                ? 'product-formula__can-box is-open'
                : 'product-formula__can-box'
            }
          >
            {/* Qapaq bankanın arxasında gizlənir, is-open olanda yuxarı çıxır */}
            <img className="product-formula__cap" src={capImage} alt="" />
            <img
              className="product-formula__can"
              src={originalCan}
              alt="Red Bull Energy Drink"
            />
          </div>

          <div className="product-formula__cards">
            {ingredients.map((ingredient, index) => (
              <div
                key={ingredient.id}
                className="product-formula__card"
                style={getCardStyle(index)}
              >
                <h3>{ingredient.title}</h3>
                <p>{ingredient.text}</p>
              </div>
            ))}
          </div>

          <div className="product-formula__content">
            <p className="product-formula__eyebrow">TƏRKİBİ</p>
            <h2 className="product-formula__title">
              Bu formula qanadlandırııır!
            </h2>
            <p className="product-formula__text">
              Red Bull enerji içkisinin unikal formulu yüksək keyfiyyətli
              inqrediyentlərlə hazırlanıb.
            </p>

            <div className="product-formula__sizes">
              <FaInfoCircle className="product-formula__icon" />
              Mövcud ölçülər:
              {sizes.map((size) => (
                <span key={size} className="product-formula__size">
                  {size}
                </span>
              ))}
            </div>

            <button className="btn btn--red product-formula__button">
              Tərkibə bax
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductFormula;