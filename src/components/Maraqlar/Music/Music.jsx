import React, { useEffect, useRef, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import './Music.css';
import musicBanner from '../../Images/musiqi-banner.jpg';
import musicBannerMobil from '../../Images/musiqi-banner-mobil.jpg';
import musicBars from '../../Images/musiqi-64bars.jpg';
import musicBarsTablet from '../../Images/musiqi-64bars-tablet.jpg';
import musicNext from '../../Images/musiqi-64bars-novbeti.jpg';
import house from '../../Images/musiqi-house.jpg';
import frhyme from '../../Images/musiqi-frhyme.jpg';
import frhymeMobil from '../../Images/musiqi-frhyme-mobil.jpg';
import noton from '../../Images/musiqi-noton.jpg';
import samra from '../../Images/musiqi-samra.jpg';
import uran from '../../Images/musiqi-uran.jpg';

function Music() {
  const navigate = useNavigate();
  const listRef = useRef(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  // karusel başdadırsa sol ox, sondadırsa sağ ox gizlənir
  const checkArrows = () => {
    const list = listRef.current;
    setAtStart(list.scrollLeft < 5);
    setAtEnd(list.scrollLeft > list.scrollWidth - list.clientWidth - 5);
  };

  // hər klikdə ekranda görünən kartlar qədər sürüşür
  const slide = (direction) => {
    const list = listRef.current;
    list.scrollBy({ left: direction * list.clientWidth, behavior: 'smooth' });
  };

      useEffect(() => {
          document.title = "Music | Red Bull";
          return () => {
              document.title = "Red Bull Energy Drink – Qanadlandırııır";
          };
      }, []);

  return (
    <div className="music">
      <div className="music-banner">
        <picture>
          <source media="(max-width: 1024px)" srcSet={musicBannerMobil} />
          <img src={musicBanner} alt="" className="music-banner-img" />
        </picture>
        <h1 className="music-title">Musiqi</h1>
      </div>

      <div className="music-card">
        <picture>
          <source media="(max-width: 1024px)" srcSet={musicBarsTablet} />
          <img src={musicBars} alt="" className="music-card-img" />
        </picture>

        <div className="music-card-content">
          <h2 className="music-card-title wide">
            Red Bull 64 Bars: Azərbaycanda ilk mövsümün yekunu
          </h2>
          <p className="music-card-text">
            Altı reper, iki prodüser və hər epizodda 64 sətir. Red Bull 64 Bars layihəsinin
            Azərbaycandakı ilk mövsümü başa çatdı. Gəl, onu birlikdə xatırlayaq.
          </p>
          <div className="music-card-bottom">
            <button
              type="button"
              className="music-card-btn"
              onClick={() => navigate('/maraqlar/musiqi/64-bars')}
            >
              Hekayəni Oxumaq
            </button>
            <span className="music-card-meta">Musiqi · 4 Min</span>
          </div>
        </div>
      </div>

      <section className="music-more">
        <h2 className="music-more-title">Daha çox hekayə oxu</h2>

        <div className="music-slider">
          <div className="music-list" ref={listRef} onScroll={checkArrows}>
            <NavLink to="/maraqlar/musiqi/elektron-musiqi" className="music-story">
              <div className="music-story-img">
                <img src={house} alt="" />
              </div>
              <span className="music-story-tag">MUSİQİ</span>
              <h3>House, techno, trance və daha artığı: Elektron musiqi janrlarına bələdçi</h3>
              <p>House və techno-dan drum and bass və EDM-ə qədər elektron musiqi yarandığı...</p>
              <span className="music-story-time">dəq. oxu</span>
            </NavLink>

            <NavLink to="/maraqlar/musiqi/frhyme" className="music-story">
              <div className="music-story-img">
                <picture>
                  <source media="(max-width: 480px)" srcSet={frhymeMobil} />
                  <img src={frhyme} alt="" />
                </picture>
              </div>
              <span className="music-story-tag">MUSİQİ</span>
              <h3>Red Bull 64 Bars: F'RHYME prod. ALIGEE</h3>
              <p>F'Rhyme Red Bull 64 Bars çıxışında Bakının küçələrinə qayıdır.</p>
              <span className="music-story-time">dəq. oxu</span>
            </NavLink>

            <NavLink to="/maraqlar/musiqi/noton" className="music-story">
              <div className="music-story-img">
                <img src={noton} alt="" />
              </div>
              <span className="music-story-tag">MUSİQİ</span>
              <h3>Red Bull 64 Bars: NOTON prod. AMAL'</h3>
              <p>Milyonlarla dinlənilən mahnıların müəllifi, battle rap-in sərt səsi NOTON – Elvin...</p>
              <span className="music-story-time">dəq. oxu</span>
            </NavLink>

            <NavLink to="/maraqlar/musiqi/samra" className="music-story">
              <div className="music-story-img">
                <img src={samra} alt="" />
              </div>
              <span className="music-story-tag">MUSİQİ</span>
              <h3>Red Bull 64 Bars: SAMRA prod. ALIGEE</h3>
              <p>Samranı “Miracle” ilə tanıyanlar üçün bu çıxış sürpriz ola bilər lakin “Göz” və “AZN”i...</p>
              <span className="music-story-time">dəq. oxu</span>
            </NavLink>

            <NavLink to="/maraqlar/musiqi/uran" className="music-story">
              <div className="music-story-img">
                <img src={uran} alt="" />
              </div>
              <span className="music-story-tag">MUSİQİ</span>
              <h3>Red Bull 64 Bars URAN prod. AMAL'</h3>
              <p>Red Bull 64 Bars layihəsinin yeni epizodunda Uran iyirmi ildən artıq...</p>
              <span className="music-story-time">dəq. oxu</span>
            </NavLink>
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
          <img src={musicNext} alt="" />
        </div>

        <div className="music-next-content">
          <span className="music-next-label">NÖVBƏTİ HEKAYƏNİ OXU</span>
          <div>
            <h2>Red Bull 64 Bars: Azərbaycanda ilk mövsümün&nbsp;yekunu</h2>
            <p>
              Altı reper, iki prodüser və hər epizodda 64 sətir. Red Bull 64 Bars layihəsinin
              Azərbaycandakı ilk mövsümü başa çatdı. Gəl, onu birlikdə xatırlayaq.
            </p>
          </div>
          <div className="music-card-bottom">
            <button
              type="button"
              className="music-card-btn"
              onClick={() => navigate('/maraqlar/musiqi/64-bars')}
            >
              Hekayəni Oxumaq
            </button>
            <span className="music-story-time">dəq. oxu</span>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Music;
