import { useRef } from 'react';
import './ProductOutro.css';
import useScrollProgress, { getStep } from '../../../hooks/useScrollProgress';
import originalCan from '../../Images/redbull-energy-drink.jpg';

function ProductOutro() {
  const trackRef = useRef(null);
  const progress = useScrollProgress(trackRef);

  // Banka böyüyür və aşağı enir
  const drop = getStep(progress, 0.3, 0.65);
  // Konturlu yazı itir
  const lineOut = getStep(progress, 0.45, 0.63);
  // Başlıq yuxarıdan gəlir
  const titleIn = getStep(progress, 0.68, 0.86);

  return (
    <div className="product-outro" ref={trackRef}>
      <div className="product-outro__stage" style={{ '--drop': drop }}>
        {/* Scroll etdikcə yazı sola sürüşür */}
        <p
          className="product-outro__line"
          aria-hidden="true"
          style={{
            opacity: 1 - lineOut,
            transform: `translate(${-progress * 60}vw, -50%)`,
          }}
        >
          {'Red Bull Enerji İçkisi '.repeat(6)}
        </p>

        <img
          className="product-outro__can"
          src={originalCan}
          alt="Red Bull Energy Drink"
        />

        <div
          className={
            titleIn > 0
              ? 'product-outro__content is-visible'
              : 'product-outro__content'
          }
          style={{
            opacity: titleIn,
            transform: `translateY(${(titleIn - 1) * 120}px)`,
          }}
        >
          <p className="product-outro__eyebrow">ORİJİNAL RED BULL</p>
          <h2 className="product-outro__title">Red Bull Enerji İçkisi</h2>
          <button className="btn btn--red product-outro__button">
            Məhsula bax
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductOutro;