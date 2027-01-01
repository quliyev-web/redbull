import React, { useEffect, useRef, useState } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { FaPlay } from 'react-icons/fa';
import '../../Music/Music.css';
import dagVelosipedleriBanner from '../../../Images/velo-banner.jpg';
import dagVelosipedleriBannerTablet from '../../../Images/velo-banner-tablet.jpg';
import dagVelosipedleriBannerMobil from '../../../Images/velo-banner-mobil.jpg';
import dagVelosipedleriKart from '../../../Images/velo-kart.jpg';
import dagVelosipedleriKartTablet from '../../../Images/velo-kart-tablet.jpg';
import dagVelosipedleriNext from '../../../Images/travel-novbeti.jpg';
import tomas from '../../../Images/velo-1.jpg';
import yollar from '../../../Images/velo-2.jpg';
import tovsiye from '../../../Images/velo-3.jpg';
import brandon from '../../../Images/velo-4.jpg';
import innsbruck from '../../../Images/velo-5.jpg';
import veloVideo from '../../../Videos/velo.mp4';
import redbullTv from '../../../Images/redbull-tv.png';

function DagVelosipedleri() {
  const listRef = useRef(null);
  const videoRef = useRef(null);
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

  const playVideo = () => {
    const video = videoRef.current;
    video.currentTime = 0;
    video.classList.add('playing');
    video.play().catch(() => {});
  };

  const stopVideo = () => {
    const video = videoRef.current;
    video.pause();
    video.classList.remove('playing');
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'MTB | Red Bull';
    return () => {
      document.title = 'Red Bull Energy Drink – Qanadlandırııır';
    };
  }, []);

  return (
    <div className="music">
      <div className="music-banner">
        <picture>
          <source media="(max-width: 480px)" srcSet={dagVelosipedleriBannerMobil} />
          <source media="(max-width: 1024px)" srcSet={dagVelosipedleriBannerTablet} />
          <img src={dagVelosipedleriBanner} alt="" className="music-banner-img" />
        </picture>
        <h1 className="music-title">Dağ velosipedləri</h1>
      </div>

      <div className="music-card" onMouseEnter={playVideo} onMouseLeave={stopVideo}>
        <picture>
          <source media="(max-width: 1024px)" srcSet={dagVelosipedleriKartTablet} />
          <img src={dagVelosipedleriKart} alt="" className="music-card-img" />
        </picture>
        <video
          ref={videoRef}
          src={veloVideo}
          className="music-card-video"
          muted
          playsInline
          preload="auto"
          onEnded={stopVideo}
        />

        <div className="music-card-content">
          <h2 className="music-card-title solo" style={{ maxWidth: '545px' }}>
            Red Bull Cerro Abajo 2025-də titul uğrunda mübarizə
          </h2>
          <div className="music-card-bottom">
            <button type="button" className="music-card-btn play">
              <FaPlay size={12} />
              Videoya Baxmaq
            </button>
            <img src={redbullTv} alt="Red Bull TV" className="music-card-tv" />
            <span className="music-card-meta">Dağ velosipedləri · 32 dəq.</span>
          </div>
        </div>
      </div>

      <section className="music-more">
        <h2 className="music-more-title">Daha çox hekayə oxu</h2>

        <div className="music-slider">
          <div className="music-list" ref={listRef} onScroll={checkArrows}>
            <div className="music-story">
              <div className="music-story-img">
                <img src={tomas} alt="" />
              </div>
              <span className="music-story-tag">DAĞ VELOSİPEDLƏRİ</span>
              <h3>Tarix və sürətin kəsişməsi: Tomas Öhler Əlincə qalasını fəth edir</h3>
              <p>Tomas Öhler sıldırım qayaları və 1500 pilləni aşaraq əfsanəvi Əlincə qalasını velosipedl...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={yollar} alt="" />
              </div>
              <span className="music-story-tag">DAĞ VELOSİPEDLƏRİ</span>
              <h3>Ən uzun velosiped yollarını birlikdə tanıyaq!</h3>
              <p>Pedalları çevirməyə və ən uzun velosiped yollarını kəşf etməyə hazırsan? Gəl dünyan...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={tovsiye} alt="" />
              </div>
              <span className="music-story-tag">DAĞ VELOSİPEDLƏRİ</span>
              <h3>Hər bir dağ velosipedçisi üçün 8 Yeni İl tövsiyəsi</h3>
              <p>Bəli, onların hamısı dağ velosipedinin sürülməsi ilə bağlıdır.</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={brandon} alt="" />
              </div>
              <span className="music-story-tag">DAĞ VELOSİPEDLƏRİ</span>
              <h3>Brandon Semenukun sloupstayl ilə məşğul olduğu velosipedlə tanış ol</h3>
              <p>UnReal, Raw100 və hazırki Realm video çarxlarının qəhrəmanı özünün uzun...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={innsbruck} alt="" />
              </div>
              <span className="music-story-tag">DAĞ VELOSİPEDLƏRİ</span>
              <h3>Crankworx Innsbruck 2021 haqqında bilməli olduğun hər məqam</h3>
              <p>Bu il Avstriyanın İnnsbruk şəhərində Crankworx tədbiri haqqında bütün...</p>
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
          <img src={dagVelosipedleriNext} alt="" />
        </div>

        <div className="music-next-content">
          <span className="music-next-label">NÖVBƏTİ HEKAYƏNİ OXU</span>
          <div>
            <h2>2026-cı ildə gedə biləcəyin Red Bull tədbirləri</h2>
            <p>
              İstər dünya səviyyəli idmançıları canlı izləmək, istərsə də atmosferi yerində yaşamaq
              üçün, 2026-cı ildə qaçırmaq istəməyəcəyin Red Bull tədbirləri bunlardır.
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

export default DagVelosipedleri;
