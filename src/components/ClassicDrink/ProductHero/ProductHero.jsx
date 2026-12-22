import { useRef } from 'react';
import './ProductHero.css';
import useScrollProgress, { getStep } from '../../../hooks/useScrollProgress';
import originalCan from '../../Images/redbull-energy-drink.jpg';

function ProductHero() {
  const trackRef = useRef(null);
  // Bölmənin nə qədər scroll olunduğu (0..1)
  const progress = useScrollProgress(trackRef);

  // 1) Banka kiçilir
  const shrink = getStep(progress, 0, 0.2);
  // 2) Banka soldan sağa keçir, başlıq itir, mətn görünür
  const move = getStep(progress, 0.25, 0.48);
  const titleOut = getStep(progress, 0.25, 0.42);
  const textIn = getStep(progress, 0.34, 0.48);
  // 3) Mətn itir, yerinə ikinci başlıq aşağıdan qalxır
  const textOut = getStep(progress, 0.6, 0.7);
  const secondIn = getStep(progress, 0.7, 0.85);

  return (
    <div className="product-hero" ref={trackRef}>
      {/* Bu qutu ekranda ilişib qalır, scroll yalnız animasiyanı hərəkət etdirir */}
      <div
        className="product-hero__stage"
        style={{ '--shrink': shrink, '--move': move, '--progress': progress }}

      >
        <img
          className="product-hero__can"
          src={originalCan}
          alt="Red Bull Energy Drink"
        />

        <div className="product-hero__title-box" style={{ opacity: 1 - titleOut }}>
          <p className="product-hero__eyebrow">ORİJİNAL RED BULL</p>
          <h1 className="product-hero__title">Red Bull Enerji İçkisi</h1>
        </div>

        <p
          className="product-hero__text"
          style={{ opacity: textIn * (1 - textOut) }}
        >
          Red Bull Enerji İçkisi dünya miqyasında öndə gedən idmançılar,
          işgüzar peşəkarlar, universitet tələbələri və uzunmüddətli səfərlərdə
          olan səyahətçilər tərəfindən dəyərləndirilib.
        </p>

        <div
          className="product-hero__second"
          style={{
            opacity: secondIn,
            transform: `translateY(${(1 - secondIn) * 80}px)`,
          }}
        >
          <h2>Bədəni və beyni canlandırır.</h2>
          <p>Orijinal Red Bull. 1987-ci ildən insanlara və ideyalara qanad veririk.</p>
        </div>
      </div>
    </div>
  );
}

export default ProductHero;