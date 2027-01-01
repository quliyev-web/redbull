import React, { useEffect, useRef, useState } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import '../../Music/Music.css';
import esportsBanner from '../../../Images/esports-banner.jpg';
import esportsBannerTablet from '../../../Images/esports-banner-tablet.jpg';
import esportsBannerMobil from '../../../Images/esports-banner-mobil.jpg';
import esportsKart from '../../../Images/esports-kart.jpg';
import esportsKartTablet from '../../../Images/esports-kart-tablet.jpg';
import esportsNext from '../../../Images/esports-novbeti.jpg';
import yusif from '../../../Images/esports-1.jpg';
import fc from '../../../Images/esports-2.jpg';
import yeni from '../../../Images/esports-3.jpg';
import yaris from '../../../Images/esports-4.jpg';
import tetris from '../../../Images/esports-5.jpg';

function Esports() {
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
    document.title = 'esports | Red Bull';
    return () => {
      document.title = 'Red Bull Energy Drink – Qanadlandırııır';
    };
  }, []);

  return (
    <div className="music">
      <div className="music-banner">
        <picture>
          <source media="(max-width: 480px)" srcSet={esportsBannerMobil} />
          <source media="(max-width: 1024px)" srcSet={esportsBannerTablet} />
          <img src={esportsBanner} alt="" className="music-banner-img" />
        </picture>
        <h1 className="music-title">esports</h1>
      </div>

      <div className="music-card">
        <picture>
          <source media="(max-width: 1024px)" srcSet={esportsKartTablet} />
          <img src={esportsKart} alt="" className="music-card-img" />
        </picture>

        <div className="music-card-content">
          <h2 className="music-card-title">
            GTA 6-da hiylə kodları
          </h2>
          <p className="music-card-text">
            GTA 6-da 61 hile kodu var: pul, tanklar və partlayan futbol topları! Amma bu dəfə
            kodları açmaq üçün müəyyən tapşırıqları tamamlamalısan. PS5 və Xbox üçün bütün kodlar və
            açılma şərtləri burada.
          </p>
          <div className="music-card-bottom">
            <button type="button" className="music-card-btn">Hekayəni Oxumaq</button>
            <span className="music-card-meta">Oyunlar · 11 Min</span>
          </div>
        </div>
      </div>

      <section className="music-more">
        <h2 className="music-more-title">Daha çox hekayə oxu</h2>

        <div className="music-slider">
          <div className="music-list" ref={listRef} onScroll={checkArrows}>
            <div className="music-story">
              <div className="music-story-img">
                <img src={yusif} alt="" />
              </div>
              <span className="music-story-tag">ESPORTS</span>
              <h3>Yusif Vəliyevin EA SPORTS FC™ uğurları və çempionluğa gedən yolu</h3>
              <p>İlk turnirindəki məğlubiyyət onu dayandırmadı. Daha çox məşq etdi, öz oyu...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={fc} alt="" />
              </div>
              <span className="music-story-tag">OYUNLAR</span>
              <h3>EA SPORTS FC™ 27-nin yeni multiplayer rejimi haqqında hər şey</h3>
              <p>25 sentyabr 2026-cı ildə dünya üzrə çıxacaq EA Sports FC 27 oyunun multiplay...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={yeni} alt="" />
              </div>
              <span className="music-story-tag">ESPORTS</span>
              <h3>2026-cı ildə çıxacaq ən yeni və maraqlı oyunlar</h3>
              <p>Oyun dünyası heç vaxt yerində saymır. Budur, yaxın aylarda rəflərdə və rəqəmsal...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={yaris} alt="" />
              </div>
              <span className="music-story-tag">OYUNLAR</span>
              <h3>2026-cı ildə səbirsizliklə gözlənilən 10 yarış oyunu</h3>
              <p>Sükanı hazırla, çünki real yarış simulyasiyalarından arcade yarış oyunların...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={tetris} alt="" />
              </div>
              <span className="music-story-tag">OYUNLAR</span>
              <h3>Dronlar Red Bull Tetris® World Final-da oyunun səviyyəsini necə artırdı</h3>
              <p>Tetris®-in dronlarla canlı oynandığını indiyə qədər heç kim görməmişdi. Və bunu...</p>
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
          <img src={esportsNext} alt="" />
        </div>

        <div className="music-next-content">
          <span className="music-next-label">NÖVBƏTİ HEKAYƏNİ OXU</span>
          <div>
            <h2>GTA 6-da hiylə kodları</h2>
            <p>
              GTA 6-da 61 hile kodu var: pul, tanklar və partlayan futbol topları! Amma bu dəfə
              kodları açmaq üçün müəyyən tapşırıqları tamamlamalısan. PS5 və Xbox üçün bütün kodlar
              və açılma şərtləri burada.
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

export default Esports;
