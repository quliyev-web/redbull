import React, { useEffect, useRef, useState } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import '../../Music/Music.css';
import kartinqBanner from '../../../Images/kartinq-banner.jpg';
import kartinqBannerTablet from '../../../Images/kartinq-banner-tablet.jpg';
import kartinqBannerMobil from '../../../Images/kartinq-banner-mobil.jpg';
import kartinqKart from '../../../Images/kartinq-kart.jpg';
import kartinqKartTablet from '../../../Images/kartinq-kart-tablet.jpg';
import kartinqNext from '../../../Images/kartinq-novbeti.jpg';
import sehv from '../../../Images/kartinq-sehv.jpg';
import qalib from '../../../Images/kartinq-qalib.jpg';
import yaponiya from '../../../Images/kartinq-yaponiya.jpg';

function Kartinq() {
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
    document.title = 'Kartinq | Red Bull';
    checkArrows();
    return () => {
      document.title = 'Red Bull Energy Drink – Qanadlandırııır';
    };
  }, []);

  return (
    <div className="music">
      <div className="music-banner">
        <picture>
          <source media="(max-width: 480px)" srcSet={kartinqBannerMobil} />
          <source media="(max-width: 1024px)" srcSet={kartinqBannerTablet} />
          <img src={kartinqBanner} alt="" className="music-banner-img" />
        </picture>
        <h1 className="music-title">Kartinq</h1>
      </div>

      <div className="music-card">
        <picture>
          <source media="(max-width: 1024px)" srcSet={kartinqKartTablet} />
          <img src={kartinqKart} alt="" className="music-card-img" />
        </picture>

        <div className="music-card-content">
          <h2 className="music-card-title" style={{ maxWidth: '580px' }}>
            Max vs 100 nəticələri: Bütün sürücülərin yekun sıralaması
          </h2>
          <p className="music-card-text">
            Maks Ferstappen Silverstounda keçirilən "Max vs 100" yarışında 101 kartinq sürücüsü
            arasında mübarizəyə qoşuldu. 14 dövrədən ibarət yarışın yekun sıralaması ilə tanış ol.
          </p>
          <div className="music-card-bottom">
            <button type="button" className="music-card-btn">Hekayəni Oxumaq</button>
            <span className="music-card-meta">Kartinq · 1 Min</span>
          </div>
        </div>
      </div>

      <section className="music-more">
        <h2 className="music-more-title">Daha çox hekayə oxu</h2>

        <div className="music-slider">
          <div className="music-list" ref={listRef} onScroll={checkArrows}>
            <div className="music-story">
              <div className="music-story-img">
                <img src={sehv} alt="" />
              </div>
              <span className="music-story-tag">KARTİNQ</span>
              <h3>Kartinqə yeni başlayırsan? Bu 7 səhvdən uzaq dur</h3>
              <p>Kartinqə yeni başlayırsan? Yeni başlayanların ən çox etdiyi səhvləri sənin üçün bir yerə...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={qalib} alt="" />
              </div>
              <span className="music-story-tag">KARTİNQ</span>
              <h3>“Red Bull Bərk Sürən” turnirin qalibləri müəyyən olundu.</h3>
              <p>11 iyul tarixində “Red Bull Bərk Sürən” Go-Kart turniri “Baku City Karting”də baş tutdu.</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={yaponiya} alt="" />
              </div>
              <span className="music-story-tag">KARTİNQ</span>
              <h3>Kartinq arabası ilə yola düşdü</h3>
              <p>Yaponiyanın küçələrində 50 sm3 kartinq arabası ilə yürüş keçirən sürücünün...</p>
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
          <img src={kartinqNext} alt="" />
        </div>

        <div className="music-next-content">
          <span className="music-next-label">NÖVBƏTİ HEKAYƏNİ OXU</span>
          <div>
            <h2>Max vs 100 nəticələri: Bütün sürücülərin yekun sıralaması</h2>
            <p>
              Maks Ferstappen Silverstounda keçirilən "Max vs 100" yarışında 101 kartinq sürücüsü
              arasında mübarizəyə qoşuldu. 14 dövrədən ibarət yarışın yekun sıralaması ilə tanış ol.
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

export default Kartinq;
