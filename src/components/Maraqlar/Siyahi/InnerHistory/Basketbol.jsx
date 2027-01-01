import React, { useEffect, useRef, useState } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import '../../Music/Music.css';
import basketbolBanner from '../../../Images/basketbol-banner.jpg';
import basketbolBannerTablet from '../../../Images/basketbol-banner-tablet.jpg';
import basketbolBannerMobil from '../../../Images/basketbol-banner-mobil.jpg';
import basketbolKart from '../../../Images/travel-kart.jpg';
import basketbolKartTablet from '../../../Images/travel-kart-tablet.jpg';
import basketbolNext from '../../../Images/travel-novbeti.jpg';
import dubay from '../../../Images/basketbol-1.jpg';
import milli from '../../../Images/basketbol-2.jpg';
import iller from '../../../Images/basketbol-3.jpg';
import moda from '../../../Images/basketbol-4.jpg';
import tarix from '../../../Images/basketbol-5.jpg';

function Basketbol() {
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
    document.title = 'Basketball | Red Bull';
    return () => {
      document.title = 'Red Bull Energy Drink – Qanadlandırııır';
    };
  }, []);

  return (
    <div className="music">
      <div className="music-banner">
        <picture>
          <source media="(max-width: 480px)" srcSet={basketbolBannerMobil} />
          <source media="(max-width: 1024px)" srcSet={basketbolBannerTablet} />
          <img src={basketbolBanner} alt="" className="music-banner-img" />
        </picture>
        <h1 className="music-title">Basketbol</h1>
      </div>

      <div className="music-card">
        <picture>
          <source media="(max-width: 1024px)" srcSet={basketbolKartTablet} />
          <img src={basketbolKart} alt="" className="music-card-img" />
        </picture>

        <div className="music-card-content">
          <h2 className="music-card-title" style={{ maxWidth: '560px' }}>
            2026-cı ildə gedə biləcəyin Red Bull tədbirləri
          </h2>
          <p className="music-card-text">
            İstər dünya səviyyəli idmançıları canlı izləmək, istərsə də atmosferi yerində yaşamaq
            üçün, 2026-cı ildə qaçırmaq istəməyəcəyin Red Bull tədbirləri bunlardır.
          </p>
          <div className="music-card-bottom">
            <button type="button" className="music-card-btn">Hekayəni Oxumaq</button>
            <span className="music-card-meta">Travel · 6 Min</span>
          </div>
        </div>
      </div>

      <section className="music-more">
        <h2 className="music-more-title">Daha çox hekayə oxu</h2>

        <div className="music-slider">
          <div className="music-list" ref={listRef} onScroll={checkArrows}>
            <div className="music-story">
              <div className="music-story-img">
                <img src={dubay} alt="" />
              </div>
              <span className="music-story-tag">BASKETBOL</span>
              <h3>Red Bull Half Court Dünya Finalı 2025 – Basketbol Futuristik Ritmlə qarışır</h3>
              <p>28–29 noyabrda Dubay öz enerjisini maksimuma qaldırır. Dünyanın ən güclü...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={milli} alt="" />
              </div>
              <span className="music-story-tag">BASKETBOL</span>
              <h3>Red Bull Half Court 2025 Milli Finalında qaliblər bəllidir</h3>
              <p>7 sentyabırında Dəniz Mall-un qarşısında keçirilən Red Bull Half Court tədbirində ən...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={iller} alt="" />
              </div>
              <span className="music-story-tag">BASKETBOL</span>
              <h3>Red Bull Half Court tədbirində keçdiyimiz illərdə nələr baş verib?</h3>
              <p>Red Bull Half Court-u açıqlamaq üçün çox söz demək olar, amma onu ən yaxşı bir...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={moda} alt="" />
              </div>
              <span className="music-story-tag">BASKETBOL</span>
              <h3>Basketbol və streetball-un modaya təsir etdiyi 10 yol</h3>
              <p>Formalar. Ayaqqabılar. Özünəməxsusluq. Üslublar. Basketbol və dəbin sinerjisi indi...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={tarix} alt="" />
              </div>
              <span className="music-story-tag">BASKETBOL</span>
              <h3>Azərbaycanda basketbol tarixi və ən uğurlu oyunçuları</h3>
              <p>Topun səbətdən keçən səsi və qələbənin verdiyi sevinc... Sən də Azərbaycanın...</p>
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
          <img src={basketbolNext} alt="" />
        </div>

        <div className="music-next-content">
          <span className="music-next-label">NÖVBƏTİ HEKAYƏNİ OXU</span>
          <div>
            <h2>2026-cı ildə gedə biləcəyin Red Bull tədbirləri</h2>
            <p>
              İstər dünya səviyyəli idmançıları canlı izləmək, istərsə də atmosferi yerində yaşamaq
              üçün, 2026-cı ildə qaçırmaq istəməyəcəyin Red Bull tədbirləri bunlardır.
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

export default Basketbol;
