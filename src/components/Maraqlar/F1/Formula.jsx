import React, { useEffect, useRef, useState } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import '../Music/Music.css';
import f1Banner from '../../Images/f1-banner.jpg';
import f1BannerMobil from '../../Images/f1-banner-mobil.jpg';
import f1Kart from '../../Images/f1-kart.jpg';
import f1KartTablet from '../../Images/f1-kart-tablet.jpg';
import f1Next from '../../Images/f1-novbeti.jpg';
import sinqapur from '../../Images/f1-sinqapur.jpg';
import baki from '../../Images/f1-baki.jpg';
import neticeler from '../../Images/f1-neticeler.jpg';
import kartinq from '../../Images/f1-kartinq.jpg';
import gelecek from '../../Images/f1-gelecek.jpg';

function Formula() {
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
          document.title = "F1 | Red Bull";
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
          <source media="(max-width: 1024px)" srcSet={f1BannerMobil} />
          <img src={f1Banner} alt="" className="music-banner-img" />
        </picture>
        <h1 className="music-title">F1</h1>
      </div>

      {/* bannerin üstünə çıxan böyük kart */}
      <a href="https://www.redbull.com/az-az/f1-sprint-heftesonlari-2027" className="music-card">
        <picture>
          {/* laptop, planşet və telefonda şəkil bütöv görünür */}
          <source media="(max-width: 1024px)" srcSet={f1KartTablet} />
          <img src={f1Kart} alt="" className="music-card-img" />
        </picture>

        <div className="music-card-content">
          <h2 className="music-card-title">
            2027-ci ildə F1 sprint həftəsonları haqqında bilməli olduğun hər şey
          </h2>
          <p className="music-card-text">
            F1 Sprint 2027-ci ildə geri qayıdır və bu dəfə daha çox həyəcan vəd edir! Sprint
            yarışı həftəsonunda səni nələrin gözlədiyini bu məqalədən öyrənə bilərsən.
          </p>
          <div className="music-card-bottom">
            <span className="music-card-btn">Hekayəni Oxumaq</span>
            <span className="music-card-meta">F1 · 6 Min</span>
          </div>
        </div>
      </a>

      {/* "Daha çox hekayə oxu" karuseli */}
      <section className="music-more">
        <h2 className="music-more-title">Daha çox hekayə oxu</h2>

        <div className="music-slider">
          <div className="music-list" ref={listRef} onScroll={checkArrows}>
            <a href="https://www.redbull.com/az-az/max-vertsappen-singapur-qelebesi" className="music-story">
              <div className="music-story-img">
                <img src={sinqapur} alt="" />
              </div>
              <span className="music-story-tag">F1</span>
              <h3>Sinqapur qələbəsi Max Verstappenin çempionluq şansları üçün nə vəd edir?</h3>
              <p>Oracle Red Bull Racing pilotu Malayziyadakı qələbəsinin ardınca Sinqapurda da iki dəf...</p>
              <span className="music-story-time">dəq. oxu</span>
            </a>

            <a href="https://www.redbull.com/az-az/azerbaycan-qran-prisinde-red-bull-racingden-ikiqat-podium" className="music-story">
              <div className="music-story-img">
                <img src={baki} alt="" />
              </div>
              <span className="music-story-tag">F1</span>
              <h3>Azərbaycan Qran Prisində Red Bull Racing-dən ikiqat podium</h3>
              <p>Azərbaycan Qran Prisi Oracle Red Bull Racing üçün həmişə xüsusi yarışlardan biri...</p>
              <span className="music-story-time">dəq. oxu</span>
            </a>

            <a href="https://www.redbull.com/az-az/max-vs-100-yekun-siralama" className="music-story">
              <div className="music-story-img">
                <img src={neticeler} alt="" />
              </div>
              <span className="music-story-tag">KARTİNQ</span>
              <h3>Max vs 100 nəticələri: Bütün sürücülərin yekun sıralaması</h3>
              <p>Maks Ferstappen Silverstounda keçirilən “Max vs 100” yarışında 101 kartinq sürücüs...</p>
              <span className="music-story-time">dəq. oxu</span>
            </a>

            <a href="https://www.redbull.com/az-az/tags/f1" className="music-story">
              <div className="music-story-img">
                <img src={kartinq} alt="" />
              </div>
              <span className="music-story-tag">F1</span>
              <h3>Maks Ferstappen kartinqdə 100 sürücüyə qarşı</h3>
              <p>Maks Ferstappen Silverstounda baş tutacaq "Max vs 100" dueli üçün yenidən kartinq...</p>
              <span className="music-story-time">dəq. oxu</span>
            </a>

            <a href="https://www.redbull.com/az-az/red-bull-racing-muqavilesi-2030-geder-uzadillib" className="music-story">
              <div className="music-story-img">
                <img src={gelecek} alt="" />
              </div>
              <span className="music-story-tag">F1</span>
              <h3>Maks Ferstappenin gələcəyi bəlli oldu</h3>
              <p>Maks Ferstappen və "Oracle Red Bull Racing" 2016-cı ildən bəri bir çox...</p>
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
        <a href="https://www.redbull.com/az-az/f1-sprint-heftesonlari-2027" className="music-next-img">
          <img src={f1Next} alt="" />
        </a>

        <div className="music-next-content">
          <span className="music-next-label">NÖVBƏTİ HEKAYƏNİ OXU</span>
          <div>
            <h2>2027-ci ildə F1 sprint həftəsonları haqqında bilməli olduğun hər şey</h2>
            <p>
              F1 Sprint 2027-ci ildə geri qayıdır və bu dəfə daha çox həyəcan vəd edir! Sprint
              yarışı həftəsonunda səni nələrin gözlədiyini bu məqalədən öyrənə bilərsən.
            </p>
          </div>
          <div className="music-card-bottom">
            <a href="https://www.redbull.com/az-az/f1-sprint-heftesonlari-2027" className="music-card-btn">Hekayəni Oxumaq</a>
            <span className="music-story-time">dəq. oxu</span>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Formula;
