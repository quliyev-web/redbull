import React, { useEffect, useRef, useState } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import '../../Music/Music.css';
import urbanClimbingBanner from '../../../Images/urban-banner.jpg';
import urbanClimbingBannerTablet from '../../../Images/urban-banner-tablet.jpg';
import urbanClimbingBannerMobil from '../../../Images/urban-banner-mobil.jpg';
import urbanClimbingKart from '../../../Images/dirmanma-kart.jpg';
import urbanClimbingKartTablet from '../../../Images/dirmanma-kart-tablet.jpg';
import urbanClimbingNext from '../../../Images/dirmanma-novbeti.jpg';
import urbeks from '../../../Images/urban-1.jpg';
import oleq from '../../../Images/urban-2.jpg';
import thomas from '../../../Images/dirmanma-thomas.jpg';

function UrbanClimbing() {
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
    document.title = 'Urban Climbing | Red Bull';
    checkArrows();
    return () => {
      document.title = 'Red Bull Energy Drink – Qanadlandırııır';
    };
  }, []);

  return (
    <div className="music">
      <div className="music-banner">
        <picture>
          <source media="(max-width: 480px)" srcSet={urbanClimbingBannerMobil} />
          <source media="(max-width: 1024px)" srcSet={urbanClimbingBannerTablet} />
          <img src={urbanClimbingBanner} alt="" className="music-banner-img" />
        </picture>
        <h1 className="music-title">Urban Climbing</h1>
      </div>

      <div className="music-card">
        <picture>
          <source media="(max-width: 1024px)" srcSet={urbanClimbingKartTablet} />
          <img src={urbanClimbingKart} alt="" className="music-card-img" />
        </picture>

        <div className="music-card-content">
          <h2 className="music-card-title" style={{ maxWidth: '550px' }}>
            600 tutacaqlı asma nərdivanla körpünü keçmək heç də asan deyildi
          </h2>
          <p className="music-card-text">
            216 metr yüksəklik, 600 tutacaq və cəmi 45 dəqiqəlik mübarizə! Thomas van Tonder
            Afrikanın ən hündür körpüsünü asma nərdivanla keçdi.
          </p>
          <div className="music-card-bottom">
            <button type="button" className="music-card-btn">Hekayəni Oxumaq</button>
            <span className="music-card-person">
              <img src={thomas} alt="" />
              Thomas van Tonder
            </span>
            <span className="music-card-meta">Dırmanma · 8 Min</span>
          </div>
        </div>
      </div>

      <section className="music-more">
        <h2 className="music-more-title">Daha çox hekayə oxu</h2>

        <div className="music-slider">
          <div className="music-list" ref={listRef} onScroll={checkArrows}>
            <div className="music-story">
              <div className="music-story-img">
                <img src={urbeks} alt="" />
              </div>
              <span className="music-story-tag">URBAN CLİMBİNG</span>
              <h3>Urbeksin həyəcanverici treylerini izlə</h3>
              <p>Qan təzyiqi dərmanını özünlə götür, çünki sənin adrenalinin Urbekslə birlikdə göyə...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={oleq} alt="" />
              </div>
              <span className="music-story-tag">URBAN CLİMBİNG</span>
              <h3>Urbeksi növbəti səviyyəyə qaldıran şəxslə tanış ol</h3>
              <p>Oleq Kriket: Bu insan səni şəhər gəzintisinə əvvəl təsəvvür etmədiyin formada...</p>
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
          <img src={urbanClimbingNext} alt="" />
        </div>

        <div className="music-next-content">
          <span className="music-next-label">NÖVBƏTİ HEKAYƏNİ OXU</span>
          <div>
            <h2>600 tutacaqlı asma nərdivanla körpünü keçmək heç də asan deyildi</h2>
            <p>
              216 metr yüksəklik, 600 tutacaq və cəmi 45 dəqiqəlik mübarizə! Thomas van Tonder
              Afrikanın ən hündür körpüsünü asma nərdivanla keçdi.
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

export default UrbanClimbing;
