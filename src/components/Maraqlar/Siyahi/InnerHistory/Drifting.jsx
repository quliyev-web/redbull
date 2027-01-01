import React, { useEffect, useRef, useState } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { FaPlay } from 'react-icons/fa';
import '../../Music/Music.css';
import driftingBanner from '../../../Images/drift-banner.jpg';
import driftingBannerTablet from '../../../Images/drift-banner-tablet.jpg';
import driftingBannerMobil from '../../../Images/drift-banner-mobil.jpg';
import driftingKart from '../../../Images/drift-kart.jpg';
import driftingKartTablet from '../../../Images/drift-kart-tablet.jpg';
import driftingNext from '../../../Images/drift-novbeti.jpg';
import samaxi from '../../../Images/drift-samaxi.jpg';
import park from '../../../Images/drift-park.jpg';
import teker from '../../../Images/drift-teker.jpg';
import suallar from '../../../Images/drift-suallar.jpg';
import avtomobil from '../../../Images/drift-avtomobil.jpg';

function Drifting() {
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
    document.title = 'Drifting | Red Bull';
    return () => {
      document.title = 'Red Bull Energy Drink – Qanadlandırııır';
    };
  }, []);

  return (
    <div className="music">
      <div className="music-banner">
        <picture>
          <source media="(max-width: 480px)" srcSet={driftingBannerMobil} />
          <source media="(max-width: 1024px)" srcSet={driftingBannerTablet} />
          <img src={driftingBanner} alt="" className="music-banner-img" />
        </picture>
        <h1 className="music-title">Drifting</h1>
      </div>

      <div className="music-card">
        <picture>
          <source media="(max-width: 1024px)" srcSet={driftingKartTablet} />
          <img src={driftingKart} alt="" className="music-card-img" />
        </picture>

        <div className="music-card-content">
          <h2 className="music-card-title" style={{ marginBottom: '56px' }}>
            Abdo Feghali sərbəst qaçış ustasına qarşı
          </h2>
          <div className="music-card-bottom">
            <button type="button" className="music-card-btn" style={{ gap: '10px' }}>
              <FaPlay size={12} />
              Videoya Baxmaq
            </button>
            <span className="music-card-meta">Sərbəst qaçış · 3 dəq.</span>
          </div>
        </div>
      </div>

      <section className="music-more">
        <h2 className="music-more-title">Daha çox hekayə oxu</h2>

        <div className="music-slider">
          <div className="music-list" ref={listRef} onScroll={checkArrows}>
            <div className="music-story">
              <div className="music-story-img">
                <img src={samaxi} alt="" />
              </div>
              <span className="music-story-tag">DRİFTİNG</span>
              <h3>Red Bull sürət və yaradıcılığı Şamaxıda birləşdirdi</h3>
              <p>Sürət, drift və Şamaxının dağları bir araya gəldi! Gəl Red Bull-un “Awakening The...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={park} alt="" />
              </div>
              <span className="music-story-tag">DRİFTİNG</span>
              <h3>Red Bull Car Park Drift 2025 qalibi bəlli oldu!</h3>
              <p>28 iyun tarixində Dövlət Bayrağı Meydanında keçirilən Red Bull Car Park Dr...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={teker} alt="" />
              </div>
              <span className="music-story-tag">DRİFTİNG</span>
              <h3>Təkər izləri ilə yazılan tarix: Ən unudulmaz 5 drift şou</h3>
              <p>Red Bull-un həm yollarda həm də, ağıllarda iz qoyan 5 unudulmaz drift şousunu sənin...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={suallar} alt="" />
              </div>
              <span className="music-story-tag">DRİFTİNG</span>
              <h3>Drift haqqında tez-tez verilən suallar</h3>
              <p>Hazırda dünyanın ən sürətlə böyüyən motorsport növü olan drift, qlobal...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={avtomobil} alt="" />
              </div>
              <span className="music-story-tag">DRİFTİNG</span>
              <h3>Drift üçün ən yaxşı 5 avtomobil</h3>
              <p>Təkərlərin buraxdığı iz, mühərriklərin səsi və hər dönmənin öz havası var. Bu, drift...</p>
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
          <img src={driftingNext} alt="" />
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

export default Drifting;
