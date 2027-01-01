import React, { useEffect } from 'react';
import '../../Music/Music.css';
import skeytbordinqBanner from '../../../Images/skeyt-banner.jpg';
import skeytbordinqBannerTablet from '../../../Images/skeyt-banner-tablet.jpg';
import skeytbordinqBannerMobil from '../../../Images/skeyt-banner-mobil.jpg';
import skeytbordinqKart from '../../../Images/travel-kart.jpg';
import skeytbordinqKartTablet from '../../../Images/travel-kart-tablet.jpg';

function Skeytbordinq() {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Skateboarding | Red Bull';
    return () => {
      document.title = 'Red Bull Energy Drink – Qanadlandırııır';
    };
  }, []);

  return (
    <div className="music">
      <div className="music-banner">
        <picture>
          <source media="(max-width: 480px)" srcSet={skeytbordinqBannerMobil} />
          <source media="(max-width: 1024px)" srcSet={skeytbordinqBannerTablet} />
          <img src={skeytbordinqBanner} alt="" className="music-banner-img" />
        </picture>
        <h1 className="music-title">Skeytbordinq</h1>
      </div>

      <div className="music-card">
        <picture>
          <source media="(max-width: 1024px)" srcSet={skeytbordinqKartTablet} />
          <img src={skeytbordinqKart} alt="" className="music-card-img" />
        </picture>

        <div className="music-card-content">
          <h2 className="music-card-title" style={{ maxWidth: '560px' }}>
            2026-cı ildə gedə biləcəyin Red Bull tədbirləri
          </h2>
          <p className="music-card-text">
            İstər dünya səviyyəli idmançıları canlı izləmək, istərsə də atmosferi yerində yaşamaq
            üçün, 2026-cı ildə qaçırmaq istəməyəcəyin Red Bull tədbirləri bunlardır.
          </p>
          <div className="music-card-bottom">
            <button type="button" className="music-card-btn">Hekayəni Oxumaq</button>
            <span className="music-card-meta">Travel · 6 Min</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Skeytbordinq;
