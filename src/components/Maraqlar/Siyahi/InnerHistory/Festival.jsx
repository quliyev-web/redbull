import React, { useEffect, useRef, useState } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import '../../Music/Music.css';
import festivalBanner from '../../../Images/festival-banner.jpg';
import festivalBannerTablet from '../../../Images/festival-banner-tablet.jpg';
import festivalBannerMobil from '../../../Images/festival-banner-mobil.jpg';
import festivalKart from '../../../Images/festival-kart.jpg';
import festivalKartTablet from '../../../Images/festival-kart-tablet.jpg';
import festivalNext from '../../../Images/festival-novbeti.jpg';
import heyat from '../../../Images/festival-heyat.jpg';
import baris from '../../../Images/festival-baris.jpg';
import atribut from '../../../Images/festival-atribut.jpg';
import dunya from '../../../Images/festival-dunya.jpg';
import adet from '../../../Images/festival-adet.jpg';

function Festival() {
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
    document.title = 'Tədbir və Festival | Red Bull';
    return () => {
      document.title = 'Red Bull Energy Drink – Qanadlandırııır';
    };
  }, []);

  return (
    <div className="music">
      <div className="music-banner">
        <picture>
          <source media="(max-width: 480px)" srcSet={festivalBannerMobil} />
          <source media="(max-width: 1024px)" srcSet={festivalBannerTablet} />
          <img src={festivalBanner} alt="" className="music-banner-img" />
        </picture>
        <h1 className="music-title">Tədbir və Festival</h1>
      </div>

      <div className="music-card">
        <picture>
          <source media="(max-width: 1024px)" srcSet={festivalKartTablet} />
          <img src={festivalKart} alt="" className="music-card-img" />
        </picture>

        <div className="music-card-content">
          <h2 className="music-card-title">Elektron musiqidə fərq&nbsp;yaradan 6&nbsp;sənətçi</h2>
          <p className="music-card-text">
            Sərt tekno, afro haus və drift fonkdan tutmuş – bu 6 sənətçi elektron musiqiyə yeni nəfəs
            gətirir.
          </p>
          <div className="music-card-bottom">
            <button type="button" className="music-card-btn">Hekayəni Oxumaq</button>
            <span className="music-card-meta">Musiqi · 4 Min</span>
          </div>
        </div>
      </div>

      <section className="music-more">
        <h2 className="music-more-title">Daha çox hekayə oxu</h2>

        <div className="music-slider">
          <div className="music-list" ref={listRef} onScroll={checkArrows}>
            <div className="music-story">
              <div className="music-story-img">
                <img src={heyat} alt="" />
              </div>
              <span className="music-story-tag">TƏDBİR VƏ FESTİVAL</span>
              <h3>Həyatına ölkəmizdə keçirilən festivallarla daha da rəng qat!</h3>
              <p>Dostlarım və ailəmlə birlikdə vaxt keçirmək üçün maraqlı festivallar axtarıram...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={baris} alt="" />
              </div>
              <span className="music-story-tag">TƏDBİR VƏ FESTİVAL</span>
              <h3>Dalaşma, barış! Novruz bayramının ən dəyərli adəti</h3>
              <p>Özünəməxsus ənənələri ilə seçilən Novruz, həm də küsülülərin barışdığı, əlaqələrin...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={atribut} alt="" />
              </div>
              <span className="music-story-tag">TƏDBİR VƏ FESTİVAL</span>
              <h3>Qədim Novruz atributlarının mənası və tarixi</h3>
              <p>Gəlin süfrələrimizdə və şənliklərimizdə yer ayırdığımız maraqlı Novruz atributları ilə...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={dunya} alt="" />
              </div>
              <span className="music-story-tag">TƏDBİR VƏ FESTİVAL</span>
              <h3>Novruz bayramını qeyd edən dünya ölkələri</h3>
              <p>Ən uzun tarixə sahib bayramlardan biri olan Novruzu bizimlə birlikdə qeyd edən digər...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={adet} alt="" />
              </div>
              <span className="music-story-tag">TƏDBİR VƏ FESTİVAL</span>
              <h3>Novruz adətləri- Kəndirbazlıq, qulaq falı, papaqatma...</h3>
              <p>Bayrama günlər qalmışkən, Novruzun həyəcanlı və az bilinən adətlərini birlikdə...</p>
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
          <img src={festivalNext} alt="" />
        </div>

        <div className="music-next-content">
          <span className="music-next-label">NÖVBƏTİ HEKAYƏNİ OXU</span>
          <div>
            <h2>Elektron musiqidə fərq yaradan 6 sənətçi</h2>
            <p>
              Sərt tekno, afro haus və drift fonkdan tutmuş – bu 6 sənətçi elektron musiqiyə yeni
              nəfəs gətirir.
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

export default Festival;
