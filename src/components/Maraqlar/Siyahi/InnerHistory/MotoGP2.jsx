import React, { useEffect, useRef, useState } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import '../../Music/Music.css';
import motoGP2Banner from '../../../Images/moto-gp-banner.jpg';
import motoGP2BannerTablet from '../../../Images/moto-gp-banner-tablet.jpg';
import motoGP2BannerMobil from '../../../Images/moto-gp-banner-mobil.jpg';
import motoGP2Kart from '../../../Images/motogp-kart.jpg';
import motoGP2KartTablet from '../../../Images/motogp-kart-tablet.jpg';
import motoGP2Next from '../../../Images/motogp-novbeti.jpg';
import velosiped from '../../../Images/motogp-velosiped.jpg';
import markiz from '../../../Images/motogp-markiz.jpg';
import toro from '../../../Images/motogp-toro.jpg';
import film from '../../../Images/motogp-film.jpg';
import proqnoz from '../../../Images/motogp-proqnoz.jpg';

function MotoGP2() {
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
    document.title = 'Moto GP | Red Bull';
    return () => {
      document.title = 'Red Bull Energy Drink – Qanadlandırııır';
    };
  }, []);

  return (
    <div className="music">
      <div className="music-banner">
        <picture>
          <source media="(max-width: 480px)" srcSet={motoGP2BannerMobil} />
          <source media="(max-width: 1024px)" srcSet={motoGP2BannerTablet} />
          <img src={motoGP2Banner} alt="" className="music-banner-img" />
        </picture>
        <h1 className="music-title">Moto GP</h1>
      </div>

      <div className="music-card">
        <picture>
          <source media="(max-width: 1024px)" srcSet={motoGP2KartTablet} />
          <img src={motoGP2Kart} alt="" className="music-card-img" />
        </picture>

        <div className="music-card-content">
          <h2 className="music-card-title" style={{ maxWidth: '580px' }}>
            Formula 1 yenidən Bakıda: Sürət və adrenalin geri qayıdır
          </h2>
          <p className="music-card-text">
            Dünyanın ən sürətli küçə halqası motorsport mühərriklərinin səsi ilə yenidən canlanır.
            Bakı möhtəşəm Formula 1 yarışına ev sahibliyi etməyə hazırlaşır.
          </p>
          <div className="music-card-bottom">
            <button type="button" className="music-card-btn">Hekayəni Oxumaq</button>
            <span className="music-card-meta">MotoGP · 2 Min</span>
          </div>
        </div>
      </div>

      <section className="music-more">
        <h2 className="music-more-title">Daha çox hekayə oxu</h2>

        <div className="music-slider">
          <div className="music-list" ref={listRef} onScroll={checkArrows}>
            <div className="music-story">
              <div className="music-story-img">
                <img src={velosiped} alt="" />
              </div>
              <span className="music-story-tag">MOTOGP</span>
              <h3>Soyuq havalarda velosiped sürmək. Daim hərəkətdə qalmaq üçün tövsiyələr</h3>
              <p>Bəzi insanlar qışın gəlişi ilə isti havalardakı aktiv həyatları ilə növbəti fəslə qədər...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={markiz} alt="" />
              </div>
              <span className="music-story-tag">MOTOGP</span>
              <h3>Mark Markizin zirvəyə doğru yolu</h3>
              <p>Mark Markiz beşqat MotoGP çempionudur və 5 dəfə mükafat sinfinə məxsus titul almı...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={toro} alt="" />
              </div>
              <span className="music-story-tag">F1</span>
              <h3>Formula 1 Moto GP-yə qarşı</h3>
              <p>Marc Marquez Red Bull Ring-də həm motosikletinə həm də Toro Rosso maşının...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={film} alt="" />
              </div>
              <span className="music-story-tag">MOTOGP</span>
              <h3>Motosiklet yarışları haqqında bu vaxta qədər çəkilən 6 ən yaxşı film</h3>
              <p>Yarışma sezonu başlamadan əvvəl, iki-təkərlilərdən bəsinizi götürmək istəyirsiz?...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={proqnoz} alt="" />
              </div>
              <span className="music-story-tag">MOTOGP</span>
              <h3>MotoGP mövsümü üçün 10 cəsarətli proqnoz</h3>
              <p>2018-ci ildə iki təkər üzərində nə olacağını bilmək istəyirsiniz? Biz proqnoz üçün krista...</p>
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
          <img src={motoGP2Next} alt="" />
        </div>

        <div className="music-next-content">
          <span className="music-next-label">NÖVBƏTİ HEKAYƏNİ OXU</span>
          <div>
            <h2>Formula 1 yenidən Bakıda: Sürət və adrenalin geri qayıdır</h2>
            <p>
              Dünyanın ən sürətli küçə halqası motorsport mühərriklərinin səsi ilə yenidən canlanır.
              Bakı möhtəşəm Formula 1 yarışına ev sahibliyi etməyə hazırlaşır.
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

export default MotoGP2;
