import './SugarfreeHero.css';
import sugarfreeCan from '../../Images/redbull-sugarfree.jpg';

// = işarəsindən sonrakılar şəkərsizin məlumatıdır.
// Kənardan heç nə verilməsə, onlar işlənir
function SugarfreeHero({
  eyebrow = 'ŞƏKƏRSİZ QANADLAAAR',
  title = 'Red Bull Sugarfree',
  word = 'Sugarfree',
  can = sugarfreeCan,
  isEdition = false,
}) {
  return (
    <div className="sugarfree-hero">
      <div className="sugarfree-hero__top">
        <div className="sugarfree-hero__title-box">
          <p className="sugarfree-hero__eyebrow">{eyebrow}</p>
          <h1 className="sugarfree-hero__title">{title}</h1>
        </div>

        <img className="sugarfree-hero__can" src={can} alt={title} />
      </div>

      {/* Böyük bəzək yazısı, ekran oxuyucusu oxumur */}
      <p
        className={
          isEdition
            ? 'sugarfree-hero__word sugarfree-hero__word--edition'
            : 'sugarfree-hero__word'
        }
        aria-hidden="true"
      >
        {word}
      </p>
    </div>
  );
}

export default SugarfreeHero;