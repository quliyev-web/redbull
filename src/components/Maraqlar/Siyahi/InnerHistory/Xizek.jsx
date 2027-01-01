import React, { useEffect, useRef, useState } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import '../../Music/Music.css';
import xizekBanner from '../../../Images/xizek-banner.jpg';
import xizekBannerTablet from '../../../Images/xizek-banner-tablet.jpg';
import xizekBannerMobil from '../../../Images/xizek-banner-mobil.jpg';
import xizekKart from '../../../Images/xizek-kart.jpg';
import xizekKartTablet from '../../../Images/xizek-kart-tablet.jpg';
import xizekNext from '../../../Images/xizek-novbeti.jpg';
import beledci from '../../../Images/xizek-beledci.jpg';
import adrenalin from '../../../Images/xizek-adrenalin.jpg';
import mesq from '../../../Images/xizek-mesq.jpg';
import zirve from '../../../Images/xizek-zirve.jpg';
import geyim from '../../../Images/snoubord-geyim.jpg';

function Xizek() {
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
    document.title = 'Xizək | Red Bull';
    return () => {
      document.title = 'Red Bull Energy Drink – Qanadlandırııır';
    };
  }, []);

  return (
    <div className="music">
      <div className="music-banner">
        <picture>
          <source media="(max-width: 480px)" srcSet={xizekBannerMobil} />
          <source media="(max-width: 1024px)" srcSet={xizekBannerTablet} />
          <img src={xizekBanner} alt="" className="music-banner-img" />
        </picture>
        <h1 className="music-title">Xizək</h1>
      </div>

      <div className="music-card">
        <picture>
          <source media="(max-width: 1024px)" srcSet={xizekKartTablet} />
          <img src={xizekKart} alt="" className="music-card-img" />
        </picture>

        <div className="music-card-content">
          <h2 className="music-card-title">
            Xizək və snoubord: hansı&nbsp;daha&nbsp;asandır?
          </h2>
          <p className="music-card-text">
            Hər qış eyni sual yaranır: xizək, yoxsa snoubord? Hər ikisinin asan və çətin tərəflərini
            bir yerə topladıq ki, seçim etmək rahat olsun.
          </p>
          <div className="music-card-bottom">
            <button type="button" className="music-card-btn">Hekayəni Oxumaq</button>
            <span className="music-card-meta">Xizək · 3 Min</span>
          </div>
        </div>
      </div>

      <section className="music-more">
        <h2 className="music-more-title">Daha çox hekayə oxu</h2>

        <div className="music-slider">
          <div className="music-list" ref={listRef} onScroll={checkArrows}>
            <div className="music-story">
              <div className="music-story-img">
                <img src={beledci} alt="" />
              </div>
              <span className="music-story-tag">XİZƏK</span>
              <h3>Snoubord və xizək seçimi üzrə bələdçi</h3>
              <p>Qış idman növləri təkcə fiziki aktivlik deyil – sürət və azadlıq hissinin qarla və dağlarla...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={adrenalin} alt="" />
              </div>
              <span className="music-story-tag">XİZƏK</span>
              <h3>Qar, sürət və adrenalin: xizək mövsümünə indidən hazırlaşaq!</h3>
              <p>Qış fəsli qapını döyür və özü ilə yeni əyləncələr gətirir. Red Bull-un tövsiyələri il...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={mesq} alt="" />
              </div>
              <span className="music-story-tag">XİZƏK</span>
              <h3>Xizək Mövsümünə Hazırlıq Üçün TOP 5 Məşq Hərəkəti</h3>
              <p>Xizək mövsümünə hazırlıq düzgün fiziki isinmələr və özümüzü uğura sazlamaqdan...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={zirve} alt="" />
              </div>
              <span className="music-story-tag">XİZƏK</span>
              <h3>Dağların zirvəsində xizək sürmək həzzinə hazırsan?</h3>
              <p>Enişin həyəcanından əlavə, xizək sürmək təbiətin nəfəs kəsən gözəlliyini seyr etmək...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={geyim} alt="" />
              </div>
              <span className="music-story-tag">SNOUBORDİNQ</span>
              <h3>Qış idmanında düzgün geyimin seçilməsi</h3>
              <p>Bu yazıda peşəkar snoubordçu və xizəkçilər keyfiyyətli və düzgün sürüş üçün...</p>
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
          <img src={xizekNext} alt="" />
        </div>

        <div className="music-next-content">
          <span className="music-next-label">NÖVBƏTİ HEKAYƏNİ OXU</span>
          <div>
            <h2>Xizək və snoubord: hansı daha asandır?</h2>
            <p>
              Hər qış eyni sual yaranır: xizək, yoxsa snoubord? Hər ikisinin asan və çətin
              tərəflərini bir yerə topladıq ki, seçim etmək rahat olsun.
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

export default Xizek;
