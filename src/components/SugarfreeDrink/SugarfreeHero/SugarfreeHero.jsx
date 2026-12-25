import './SugarfreeHero.css';
import sugarfreeCan from '../../Images/redbull-sugarfree.jpg';

function SugarfreeHero() {
  return (
    <div className="sugarfree-hero">
      <div className="sugarfree-hero__top">
        <div className="sugarfree-hero__title-box">
          <p className="sugarfree-hero__eyebrow">ŞƏKƏRSİZ QANADLAAAR</p>
          <h1 className="sugarfree-hero__title">Red Bull Sugarfree</h1>
        </div>

        <img
          className="sugarfree-hero__can"
          src={sugarfreeCan}
          alt="Red Bull Sugarfree"
        />
      </div>

      {/* Böyük bəzək yazısı: başlığın təkrarıdır, ona görə ekran oxuyucusu oxumur */}
      <p className="sugarfree-hero__word" aria-hidden="true">
        Sugarfree
      </p>
    </div>
  );
}

export default SugarfreeHero;