import React, { useEffect, useRef, useState } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import '../../Music/Music.css';
import snoubordBanner from '../../../Images/snoubord-banner.jpg';
import snoubordBannerTablet from '../../../Images/snoubord-banner-tablet.jpg';
import snoubordBannerMobil from '../../../Images/snoubord-banner-mobil.jpg';
import snoubordKart from '../../../Images/xizek-kart.jpg';
import snoubordKartTablet from '../../../Images/xizek-kart-tablet.jpg';
import snoubordNext from '../../../Images/xizek-novbeti.jpg';
import tovsiye from '../../../Images/snoubord-tovsiye.jpg';
import geyim from '../../../Images/snoubord-geyim.jpg';
import terz from '../../../Images/snoubord-terz.jpg';
import qacaqac from '../../../Images/snoubord-qacaqac.jpg';
import heyvan from '../../../Images/snoubord-heyvan.jpg';

function Snoubord() {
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
    document.title = 'Snowboarding | Red Bull';
    return () => {
      document.title = 'Red Bull Energy Drink – Qanadlandırııır';
    };
  }, []);

  return (
    <div className="music">
      <div className="music-banner">
        <picture>
          <source media="(max-width: 480px)" srcSet={snoubordBannerMobil} />
          <source media="(max-width: 1024px)" srcSet={snoubordBannerTablet} />
          <img src={snoubordBanner} alt="" className="music-banner-img" />
        </picture>
        <h1 className="music-title">Snoubordinq</h1>
      </div>

      <div className="music-card">
        <picture>
          <source media="(max-width: 1024px)" srcSet={snoubordKartTablet} />
          <img src={snoubordKart} alt="" className="music-card-img" />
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
                <img src={tovsiye} alt="" />
              </div>
              <span className="music-story-tag">SNOUBORDİNQ</span>
              <h3>Snoubord sürənlərə 5 tövsiyə: Cəbi Ağayevdən</h3>
              <p>Snoubord sürməyə qərar vermisənsə o zaman bu yazımız elə sənlikdir. Peşəkar...</p>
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

            <div className="music-story">
              <div className="music-story-img">
                <img src={terz} alt="" />
              </div>
              <span className="music-story-tag">XİZƏK</span>
              <h3>Öz tərzinlə Red Bull Qaçaqaç yarışında qalib gəl</h3>
              <p>Red Bull Qaçaqaç yarışının iştirakçıları arasında həm də öz geyim tərzi və ya...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={qacaqac} alt="" />
              </div>
              <span className="music-story-tag">SNOUBORDİNQ</span>
              <h3>Red Bull Qaçaqaç: Hazırlaşmaq vaxtıdır!</h3>
              <p>Bu məqalədə sən məşhur İsveç xizəkçisi Hans Olsson-dan kütləvi idman tədbirində...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={heyvan} alt="" />
              </div>
              <span className="music-story-tag">XİZƏK</span>
              <h3>"Müxtəlif heyvan libası ilə artıq heç kəsi təccübləndirmək olmaz"</h3>
              <p>Hər kəsi heyran edəcək bir geyimi necə yaratmaq olar? Red Bull Jump&amp;Freeze...</p>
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
          <img src={snoubordNext} alt="" />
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

export default Snoubord;
