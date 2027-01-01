import React, { useEffect, useRef, useState } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import '../../Music/Music.css';
import dalisBanner from '../../../Images/dalis-banner.jpg';
import dalisBannerTablet from '../../../Images/dalis-banner-tablet.jpg';
import dalisBannerMobil from '../../../Images/dalis-banner-mobil.jpg';
import dalisKart from '../../../Images/dalis-kart.jpg';
import dalisKartTablet from '../../../Images/dalis-kart-tablet.jpg';
import dalisNext from '../../../Images/dalis-novbeti.jpg';
import macera from '../../../Images/dalis-macera.jpg';
import sualti from '../../../Images/dalis-sualti.jpg';
import final from '../../../Images/dalis-final.jpg';
import yer from '../../../Images/dalis-yer.jpg';
import ibiza from '../../../Images/dalis-ibiza.jpg';
import molly from '../../../Images/dalis-molly.jpg';

function Dalis() {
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
    document.title = 'Dalış | Red Bull';
    return () => {
      document.title = 'Red Bull Energy Drink – Qanadlandırııır';
    };
  }, []);

  return (
    <div className="music">
      <div className="music-banner">
        <picture>
          <source media="(max-width: 480px)" srcSet={dalisBannerMobil} />
          <source media="(max-width: 1024px)" srcSet={dalisBannerTablet} />
          <img src={dalisBanner} alt="" className="music-banner-img" />
        </picture>
        <h1 className="music-title">Dalış</h1>
      </div>

      <div className="music-card">
        <picture>
          <source media="(max-width: 1024px)" srcSet={dalisKartTablet} />
          <img src={dalisKart} alt="" className="music-card-img" />
        </picture>

        <div className="music-card-content">
          <h2 className="music-card-title">
            Cəsarətin sərhədlərini aşan Molli Carlson 15 metrlik aysberqdən dalış etdi
          </h2>
          <p className="music-card-text">
            "Bu, indiyə qədər etdiyim ən qorxulu təcrübədir.": Peşəkar cliff diver Molly Carlson
            yüksək yerlərdən tullanmağa öyrəşib – amma bu çağırış həqiqətən buz kimi soyuq idi.
          </p>
          <div className="music-card-bottom">
            <button type="button" className="music-card-btn">Hekayəni Oxumaq</button>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '3px 12px 3px 4px',
                borderRadius: '16px',
                background: 'rgba(0, 13, 28, 0.6)',
                fontSize: '14px',
                fontWeight: 600,
              }}
            >
              <img src={molly} alt="" style={{ width: '22px', borderRadius: '50%' }} />
              Molly Carlson
            </span>
            <span className="music-card-meta">Dalış · 6 Min</span>
          </div>
        </div>
      </div>

      <section className="music-more">
        <h2 className="music-more-title">Daha çox hekayə oxu</h2>

        <div className="music-slider">
          <div className="music-list" ref={listRef} onScroll={checkArrows}>
            <div className="music-story">
              <div className="music-story-img">
                <img src={macera} alt="" />
              </div>
              <span className="music-story-tag">DALIŞ</span>
              <h3>Macəranın zirvəsində. 2024 Cliff Diving-ə sən də qatıl!</h3>
              <p>Qədim ənənənin adrenalinlə müasirləşdiyi bir idman növünü düşünə bilirsən?</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={sualti} alt="" />
              </div>
              <span className="music-story-tag">DALIŞ</span>
              <h3>Sualtı İdman Növləri ilə Suyun Dərinliklərinə Səyahət</h3>
              <p>Sualtı kəşfiyyata hazırsanmı? Gəl həyatın səthindən kənara çıxaq və sualtının sirlərin...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={final} alt="" />
              </div>
              <span className="music-story-tag">CLİFF DİVİNG</span>
              <h3>“Red Bull Cliff Diving” finalı İtaliyada keçiriləcək</h3>
              <p>“Red Bull Cliff Diving” yarışmasının sonuncu mərhələsi ləğv edildiyi üçün mövsümün...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={yer} alt="" />
              </div>
              <span className="music-story-tag">CLİFF DİVİNG</span>
              <h3>Klif Dayvinq həvəskarlarının tanımalı olduğu 5 yer</h3>
              <p>Cəsarətli klif dalğıclarının ən sevdiyi ünvanlardan beşi ilə sən də tanış ol.</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={ibiza} alt="" />
              </div>
              <span className="music-story-tag">CLİFF DİVİNG</span>
              <h3>“Zövq almaq vaxtıdır” – dayver-lər İbizanın İşıq Mağarasını fəth edir</h3>
              <p>"Red Bull Cliff Diving" Dünya Seriyası idmançıları İbizanın qərb sahilində olduqc...</p>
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
          <img src={dalisNext} alt="" />
        </div>

        <div className="music-next-content">
          <span className="music-next-label">NÖVBƏTİ HEKAYƏNİ OXU</span>
          <div>
            <h2>Cəsarətin sərhədlərini aşan Molli Carlson 15 metrlik aysberqdən dalış etdi</h2>
            <p>
              "Bu, indiyə qədər etdiyim ən qorxulu təcrübədir.": Peşəkar cliff diver Molly Carlson
              yüksək yerlərdən tullanmağa öyrəşib – amma bu çağırış həqiqətən buz kimi soyuq idi.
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

export default Dalis;
