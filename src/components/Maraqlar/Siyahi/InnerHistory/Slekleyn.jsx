import React, { useEffect, useRef, useState } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import '../../Music/Music.css';
import slekleynBanner from '../../../Images/slekleyn-banner.jpg';
import slekleynBannerTablet from '../../../Images/slekleyn-banner-tablet.jpg';
import slekleynBannerMobil from '../../../Images/slekleyn-banner-mobil.jpg';
import slekleynKart from '../../../Images/slekleyn-kart.jpg';
import slekleynKartTablet from '../../../Images/slekleyn-kart-tablet.jpg';
import slekleynNext from '../../../Images/slekleyn-novbeti.jpg';
import yaan from '../../../Images/slekleyn-1.jpg';
import ip from '../../../Images/slekleyn-2.jpg';
import macera from '../../../Images/slekleyn-3.jpg';
import tros from '../../../Images/slekleyn-4.jpg';
import qamak from '../../../Images/slekleyn-5.jpg';

function Slekleyn() {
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
    document.title = 'Slekleyn | Red Bull';
    return () => {
      document.title = 'Red Bull Energy Drink – Qanadlandırııır';
    };
  }, []);

  return (
    <div className="music">
      <div className="music-banner">
        <picture>
          <source media="(max-width: 480px)" srcSet={slekleynBannerMobil} />
          <source media="(max-width: 1024px)" srcSet={slekleynBannerTablet} />
          <img src={slekleynBanner} alt="" className="music-banner-img" />
        </picture>
        <h1 className="music-title">Slekleyn</h1>
      </div>

      <div className="music-card">
        <picture>
          <source media="(max-width: 1024px)" srcSet={slekleynKartTablet} />
          <img src={slekleynKart} alt="" className="music-card-img" />
        </picture>

        <div className="music-card-content">
          <h2 className="music-card-title" style={{ maxWidth: '610px' }}>
            Red Bull Yağlı Dirək Pirallahıda həyəcan dolu anlar yaşatdı
          </h2>
          <p className="music-card-text">
            Bəzən qalib gəlmək üçün sürətli olmaq kifayət etmir. Bəzən tarazlığını qorumalı, bəzən
            risk etməli, bəzən isə son ana qədər təslim olmamalısan.
          </p>
          <div className="music-card-bottom">
            <button type="button" className="music-card-btn">Hekayəni Oxumaq</button>
            <span className="music-card-meta">Slekleyn · 2 Min</span>
          </div>
        </div>
      </div>

      <section className="music-more">
        <h2 className="music-more-title">Daha çox hekayə oxu</h2>

        <div className="music-slider">
          <div className="music-list" ref={listRef} onScroll={checkArrows}>
            <div className="music-story">
              <div className="music-story-img">
                <img src={yaan} alt="" />
              </div>
              <span className="music-story-tag">SLEKLEYN</span>
              <h3>Yaan Ruz: Qravitasiyanı Məğlub Edən Sleklayn Əfsanəsi</h3>
              <p>Səmaları “fəth edən” bu əfsanə öz şousu ilə hər kəsi valeh edir. Məqaləmizə keçid...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={ip} alt="" />
              </div>
              <span className="music-story-tag">SLEKLEYN</span>
              <h3>İp üzərində tarazlığını saxlayaraq gəzməyin 8 yolu</h3>
              <p>İp üzərində tarazlığını saxlayaraq gəzməyin 8 yolu</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={macera} alt="" />
              </div>
              <span className="music-story-tag">DIRMANMA</span>
              <h3>2016-cı ilin macərası 80 saniyədə</h3>
              <p>Diqqət: izləyəcəyin video 2017-ci il üçün etmək istədiyinin siyahısına rəngarənglik...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={tros} alt="" />
              </div>
              <span className="music-story-tag">SLEKLEYN</span>
              <h3>Tros üzərində 75 km/s sürətlə sörfinq</h3>
              <p>Uçan Fransızlar yeni videoları ilə geri qayıdırlar. Xətt boyunca indi aşağı en!</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={qamak} alt="" />
              </div>
              <span className="music-story-tag">B.A.S.E. TULLANMA</span>
              <h3>Dünyanın ən böyük qamakın üzərində dəlilik etmək</h3>
              <p>Spacenet qayıdıb və o, əvvəlkindən daha böyükdür. Valeh olacağınıza hazır olun.</p>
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
          <img src={slekleynNext} alt="" />
        </div>

        <div className="music-next-content">
          <span className="music-next-label">NÖVBƏTİ HEKAYƏNİ OXU</span>
          <div>
            <h2>Red Bull Yağlı Dirək Pirallahıda həyəcan dolu anlar yaşatdı</h2>
            <p>
              Bəzən qalib gəlmək üçün sürətli olmaq kifayət etmir. Bəzən tarazlığını qorumalı, bəzən
              risk etməli, bəzən isə son ana qədər təslim olmamalısan.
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

export default Slekleyn;
