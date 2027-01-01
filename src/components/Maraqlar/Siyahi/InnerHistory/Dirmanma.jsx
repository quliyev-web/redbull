import React, { useEffect, useRef, useState } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import '../../Music/Music.css';
import dirmanmaBanner from '../../../Images/dirmanma-banner.jpg';
import dirmanmaBannerTablet from '../../../Images/dirmanma-banner-tablet.jpg';
import dirmanmaBannerMobil from '../../../Images/dirmanma-banner-mobil.jpg';
import dirmanmaKart from '../../../Images/dirmanma-kart.jpg';
import dirmanmaKartTablet from '../../../Images/dirmanma-kart-tablet.jpg';
import dirmanmaNext from '../../../Images/dirmanma-novbeti.jpg';
import domen from '../../../Images/dirmanma-1.jpg';
import olimpiya from '../../../Images/dirmanma-2.jpg';
import zirve from '../../../Images/dirmanma-3.jpg';
import divar from '../../../Images/dirmanma-4.jpg';
import ekstremal from '../../../Images/dirmanma-5.jpg';
import thomas from '../../../Images/dirmanma-thomas.jpg';

function Dirmanma() {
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
    document.title = 'Dırmanma | Red Bull';
    return () => {
      document.title = 'Red Bull Energy Drink – Qanadlandırııır';
    };
  }, []);

  return (
    <div className="music">
      <div className="music-banner">
        <picture>
          <source media="(max-width: 480px)" srcSet={dirmanmaBannerMobil} />
          <source media="(max-width: 1024px)" srcSet={dirmanmaBannerTablet} />
          <img src={dirmanmaBanner} alt="" className="music-banner-img" />
        </picture>
        <h1 className="music-title">Dırmanma</h1>
      </div>

      <div className="music-card">
        <picture>
          <source media="(max-width: 1024px)" srcSet={dirmanmaKartTablet} />
          <img src={dirmanmaKart} alt="" className="music-card-img" />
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
                <img src={domen} alt="" />
              </div>
              <span className="music-story-tag">DIRMANMA</span>
              <h3>Domen Skofic 2 500 metrdə ilk “uçan” dırmaşmanı gerçəkləşdirdi</h3>
              <p>Sloveniyalı alpinist Domen Škofic planerin qanadları altında cazibə qüvvəsinə meyda...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={olimpiya} alt="" />
              </div>
              <span className="music-story-tag">DIRMANMA</span>
              <h3>İdman Dırmanması Olimpiya Debütü edir: İdmanda Yeni Dövr</h3>
              <p>Paris 2024 Olimpiadası ilə idman dünyasında həyəcanlı və dinamik bir dövr...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={zirve} alt="" />
              </div>
              <span className="music-story-tag">DIRMANMA</span>
              <h3>Zirvəyə Doğru Addımlayanlar</h3>
              <p>Alpinizm, insanın özünü kəşf etdiyi və sərhədlərini aşdığı, yüksəkliklərdə...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={divar} alt="" />
              </div>
              <span className="music-story-tag">DIRMANMA</span>
              <h3>Dırmanmaq istəyəcəyin 9 divar</h3>
              <p>Gözün yuxarılardadır? Elə isə gəl dünyadakı ən gözəl süni dırmaşma divarlarından 9-u i...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={ekstremal} alt="" />
              </div>
              <span className="music-story-tag">PARAQLAYDİNQ</span>
              <h3>Azərbaycanda məşğul ola biləcəyiniz ekstremal idman növləri.</h3>
              <p>Ekstremal idmanla məşğul olan insanların sayı ilbəil artmaqdadır. Əgər nə ilə məşğul...</p>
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
          <img src={dirmanmaNext} alt="" />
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

export default Dirmanma;
