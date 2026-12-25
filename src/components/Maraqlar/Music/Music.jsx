import React, { useEffect, useRef, useState } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import './Music.css';
import musicBanner from '../../Images/musiqi-banner.jpg';
import musicBannerMobil from '../../Images/musiqi-banner-mobil.jpg';
import musicDj from '../../Images/musiqi-dj.jpg';
import musicDjTablet from '../../Images/musiqi-dj-tablet.jpg';
import musicNext from '../../Images/musiqi-novbeti.jpg';
import frhyme from '../../Images/musiqi-frhyme.jpg';
import frhymeMobil from '../../Images/musiqi-frhyme-mobil.jpg';
import noton from '../../Images/musiqi-noton.jpg';
import samra from '../../Images/musiqi-samra.jpg';
import uran from '../../Images/musiqi-uran.jpg';
import trino from '../../Images/musiqi-trino.jpg';

function Music() {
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
      {/* yuxarıdakı banner */}
      <div className="music-banner">
        <picture>
          {/* laptop, planşet və telefonda şəklin tam kadrı */}
          <source media="(max-width: 1024px)" srcSet={musicBannerMobil} />
          <img src={musicBanner} alt="" className="music-banner-img" />
        </picture>
        <h1 className="music-title">Musiqi</h1>
      </div>

      {/* bannerin üstünə çıxan böyük kart */}
      <a href="https://www.redbull.com/az-az/elektron-musigi" className="music-card">
        <picture>
          {/* laptop, planşet və telefonda şəkil bütöv görünür */}
          <source media="(max-width: 1024px)" srcSet={musicDjTablet} />
          <img src={musicDj} alt="" className="music-card-img" />
        </picture>

        <div className="music-card-content">
          <h2 className="music-card-title">
            House, techno, trance və&nbsp;daha artığı: Elektron musiqi janrlarına bələdçi
          </h2>
          <p className="music-card-text">
            House və techno-dan drum and bass və EDM-ə qədər elektron musiqi yarandığı gündən
            bəri yüzlərlə fərqli janra bölünüb. Bu bələdçidə elektron musiqi haqqında bilməli
            olduğun əsas məqamları topladıq.
          </p>
          <div className="music-card-bottom">
            <span className="music-card-btn">Hekayəni Oxumaq</span>
            <span className="music-card-meta">Musiqi · 11 Min</span>
          </div>
        </div>
      </a>

      {/* "Daha çox hekayə oxu" karuseli */}
      <section className="music-more">
        <h2 className="music-more-title">Daha çox hekayə oxu</h2>

        <div className="music-slider">
          <div className="music-list" ref={listRef} onScroll={checkArrows}>
            <a href="https://www.redbull.com/az-az/red-bull-64-bars-f-rhyme-prod-aligee" className="music-story">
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
            </a>

            <a href="https://www.redbull.com/az-az/red-bull-64-bars-noton-prod-amal" className="music-story">
              <div className="music-story-img">
                <img src={noton} alt="" />
              </div>
              <span className="music-story-tag">MUSİQİ</span>
              <h3>Red Bull 64 Bars: NOTON prod. AMAL'</h3>
              <p>Milyonlarla dinlənilən mahnıların müəllifi, battle rap-in sərt səsi NOTON – Elvin...</p>
              <span className="music-story-time">dəq. oxu</span>
            </a>

            <a href="https://www.redbull.com/az-az/red-bull-64-bars-samra-prod-aligee" className="music-story">
              <div className="music-story-img">
                <img src={samra} alt="" />
              </div>
              <span className="music-story-tag">MUSİQİ</span>
              <h3>Red Bull 64 Bars: SAMRA prod. ALIGEE</h3>
              <p>Samranı “Miracle” ilə tanıyanlar üçün bu çıxış sürpriz ola bilər lakin “Göz” və “AZN”i...</p>
              <span className="music-story-time">dəq. oxu</span>
            </a>

            <a href="https://www.redbull.com/az-az/red-bull-64-bars-uran-prod-amal" className="music-story">
              <div className="music-story-img">
                <img src={uran} alt="" />
              </div>
              <span className="music-story-tag">MUSİQİ</span>
              <h3>Red Bull 64 Bars URAN prod. AMAL'</h3>
              <p>Red Bull 64 Bars layihəsinin yeni epizodunda Uran iyirmi ildən artıq...</p>
              <span className="music-story-time">dəq. oxu</span>
            </a>

            <a href="https://www.redbull.com/az-az/red-bull-64-bars-trino-prod-amal" className="music-story">
              <div className="music-story-img">
                <img src={trino} alt="" />
              </div>
              <span className="music-story-tag">MUSİQİ</span>
              <h3>Red Bull 64 Bars: TRINO prod. AMAL'</h3>
              <p>İKİNCİ OLMAMAQ: TRİNO-NUN RED BULL 64 BARS HEKAYƏSİ</p>
              <span className="music-story-time">dəq. oxu</span>
            </a>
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

      {/* növbəti hekayə: şəkil solda, yazı sağda */}
      <section className="music-next-story">
        <a href="https://www.redbull.com/az-az/elektron-musigi" className="music-next-img">
          <img src={musicNext} alt="" />
        </a>

        <div className="music-next-content">
          <span className="music-next-label">NÖVBƏTİ HEKAYƏNİ OXU</span>
          <div>
            <h2>House, techno, trance və daha artığı: Elektron musiqi janrlarına bələdçi</h2>
            <p>
              House və techno-dan drum and bass və EDM-ə qədər elektron musiqi yarandığı gündən
              bəri yüzlərlə fərqli janra bölünüb. Bu bələdçidə elektron musiqi haqqında bilməli
              olduğun əsas məqamları topladıq.
            </p>
          </div>
          <div className="music-card-bottom">
            <a href="https://www.redbull.com/az-az/elektron-musigi" className="music-card-btn">Hekayəni Oxumaq</a>
            <span className="music-story-time">dəq. oxu</span>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Music;
