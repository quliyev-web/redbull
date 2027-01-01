import React, { useEffect, useRef, useState } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import '../../Music/Music.css';
import qarArabasiBanner from '../../../Images/qar-banner.jpg';
import qarArabasiBannerTablet from '../../../Images/qar-banner-tablet.jpg';
import qarArabasiBannerMobil from '../../../Images/qar-banner-mobil.jpg';
import qarArabasiKart from '../../../Images/qar-kart.jpg';
import qarArabasiKartTablet from '../../../Images/qar-kart-tablet.jpg';
import qarArabasiNext from '../../../Images/qar-novbeti.jpg';
import fealiyyet from '../../../Images/qar-fealiyyet.jpg';
import qalib from '../../../Images/qar-qalib.jpg';
import carpet from '../../../Images/qar-carpet.jpg';
import rekord from '../../../Images/qar-rekord.jpg';
import levi from '../../../Images/qar-levi.jpg';

function QarArabasi() {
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
    document.title = 'Qar Arabası | Red Bull';
    return () => {
      document.title = 'Red Bull Energy Drink – Qanadlandırııır';
    };
  }, []);

  return (
    <div className="music">
      <div className="music-banner">
        <picture>
          <source media="(max-width: 480px)" srcSet={qarArabasiBannerMobil} />
          <source media="(max-width: 1024px)" srcSet={qarArabasiBannerTablet} />
          <img src={qarArabasiBanner} alt="" className="music-banner-img" />
        </picture>
        <h1 className="music-title">Qar Arabası</h1>
      </div>

      <div className="music-card">
        <picture>
          <source media="(max-width: 1024px)" srcSet={qarArabasiKartTablet} />
          <img src={qarArabasiKart} alt="" className="music-card-img" />
        </picture>

        <div className="music-card-content">
          <h2 className="music-card-title">
            Snoumobillə ardıcıl yeddi salto: Andreas Bergmarkdan yeni dünya rekordu
          </h2>
          <p className="music-card-text">
            Snoumobillə ardı-arası kəsilmədən yeddi dəfə arxaya salto vurmaq olarmı? İsveçli rayder
            Andreas Bergmark bunu sınamaq qərarına gəldi. Amma dağların dəyişkən havası az qala
            bütün planları pozacaqdı.
          </p>
          <div className="music-card-bottom">
            <button type="button" className="music-card-btn">Hekayəni Oxumaq</button>
            <span className="music-card-meta">Qar Arabası · 5 Min</span>
          </div>
        </div>
      </div>

      <section className="music-more">
        <h2 className="music-more-title">Daha çox hekayə oxu</h2>

        <div className="music-slider">
          <div className="music-list" ref={listRef} onScroll={checkArrows}>
            <div className="music-story">
              <div className="music-story-img">
                <img src={fealiyyet} alt="" />
              </div>
              <span className="music-story-tag">QAR ARABASI</span>
              <h3>Qış aylarında ediləcək maraqlı fəaliyyətlər</h3>
              <p>İstər sakitləşdirici, istərsə də həyəcanlandıran sərgüzəştlər axtarırsansa,...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={qalib} alt="" />
              </div>
              <span className="music-story-tag">QAR ARABASI</span>
              <h3>Red Bull Shakh Carpet yarışmasının qalibləri müəyyən edildi!</h3>
              <p>18 fevral “Şahdağ” Turizm Mərkəzində artıq üçüncü dəfə Red Bull Shakh Carpet...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={carpet} alt="" />
              </div>
              <span className="music-story-tag">QAR ARABASI</span>
              <h3>Red Bull Shakh Carpet qayıdır!</h3>
              <p>Bəli, o qayıdır!</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={rekord} alt="" />
              </div>
              <span className="music-story-tag">QAR ARABASI</span>
              <h3>Özünü dünya rekordunu qıran qar maşınında hiss et</h3>
              <p>Daniel Bodin qar maşını ilə geri iki dəfə çevirmə fəndi ilə dünya rekordunu qırdı.</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={levi} alt="" />
              </div>
              <span className="music-story-tag">QAR ARABASI</span>
              <h3>Aeroxizək yarışçı – Levi LaValli Saint Paulda</h3>
              <p>Levi Lavallinin öz məmləkətini aeroxizək oyun meydanına çevirməsini izlə</p>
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
          <img src={qarArabasiNext} alt="" />
        </div>

        <div className="music-next-content">
          <span className="music-next-label">NÖVBƏTİ HEKAYƏNİ OXU</span>
          <div>
            <h2>Snoumobillə ardıcıl yeddi salto: Andreas Bergmarkdan yeni dünya rekordu</h2>
            <p>
              Snoumobillə ardı-arası kəsilmədən yeddi dəfə arxaya salto vurmaq olarmı? İsveçli
              rayder Andreas Bergmark bunu sınamaq qərarına gəldi. Amma dağların dəyişkən havası az
              qala bütün planları pozacaqdı.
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

export default QarArabasi;
