import React, { useEffect, useRef, useState } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import '../Music/Music.css';
import futbolBanner from '../../Images/futbol-banner.jpg';
import futbolBannerMobil from '../../Images/futbol-banner-mobil.jpg';
import futbolKart from '../../Images/futbol-kart.jpg';
import futbolKartTablet from '../../Images/futbol-kart-tablet.jpg';
import futbolNext from '../../Images/futbol-novbeti.jpg';
import medeniyyet from '../../Images/futbol-medeniyyet.jpg';
import gunu from '../../Images/futbol-gunu.jpg';
import final from '../../Images/futbol-final.jpg';
import komanda from '../../Images/futbol-komanda.jpg';
import kuche from '../../Images/futbol-kuche.jpg';

function Soccer() {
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
          document.title = "Football | Red Bull";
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
          <source media="(max-width: 1024px)" srcSet={futbolBannerMobil} />
          <img src={futbolBanner} alt="" className="music-banner-img" />
        </picture>
        <h1 className="music-title">Futbol</h1>
      </div>

      {/* bannerin üstünə çıxan böyük kart */}
      <a href="https://www.redbull.com/az-az/her-yeni-futbol-azarkeshinin-bilmeli-oldugunu-qaydalar" className="music-card">
        <picture>
          {/* laptop, planşet və telefonda şəkil bütöv görünür */}
          <source media="(max-width: 1024px)" srcSet={futbolKartTablet} />
          <img src={futbolKart} alt="" className="music-card-img" />
        </picture>

        <div className="music-card-content">
          <h2 className="music-card-title">
            Hər Yeni Futbol Azarkeşinin Bilməli Olduğu Qaydalar
          </h2>
          <p className="music-card-text">
            Sürət, adrenalin və son saniyədə gələn qələbə – futbol sadəcə oyun deyil.
            "Ofsayd nədir?", "Hakim niyə oyunu saxladı?" kimi sualların cavabını və futbolun
            əsas qaydalarını birlikdə kəşf edək!
          </p>
          <div className="music-card-bottom">
            <span className="music-card-btn">Hekayəni Oxumaq</span>
            <span className="music-card-meta">Futbol · 3 Min</span>
          </div>
        </div>
      </a>

      {/* "Daha çox hekayə oxu" karuseli */}
      <section className="music-more">
        <h2 className="music-more-title">Daha çox hekayə oxu</h2>

        <div className="music-slider">
          <div className="music-list" ref={listRef} onScroll={checkArrows}>
            <a href="https://www.redbull.com/az-az/futbolun-ferqli-medeniyetlerini-kesh-et" className="music-story">
              <div className="music-story-img">
                <img src={medeniyyet} alt="" />
              </div>
              <span className="music-story-tag">FUTBOL</span>
              <h3>Futbolun Fərqli Mədəniyyətlərini Kəşf Et</h3>
              <p>Futbol hər yerdə eyni həyəcanı yaşadır, amma hər ölkə onu özünəməxsus şəkildə...</p>
              <span className="music-story-time">dəq. oxu</span>
            </a>

            <a href="https://www.redbull.com/az-az/tags/football" className="music-story">
              <div className="music-story-img">
                <img src={gunu} alt="" />
              </div>
              <span className="music-story-tag">FUTBOL</span>
              <h3>Red Bull Four 2 Score: Bakıda Ən Sürətli Futbol Günü</h3>
              <p>Avropa Oyunları Parkı sözün əsl mənasında futbol enerjisinin, küçə mədəniyyətinin və...</p>
              <span className="music-story-time">dəq. oxu</span>
            </a>

            <a href="https://www.redbull.com/az-az/tags/football" className="music-story">
              <div className="music-story-img">
                <img src={final} alt="" />
              </div>
              <span className="music-story-tag">AZAD ÜSLUBLU FUTBOL</span>
              <h3>Red Bull Four 2 Score Milli Finalına gəlməzdən əvvəl bilməli olduqların</h3>
              <p>9 may saat 15:00-da Avropa Oyunları Parkı Red Bull Four 2 Score Milli Finalına ev...</p>
              <span className="music-story-time">dəq. oxu</span>
            </a>

            <a href="https://www.redbull.com/az-az/red-bull-four-2-score-milli-finalchilar" className="music-story">
              <div className="music-story-img">
                <img src={komanda} alt="" />
              </div>
              <span className="music-story-tag">FUTBOL</span>
              <h3>Red Bull Four 2 Score: Milli Finala Yüksələn Komandalar Məlum Oldu</h3>
              <p>Bakı, Gəncə və Lənkəranda keçirilən seçmə mərhələlərindən sonra Red Bull Four 2...</p>
              <span className="music-story-time">dəq. oxu</span>
            </a>

            <a href="https://www.redbull.com/az-az/kuche-futbolu-niye-klassikden-daha-dinamik-olur" className="music-story">
              <div className="music-story-img">
                <img src={kuche} alt="" />
              </div>
              <span className="music-story-tag">FUTBOL</span>
              <h3>Küçə futbolu niyə klassikdən daha dinamik olur?</h3>
              <p>Küçə futbolunda qalib gəlmək təkcə sürət yox, tez düşünməkdir. Dar meydançada...</p>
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
        <a href="https://www.redbull.com/az-az/her-yeni-futbol-azarkeshinin-bilmeli-oldugunu-qaydalar" className="music-next-img">
          <img src={futbolNext} alt="" />
        </a>

        <div className="music-next-content">
          <span className="music-next-label">NÖVBƏTİ HEKAYƏNİ OXU</span>
          <div>
            <h2>Hər Yeni Futbol Azarkeşinin Bilməli Olduğu Qaydalar</h2>
            <p>
              Sürət, adrenalin və son saniyədə gələn qələbə – futbol sadəcə oyun deyil.
              "Ofsayd nədir?", "Hakim niyə oyunu saxladı?" kimi sualların cavabını və futbolun
              əsas qaydalarını birlikdə kəşf edək!
            </p>
          </div>
          <div className="music-card-bottom">
            <a href="https://www.redbull.com/az-az/her-yeni-futbol-azarkeshinin-bilmeli-oldugunu-qaydalar" className="music-card-btn">Hekayəni Oxumaq</a>
            <span className="music-story-time">dəq. oxu</span>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Soccer;
