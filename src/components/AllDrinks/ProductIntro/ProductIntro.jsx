// 1) ən yuxarıya əlavə et
import { useNavigate } from 'react-router-dom';
import './ProductIntro.css';

function ProductIntro({
  eyebrow,
  title,
  text,
  image,
  imageAlt,
  background,
  textColor,
  buttonVariant,
  isSticky,
  to, // 2) isSticky-dən sonra əlavə et
}) {
  const navigate = useNavigate(); // 3) funksiyanın ilk sətri
  // Sticky olanda bölmə yuxarıda ilişib qalır, növbəti bölmə onun üstündən keçir
  const sectionClass = isSticky
    ? 'product-intro product-intro--sticky'
    : 'product-intro';

  return (
    <section
      className={sectionClass}
      style={{ backgroundColor: background, color: textColor }}
    >
      <div className="product-intro__image-wrap">
        <img className="product-intro__image" src={image} alt={imageAlt} />
      </div>

      <div className="product-intro__content">
        <p className="product-intro__eyebrow">{eyebrow}</p>
        <h1 className="product-intro__title">{title}</h1>
        {/* Mətn yalnız verilibsə çıxır (sugarfree-də yoxdur) */}
        {text && <p className="product-intro__text">{text}</p>}
        <button
          className={`btn btn--${buttonVariant}`}
          // klikləyəndə "to"-dakı səhifəyə keçir
          onClick={() => to && navigate(to)}
        >
          Məhsula bax
        </button>
      </div>
    </section>
  );
}

export default ProductIntro;
