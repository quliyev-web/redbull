import React, { useEffect, useRef, useState } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import '../../Music/Music.css';
import azadFutbolBanner from '../../../Images/azad-banner.jpg';
import azadFutbolBannerTablet from '../../../Images/azad-banner-tablet.jpg';
import azadFutbolBannerMobil from '../../../Images/azad-banner-mobil.jpg';
import azadFutbolKart from '../../../Images/azad-kart.jpg';
import azadFutbolKartTablet from '../../../Images/azad-kart-tablet.jpg';
import azadFutbolNext from '../../../Images/azad-novbeti.jpg';
import yol from '../../../Images/azad-1.jpg';
import tus from '../../../Images/azad-2.jpg';
import neymar from '../../../Images/azad-3.jpg';
import neftci from '../../../Images/azad-4.jpg';
import zalsburq from '../../../Images/azad-5.jpg';

function AzadFutbol() {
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
    document.title = 'Azad üslublu Futbol | Red Bull';
    return () => {
      document.title = 'Red Bull Energy Drink – Qanadlandırııır';
    };
  }, []);

  return (
    <div className="music">
      <div className="music-banner">
        <picture>
          <source media="(max-width: 480px)" srcSet={azadFutbolBannerMobil} />
          <source media="(max-width: 1024px)" srcSet={azadFutbolBannerTablet} />
          <img src={azadFutbolBanner} alt="" className="music-banner-img" />
        </picture>
        <h1 className="music-title">Azad üslublu Futbol</h1>
      </div>

      <div className="music-card">
        <picture>
          <source media="(max-width: 1024px)" srcSet={azadFutbolKartTablet} />
          <img src={azadFutbolKart} alt="" className="music-card-img" />
        </picture>

        <div className="music-card-content">
          <h2 className="music-card-title" style={{ maxWidth: '500px' }}>
            Red Bull Four 2 Score Milli Finalına gəlməzdən əvvəl bilməli olduqların
          </h2>
          <p className="music-card-text">
            9 may saat 15:00-da Avropa Oyunları Parkı Red Bull Four 2 Score Milli Finalına ev
            sahibliyi edəcək. Seçmə mərhələlərdən keçən ən güclü 16 komanda artıq son dəfə meydanda
            üz-üzə gələcək.
          </p>
          <div className="music-card-bottom">
            <button type="button" className="music-card-btn">Hekayəni Oxumaq</button>
            <span className="music-card-meta">Azad üslublu Futbol · 2 Min</span>
          </div>
        </div>
      </div>

      <section className="music-more">
        <h2 className="music-more-title">Daha çox hekayə oxu</h2>

        <div className="music-slider">
          <div className="music-list" ref={listRef} onScroll={checkArrows}>
            <div className="music-story">
              <div className="music-story-img">
                <img src={yol} alt="" />
              </div>
              <span className="music-story-tag">FUTBOL</span>
              <h3>2023-cü il Red Bull Four 2 Score Dünya Finalı qaliblərinin keçdiyi yol</h3>
              <p>Red Bull Four 2 Score Dünya Finalı qaliblərinin keçdiyi uğur yolunda birlikdə...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={tus} alt="" />
              </div>
              <span className="music-story-tag">AZAD ÜSLUBLU FUTBOL</span>
              <h3>11 Tuş turnirinin qalibi seçildi</h3>
              <p>Bütün oyun boyu heç bir can itirməyən Məsim Rüstəmov turnirin qalibi olaraq 20...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={neymar} alt="" />
              </div>
              <span className="music-story-tag">AZAD ÜSLUBLU FUTBOL</span>
              <h3>Red Bull Neymar Jr’s Five 2022 turniri haqqında 6 məlumat</h3>
              <p>Dünyanın ən böyük beş nəfərlik futbol turniri olan “Red Bull Neymar Jr's Five” yen...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={neftci} alt="" />
              </div>
              <span className="music-story-tag">FUTBOL</span>
              <h3>"Neftçi"nin məşqçisi Mario Fernandes Kastelyano ilə müsahibə</h3>
              <p>Bu dəfə biz "Neftçi" FK-nın qonağıyıq. “Neftçi”nin fiziki hazırlıq üzrə məqşçisi...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={zalsburq} alt="" />
              </div>
              <span className="music-story-tag">AZAD ÜSLUBLU FUTBOL</span>
              <h3>Red Bull Zalsburq futbol klubunun məşqçisinin 7 ruhlandırıcı tövsiyəsi</h3>
              <p>Cesse Marş həyatda faydalı olacaq vacib və ruhlandırıcı məsləhətlərini paylaşdı.</p>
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
          <img src={azadFutbolNext} alt="" />
        </div>

        <div className="music-next-content">
          <span className="music-next-label">NÖVBƏTİ HEKAYƏNİ OXU</span>
          <div>
            <h2>Red Bull Four 2 Score Milli Finalına gəlməzdən əvvəl bilməli olduqların</h2>
            <p>
              9 may saat 15:00-da Avropa Oyunları Parkı Red Bull Four 2 Score Milli Finalına ev
              sahibliyi edəcək. Seçmə mərhələlərdən keçən ən güclü 16 komanda artıq son dəfə
              meydanda üz-üzə gələcək.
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

export default AzadFutbol;
