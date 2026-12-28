import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './EditionRow.css';
import { getStep } from '../../../hooks/useScrollProgress';
import useViewProgress from '../../../hooks/useViewProgress';

// Bir çeşid: yazı və rəngli paneldə banka.
// flavor: açılan kartdakı dad adı. isReversed: şəkil solda, yazı sağda durur
function EditionRow({ id, edition, flavor, isReversed = false }) {
  const navigate = useNavigate();
  const visualRef = useRef(null);
  // Kart açıqdır, ya bağlı (nöqtələr dəyişir)
  const [isCardOpen, setIsCardOpen] = useState(false);
  const progress = useViewProgress(visualRef);

  // Panel ekrana girəndə banka 32px aşağıdan yerinə qalxır
  const enter = getStep(progress, 0, 0.35);

  // 'The Blue Edition' → 'Blue Edition ', 6 dəfə yan-yana
  const line = `${edition.title.replace('The ', '')} `.repeat(6);

  const openProduct = () => navigate(`/ickiler/cesidler/${id}`);

  return (
    <div
      className={isReversed ? 'edition-row edition-row--reversed' : 'edition-row'}
      // --drink-color və --drink-text data/editions.js-dən gəlir
      style={edition.theme}
    >
      <div className="edition-row__content">
        <p className="edition-row__eyebrow">RED BULL ENERJİ İÇKİSİ ÇEŞİDLƏRİ</p>
        <h2 className="edition-row__title">{edition.title}</h2>
        <p className="edition-row__text">{edition.intro}</p>
        <button
          className="btn btn--red edition-row__button"
          onClick={openProduct}
        >
          Məhsula bax
        </button>
      </div>

      <div
        className={
          isCardOpen
            ? 'edition-row__visual edition-row__visual--open'
            : 'edition-row__visual'
        }
        ref={visualRef}
      >
        <div className="edition-row__panel">
          {/* Scroll etdikcə konturlu yazı bankanın arxasında sola sürüşür */}
          <p
            className="edition-row__line"
            aria-hidden="true"
            style={{ transform: `translateX(${-progress * 1100}px)` }}
          >
            {line}
          </p>

          <img
            className="edition-row__can"
            src={edition.can}
            alt={edition.name}
            style={{ transform: `translate(-50%, ${(1 - enter) * 32}px)` }}
          />
        </div>

        {/* Panelin altındakı hissə, açılanda dad kartı olur */}
        <div className="edition-row__card">
          <div className="edition-row__card-content">
            <p className="edition-row__card-title">{flavor}</p>
            <button className="edition-row__card-button" onClick={openProduct}>
              Tərkibə bax
            </button>
          </div>
        </div>
      </div>

      {/* Birinci nöqtə kartı bağlayır, ikinci açır */}
      <div className="edition-row__dots">
        <button
          className={
            isCardOpen
              ? 'edition-row__dot'
              : 'edition-row__dot edition-row__dot--active'
          }
          aria-label="Bankanı göstər"
          onClick={() => setIsCardOpen(false)}
        />
        <button
          className={
            isCardOpen
              ? 'edition-row__dot edition-row__dot--active'
              : 'edition-row__dot'
          }
          aria-label="Dadı göstər"
          onClick={() => setIsCardOpen(true)}
        />
      </div>
    </div>
  );
}

export default EditionRow;