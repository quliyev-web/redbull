import React, { useEffect, useRef, useState } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import '../../Music/Music.css';
import motorinqBanner from '../../../Images/motor-banner.jpg';
import motorinqBannerTablet from '../../../Images/motor-banner-tablet.jpg';
import motorinqBannerMobil from '../../../Images/motor-banner-mobil.jpg';
import motorinqKart from '../../../Images/motor-kart.jpg';
import motorinqKartTablet from '../../../Images/motor-kart-tablet.jpg';
import motorinqNext from '../../../Images/motor-novbeti.jpg';
import nurburq from '../../../Images/motor-nurburq.jpg';
import filmler from '../../../Images/motor-filmler.jpg';
import albon from '../../../Images/motor-albon.jpg';
import sade from '../../../Images/motor-sade.jpg';
import traslar from '../../../Images/motor-traslar.jpg';

function Motorinq() {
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
    document.title = 'Motorinq | Red Bull Motorsports';
    return () => {
      document.title = 'Red Bull Energy Drink – Qanadlandırııır';
    };
  }, []);

  return (
    <div className="music">
      <div className="music-banner">
        <picture>
          <source media="(max-width: 480px)" srcSet={motorinqBannerMobil} />
          <source media="(max-width: 1024px)" srcSet={motorinqBannerTablet} />
          <img src={motorinqBanner} alt="" className="music-banner-img" />
        </picture>
        <h1 className="music-title">Motorinq</h1>
      </div>

      <div className="music-card">
        <picture>
          <source media="(max-width: 1024px)" srcSet={motorinqKartTablet} />
          <img src={motorinqKart} alt="" className="music-card-img" />
        </picture>

        <div className="music-card-content">
          <h2 className="music-card-title">
            Maks Ferstappen 2027-ci ildə IMSA Daytona 24 Saat yarışında iştirak edəcək
          </h2>
          <p className="music-card-text">
            O, Daytona trasında virtual olaraq qalib gəlib. İndi isə dördqat Formula 1 dünya
            çempionu Maks Ferstappen bunu real həyatda da bacarmaq istəyir.
          </p>
          <div className="music-card-bottom">
            <button type="button" className="music-card-btn">Hekayəni Oxumaq</button>
            <span className="music-card-meta">Motorinq · 5 Min</span>
          </div>
        </div>
      </div>

      <section className="music-more">
        <h2 className="music-more-title">Daha çox hekayə oxu</h2>

        <div className="music-slider">
          <div className="music-list" ref={listRef} onScroll={checkArrows}>
            <div className="music-story">
              <div className="music-story-img">
                <img src={nurburq} alt="" />
              </div>
              <span className="music-story-tag">MOTORİNQ</span>
              <h3>Maks Ferstappen əfsanəvi Nürburqrinq 24 Saat yarışında iştirak edəcək</h3>
              <p>Dördqat F1 dünya çempionu Maks Ferstappen Nürburqrinq 24 Saat yarışında...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={filmler} alt="" />
              </div>
              <span className="music-story-tag">MOTORİNQ</span>
              <h3>Red Bull Dünyasından Türkcə Altyazılı Filmlər</h3>
              <p>Motorlu idman növləri, velosiped, e-sports və musiqi... Pulsuz və türk altyazıları ilə ba...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={albon} alt="" />
              </div>
              <span className="music-story-tag">MOTORİNQ</span>
              <h3>Aleks Albon özünün ilk virtual Qran Prisini qazanıb</h3>
              <p>İnterlaqosdakı virtual yarış trasında Aleks Albon gərgin mübarizədə Şarl Lekler...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={sade} alt="" />
              </div>
              <span className="music-story-tag">MOTORİNQ</span>
              <h3>Sadə avtoidman qaydaları</h3>
              <p>Avtoidman – avtomobilin hazır vəziyyətə gətirilməsi və onun idarə edilməsi üzrə yar...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={traslar} alt="" />
              </div>
              <span className="music-story-tag">F1</span>
              <h3>Ən yaxşı şəhər yarış trasları</h3>
              <p>Bu məqaləmizdə biz səni yaşayış ərazilərində yerləşən ən təhlükəli və gözəl...</p>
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
          <img src={motorinqNext} alt="" />
        </div>

        <div className="music-next-content">
          <span className="music-next-label">NÖVBƏTİ HEKAYƏNİ OXU</span>
          <div>
            <h2>Maks Ferstappen 2027-ci ildə IMSA Daytona 24 Saat yarışında iştirak edəcək</h2>
            <p>
              O, Daytona trasında virtual olaraq qalib gəlib. İndi isə dördqat Formula 1 dünya
              çempionu Maks Ferstappen bunu real həyatda da bacarmaq istəyir.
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

export default Motorinq;
