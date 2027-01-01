import React, { useEffect, useRef, useState } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import '../../Music/Music.css';
import aerobatikUcusBanner from '../../../Images/aero-banner.jpg';
import aerobatikUcusBannerTablet from '../../../Images/aero-banner-tablet.jpg';
import aerobatikUcusBannerMobil from '../../../Images/aero-banner-mobil.jpg';
import aerobatikUcusKart from '../../../Images/aero-kart.jpg';
import aerobatikUcusKartTablet from '../../../Images/aero-kart-tablet.jpg';
import aerobatikUcusNext from '../../../Images/aero-novbeti.jpg';
import ucus from '../../../Images/aero-1.jpg';
import tunel from '../../../Images/aero-2.jpg';
import bulls from '../../../Images/aero-3.jpg';
import dron from '../../../Images/aero-4.jpg';
import atlanma from '../../../Images/aero-5.jpg';
import dario from '../../../Images/aero-dario.jpg';

function AerobatikUcus() {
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
    document.title = 'Aerobatik Uçuş | Red Bull';
    return () => {
      document.title = 'Red Bull Energy Drink – Qanadlandırııır';
    };
  }, []);

  return (
    <div className="music">
      <div className="music-banner">
        <picture>
          <source media="(max-width: 480px)" srcSet={aerobatikUcusBannerMobil} />
          <source media="(max-width: 1024px)" srcSet={aerobatikUcusBannerTablet} />
          <img src={aerobatikUcusBanner} alt="" className="music-banner-img" />
        </picture>
        <h1 className="music-title">Aerobatik Uçuş</h1>
      </div>

      <div className="music-card">
        <picture>
          <source media="(max-width: 1024px)" srcSet={aerobatikUcusKartTablet} />
          <img src={aerobatikUcusKart} alt="" className="music-card-img" />
        </picture>

        <div className="music-card-content">
          <h2 className="music-card-title" style={{ maxWidth: '620px' }}>
            Dünyada ilk: Pilot hərəkətdə olan qatara enib yenidən qalxır
          </h2>
          <p className="music-card-text">
            İtaliyalı pilot Dario Costa, Türkiyədə hərəkətdə olan yük qatarına enib yenidən qalxaraq
            aviasiyada tarix yazdı. Saniyə-saniyə dəqiqlik tələb edən ekstremal bir hərəkət!
          </p>
          <div className="music-card-bottom">
            <button type="button" className="music-card-btn">Hekayəni Oxumaq</button>
            <span className="music-card-person">
              <img src={dario} alt="" />
              Dario Costa
            </span>
            <span className="music-card-meta">Aerobatik Uçuş · 5 Min</span>
          </div>
        </div>
      </div>

      <section className="music-more">
        <h2 className="music-more-title">Daha çox hekayə oxu</h2>

        <div className="music-slider">
          <div className="music-list" ref={listRef} onScroll={checkArrows}>
            <div className="music-story">
              <div className="music-story-img">
                <img src={ucus} alt="" />
              </div>
              <span className="music-story-tag">AEROBATİK UÇUŞ</span>
              <h3>The Red Bull Air Force-nin 5 ən mürəkkəb uçuşu</h3>
              <p>The Red Bull Air Force-nin planında iri layihələr var, lakin onlar haqqında...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={tunel} alt="" />
              </div>
              <span className="music-story-tag">AEROBATİK UÇUŞ</span>
              <h3>Təyyarədə tunelin içərisindən keçmək</h3>
              <p>Dario Kosta adlı təyyarə sürücüsü Türkiyədə şənbə günü səhər saatlarında öz təyyarəsi...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={bulls} alt="" />
              </div>
              <span className="music-story-tag">AEROBATİK UÇUŞ</span>
              <h3>Flying Bulls ilə tanış ol</h3>
              <p>Bu, Douglas DC-6B, Şimali Amerikalı B-25 J Mitchell, Lockheed- p-38 Lightning və...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={dron} alt="" />
              </div>
              <span className="music-story-tag">AEROBATİK UÇUŞ</span>
              <h3>DRONE RACING LEAGUE 2018-in pilotu sən ol!</h3>
              <p>Dron-reysinq çempionatında iştirak etmək üçün fürsəti əldən vermə, seçimlərə qatıl ...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={atlanma} alt="" />
              </div>
              <span className="music-story-tag">SKAYDAYVİNQ</span>
              <h3>Red Bull Air Force təyyarəsindən atlanma</h3>
              <p>Red Bull Air Force təyyarəsindən atlanma</p>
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
          <img src={aerobatikUcusNext} alt="" />
        </div>

        <div className="music-next-content">
          <span className="music-next-label">NÖVBƏTİ HEKAYƏNİ OXU</span>
          <div>
            <h2>Dünyada ilk: Pilot hərəkətdə olan qatara enib yenidən qalxır</h2>
            <p>
              İtaliyalı pilot Dario Costa, Türkiyədə hərəkətdə olan yük qatarına enib yenidən
              qalxaraq aviasiyada tarix yazdı. Saniyə-saniyə dəqiqlik tələb edən ekstremal bir
              hərəkət!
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

export default AerobatikUcus;
