import React, { useEffect, useRef, useState } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import '../../Music/Music.css';
import travelBanner from '../../../Images/travel-banner.jpg';
import travelBannerTablet from '../../../Images/travel-banner-tablet.jpg';
import travelBannerMobil from '../../../Images/travel-banner-mobil.jpg';
import travelKart from '../../../Images/travel-kart.jpg';
import travelKartTablet from '../../../Images/travel-kart-tablet.jpg';
import travelNext from '../../../Images/travel-novbeti.jpg';
import plan from '../../../Images/travel-1.jpg';
import yay from '../../../Images/travel-2.jpg';
import isti from '../../../Images/travel-3.jpg';
import olke from '../../../Images/travel-4.jpg';
import esya from '../../../Images/travel-5.jpg';

function Travel() {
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
    document.title = 'Travel';
    return () => {
      document.title = 'Red Bull Energy Drink – Qanadlandırııır';
    };
  }, []);

  return (
    <div className="music">
      <div className="music-banner">
        <picture>
          <source media="(max-width: 480px)" srcSet={travelBannerMobil} />
          <source media="(max-width: 1024px)" srcSet={travelBannerTablet} />
          <img src={travelBanner} alt="" className="music-banner-img" />
        </picture>
        <h1 className="music-title">travel</h1>
      </div>

      <div className="music-card">
        <picture>
          <source media="(max-width: 1024px)" srcSet={travelKartTablet} />
          <img src={travelKart} alt="" className="music-card-img" />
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
                <img src={plan} alt="" />
              </div>
              <span className="music-story-tag">TRAVEL</span>
              <h3>Səyahət planın varsa, bu 5 tövsiyəni unutma</h3>
              <p>Sərhədləri aşmağa hazırsan? Səyahət etmək sadəcə bilet alıb turist kimi harasa getmək...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={yay} alt="" />
              </div>
              <span className="music-story-tag">TRAVEL</span>
              <h3>Yay aylarında səyahət etməli 5 fərqli məkan</h3>
              <p>Növbəti tətil planını qurmamış bu məkanlara nəzər yetirməyində fayda var.</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={isti} alt="" />
              </div>
              <span className="music-story-tag">TRAVEL</span>
              <h3>İsti havalarda səyahət edilməli 6 məkan</h3>
              <p>Növbəti tətil planını qurmamış bu məkanlara nəzər yetirməyində fayda var.</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={olke} alt="" />
              </div>
              <span className="music-story-tag">TRAVEL</span>
              <h3>Adrenalin və həyəcan dolu səyahət üçün 5 ölkə</h3>
              <p>Ürək döyüntünü artıracaq fəaliyyətlər axtarışındasansa, adrenalin dolu...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={esya} alt="" />
              </div>
              <span className="music-story-tag">TRAVEL</span>
              <h3>Səyahət zamanı yanından ayırmamalı olduğun əşyalar</h3>
              <p>Çamadanını yığmamış bu siyahıya bir göz gəzdirsən, səyahət zamanı yaşaya biləcəyi...</p>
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
          <img src={travelNext} alt="" />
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

export default Travel;
