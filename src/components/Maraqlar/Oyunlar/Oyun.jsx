import React, { useEffect, useRef, useState } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import '../Music/Music.css';
import oyunBanner from '../../Images/oyun-banner.jpg';
import oyunBannerMobil from '../../Images/oyun-banner-mobil.jpg';
import oyunKart from '../../Images/oyun-kart.jpg';
import oyunKartTablet from '../../Images/oyun-kart-tablet.jpg';
import oyunNext from '../../Images/oyun-novbeti.jpg';
import qaraj from '../../Images/oyun-qaraj.jpg';
import baliq from '../../Images/oyun-baliq.jpg';
import detal from '../../Images/oyun-detal.jpg';
import kod from '../../Images/oyun-kod.jpg';
import vice from '../../Images/oyun-vice.jpg';

function Oyun() {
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
          document.title = "Oyunlar | Red Bull";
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
          <source media="(max-width: 1024px)" srcSet={oyunBannerMobil} />
          <img src={oyunBanner} alt="" className="music-banner-img" />
        </picture>
        <h1 className="music-title">Oyunlar</h1>
      </div>

      {/* bannerin üstünə çıxan böyük kart */}
      <a href="https://www.redbull.com/az-az/gta-6-gizli-missiyalar" className="music-card">
        <picture>
          {/* laptop, planşet və telefonda şəkil bütöv görünür */}
          <source media="(max-width: 1024px)" srcSet={oyunKartTablet} />
          <img src={oyunKart} alt="" className="music-card-img" />
        </picture>

        <div className="music-card-content">
          <h2 className="music-card-title">
            GTA 6: 5 gizli missiya və onları tapmağın yolları
          </h2>
          <p className="music-card-text">
            Bigfoot, qəribə çiyələk fermaları və kriptovalyuta şouları. GTA 6-nın ən qəribə yan
            missiyaları həm də ən əyləncəli olanlardır. Onlardan beşini harada tapa biləcəyini
            öyrən.
          </p>
          <div className="music-card-bottom">
            <span className="music-card-btn">Hekayəni Oxumaq</span>
            <span className="music-card-meta">Oyunlar · 4 Min</span>
          </div>
        </div>
      </a>

      {/* "Daha çox hekayə oxu" karuseli */}
      <section className="music-more">
        <h2 className="music-more-title">Daha çox hekayə oxu</h2>

        <div className="music-slider">
          <div className="music-list" ref={listRef} onScroll={checkArrows}>
            <a href="https://www.redbull.com/az-az/tags/red-bull-games" className="music-story">
              <div className="music-story-img">
                <img src={qaraj} alt="" />
              </div>
              <span className="music-story-tag">OYUNLAR</span>
              <h3>GTA 6: Qarajlar, sığınacaqlar və əmlak alışı haqqında bilməli olduqların</h3>
              <p>GTA 6-da qarajlar və sığınacaqlar haradadır, qiymətləri nə qədərdir və neçə maşın...</p>
              <span className="music-story-time">dəq. oxu</span>
            </a>

            <a href="https://www.redbull.com/az-az/gta-6-baliq-tutmaq" className="music-story">
              <div className="music-story-img">
                <img src={baliq} alt="" />
              </div>
              <span className="music-story-tag">OYUNLAR</span>
              <h3>GTA 6-da balıq tutmağa nə vaxt başlamaq olar?</h3>
              <p>GTA 6-da balıq tutmaq, yem seçimi və ən yaxşı balıq ovu məkanları haqqında bütün...</p>
              <span className="music-story-time">dəq. oxu</span>
            </a>

            <a href="https://www.redbull.com/az-az/gta-6-oyununu-daha-real-gosteren-9-ince-detal" className="music-story">
              <div className="music-story-img">
                <img src={detal} alt="" />
              </div>
              <span className="music-story-tag">OYUNLAR</span>
              <h3>GTA 6 oyununu daha real göstərən 9 incə detal</h3>
              <p>Rockstar-ın GTA 6-nın yaradılmasına göstərdiyi diqqət oyunun hər detalında hi...</p>
              <span className="music-story-time">dəq. oxu</span>
            </a>

            <a href="https://www.redbull.com/az-az/gta-6-kodlar" className="music-story">
              <div className="music-story-img">
                <img src={kod} alt="" />
              </div>
              <span className="music-story-tag">OYUNLAR</span>
              <h3>GTA 6-da hiylə kodları</h3>
              <p>GTA 6-da 61 hile kodu var: pul, tanklar və partlayan futbol topları! Amma bu dəfə...</p>
              <span className="music-story-time">dəq. oxu</span>
            </a>

            <a href="https://www.redbull.com/az-az/gta-6-ya-hazirliq" className="music-story">
              <div className="music-story-img">
                <img src={vice} alt="" />
              </div>
              <span className="music-story-tag">OYUNLAR</span>
              <h3>Vice City səni gözləyir: GTA 6-ya hazırsan?</h3>
              <p>Vice City səni çağırır, bəs sən hazırsan? Yarımçıq qalan oyunları bitirməkdən tutm...</p>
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
        <a href="https://www.redbull.com/az-az/gta-6-gizli-missiyalar" className="music-next-img">
          <img src={oyunNext} alt="" />
        </a>

        <div className="music-next-content">
          <span className="music-next-label">NÖVBƏTİ HEKAYƏNİ OXU</span>
          <div>
            <h2>GTA 6: 5 gizli missiya və onları tapmağın yolları</h2>
            <p>
              Bigfoot, qəribə çiyələk fermaları və kriptovalyuta şouları. GTA 6-nın ən qəribə yan
              missiyaları həm də ən əyləncəli olanlardır. Onlardan beşini harada tapa biləcəyini
              öyrən.
            </p>
          </div>
          <div className="music-card-bottom">
            <a href="https://www.redbull.com/az-az/gta-6-gizli-missiyalar" className="music-card-btn">Hekayəni Oxumaq</a>
            <span className="music-story-time">dəq. oxu</span>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Oyun;
