import React, { useEffect, useRef, useState } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import '../../Music/Music.css';
import weightliftingBanner from '../../../Images/agir-banner.jpg';
import weightliftingBannerTablet from '../../../Images/agir-banner-tablet.jpg';
import weightliftingBannerMobil from '../../../Images/agir-banner-mobil.jpg';
import weightliftingKart from '../../../Images/agir-kart.jpg';
import weightliftingKartTablet from '../../../Images/agir-kart-tablet.jpg';
import weightliftingNext from '../../../Images/agir-novbeti.jpg';
import yeni from '../../../Images/agir-1.jpg';
import laura from '../../../Images/agir-laura.jpg';

function Weightlifting() {
  const listRef = useRef(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const checkArrows = () => {
    const list = listRef.current;
    setAtStart(list.scrollLeft < 5);
    setAtEnd(list.scrollLeft > list.scrollWidth - list.clientWidth - 5);
  };

  const slide = (direction) => {
    const list = listRef.current;
    list.scrollBy({ left: direction * list.clientWidth, behavior: 'smooth' });
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Weightlifting | Red Bull';
    checkArrows();
    return () => {
      document.title = 'Red Bull Energy Drink – Qanadlandırııır';
    };
  }, []);

  return (
    <div className="music">
      <div className="music-banner">
        <picture>
          <source media="(max-width: 480px)" srcSet={weightliftingBannerMobil} />
          <source media="(max-width: 1024px)" srcSet={weightliftingBannerTablet} />
          <img src={weightliftingBanner} alt="" className="music-banner-img" />
        </picture>
        <h1 className="music-title">Weightlifting</h1>
      </div>

      <div className="music-card">
        <picture>
          <source media="(max-width: 1024px)" srcSet={weightliftingKartTablet} />
          <img src={weightliftingKart} alt="" className="music-card-img" />
        </picture>

        <div className="music-card-content">
          <h2 className="music-card-title" style={{ maxWidth: '550px' }}>
            Peşəkar məsləhətləri: Ağır çəki qaldırarkən zədələrdən necə qorunmaq olar?
          </h2>
          <p className="music-card-text">
            Bədəninə və icra texnikana zərər vermədən ağır çəkilər qaldırmaq istəyirsən? Dünya
            çempionu Laura Horvat ağır yük altında həm güclü, həm də təhlükəsiz qalmağın yollarını
            səninlə bölüşür.
          </p>
          <div className="music-card-bottom">
            <button type="button" className="music-card-btn">Hekayəni Oxumaq</button>
            <span className="music-card-person">
              <img src={laura} alt="" />
              Laura Horváth
            </span>
            <span className="music-card-meta">Fitnes · 4 Min</span>
          </div>
        </div>
      </div>

      <section className="music-more">
        <h2 className="music-more-title">Daha çox hekayə oxu</h2>

        <div className="music-slider">
          <div className="music-list" ref={listRef} onScroll={checkArrows}>
            <div className="music-story">
              <div className="music-story-img">
                <img src={yeni} alt="" />
              </div>
              <span className="music-story-tag">WEİGHTLİFTİNG</span>
              <h3>Yeni başlayanların ağırlıq qaldırma haqqında bilməli olduğu 7 şey</h3>
              <p>Fitnesdə səviyyəni qaldırmaq üçün ağırlıq qaldırma məşqinə dair bu sadə məsələlər...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>
          </div>

          <button
            type="button"
            aria-label="Əvvəlki"
            className={atStart ? 'music-arrow music-prev off' : 'music-arrow music-prev'}
            onClick={() => slide(-1)}
          >
            <FiChevronLeft />
          </button>
          <button
            type="button"
            aria-label="Növbəti"
            className={atEnd ? 'music-arrow music-next off' : 'music-arrow music-next'}
            onClick={() => slide(1)}
          >
            <FiChevronRight />
          </button>
        </div>
      </section>

      <section className="music-next-story">
        <div className="music-next-img">
          <img src={weightliftingNext} alt="" />
        </div>

        <div className="music-next-content">
          <span className="music-next-label">NÖVBƏTİ HEKAYƏNİ OXU</span>
          <div>
            <h2>Peşəkar məsləhətləri: Ağır çəki qaldırarkən zədələrdən necə qorunmaq olar?</h2>
            <p>
              Bədəninə və icra texnikana zərər vermədən ağır çəkilər qaldırmaq istəyirsən? Dünya
              çempionu Laura Horvat ağır yük altında həm güclü, həm də təhlükəsiz qalmağın yollarını
              səninlə bölüşür.
            </p>
          </div>
          <div className="music-card-bottom">
            <button type="button" className="music-card-btn">Hekayəni Oxumaq</button>
            <span className="music-story-time">dəq. oxu</span>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Weightlifting;
