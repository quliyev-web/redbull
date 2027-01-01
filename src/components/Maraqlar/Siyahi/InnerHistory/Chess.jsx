import React, { useEffect, useRef, useState } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import '../../Music/Music.css';
import chessBanner from '../../../Images/chess-banner.jpg';
import chessBannerTablet from '../../../Images/chess-banner-tablet.jpg';
import chessBannerMobil from '../../../Images/chess-banner-mobil.jpg';
import chessKart from '../../../Images/chess-kart.jpg';
import chessKartTablet from '../../../Images/chess-kart-tablet.jpg';
import chessNext from '../../../Images/chess-novbeti.jpg';
import ustalar from '../../../Images/chess-1.jpg';
import tania from '../../../Images/chess-tania.jpg';

function Chess() {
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
    document.title = 'Chess | Red Bull';
    checkArrows();
    return () => {
      document.title = 'Red Bull Energy Drink – Qanadlandırııır';
    };
  }, []);

  return (
    <div className="music">
      <div className="music-banner">
        <picture>
          <source media="(max-width: 480px)" srcSet={chessBannerMobil} />
          <source media="(max-width: 1024px)" srcSet={chessBannerTablet} />
          <img src={chessBanner} alt="" className="music-banner-img" />
        </picture>
        <h1 className="music-title">Chess</h1>
      </div>

      <div className="music-card">
        <picture>
          <source media="(max-width: 1024px)" srcSet={chessKartTablet} />
          <img src={chessKart} alt="" className="music-card-img" />
        </picture>

        <div className="music-card-content">
          <h2 className="music-card-title" style={{ maxWidth: '560px' }}>
            Tania Sachdev: İdman şahmat oyununa necə təsir edir?
          </h2>
          <p className="music-card-text">
            Qrossmeyster Tanya Saçdev uzun turnirlərdə diqqətini necə topladığını və gərginliyin
            öhdəsindən necə gəldiyini danışır. Onun sirri idman, yoqa və düzgün düşüncə tərzidir.
          </p>
          <div className="music-card-bottom">
            <button type="button" className="music-card-btn">Hekayəni Oxumaq</button>
            <span className="music-card-person">
              <img src={tania} alt="" />
              Tania Sachdev
            </span>
            <span className="music-card-meta">Chess · 3 Min</span>
          </div>
        </div>
      </div>

      <section className="music-more">
        <h2 className="music-more-title">Daha çox hekayə oxu</h2>

        <div className="music-slider">
          <div className="music-list" ref={listRef} onScroll={checkArrows}>
            <div className="music-story">
              <div className="music-story-img">
                <img src={ustalar} alt="" />
              </div>
              <span className="music-story-tag">CHESS</span>
              <h3>Dünyanı Fəth Edən Şahmat Ustalarımız</h3>
              <p>Qeyri-adi oyun tərzləri ilə seçilən şahmat ustalarımız qlobal arenada da öz sözünü...</p>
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
          <img src={chessNext} alt="" />
        </div>

        <div className="music-next-content">
          <span className="music-next-label">NÖVBƏTİ HEKAYƏNİ OXU</span>
          <div>
            <h2>Tania Sachdev: İdman şahmat oyununa necə təsir edir?</h2>
            <p>
              Qrossmeyster Tanya Saçdev uzun turnirlərdə diqqətini necə topladığını və gərginliyin
              öhdəsindən necə gəldiyini danışır. Onun sirri idman, yoqa və düzgün düşüncə tərzidir.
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

export default Chess;
