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
}) {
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
        <button className={`btn btn--${buttonVariant}`}>Məhsula bax</button>
      </div>
    </section>
  );
}

export default ProductIntro;
