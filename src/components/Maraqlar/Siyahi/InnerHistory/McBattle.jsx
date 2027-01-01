import React, { useEffect } from 'react';
import { PiCalendarStarBold } from 'react-icons/pi';
import '../../Music/Music.css';
import mcBattleBanner from '../../../Images/mc-banner.jpg';
import mcBattleBannerTablet from '../../../Images/mc-banner-tablet.jpg';
import mcBattleBannerMobil from '../../../Images/mc-banner-mobil.jpg';
import mcBattleKart from '../../../Images/mc-kart.jpg';
import mcBattleKartTablet from '../../../Images/mc-kart-tablet.jpg';
import turnItUp from '../../../Images/mc-logo.png';
import aze from '../../../Images/aze.svg';

function McBattle() {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'MC Battle | Red Bull';
    return () => {
      document.title = 'Red Bull Energy Drink – Qanadlandırııır';
    };
  }, []);

  return (
    <div className="music">
      <div className="music-banner">
        <picture>
          <source media="(max-width: 480px)" srcSet={mcBattleBannerMobil} />
          <source media="(max-width: 1024px)" srcSet={mcBattleBannerTablet} />
          <img src={mcBattleBanner} alt="" className="music-banner-img" />
        </picture>
        <h1 className="music-title">MC Battle</h1>
      </div>

      <div className="music-card">
        <picture>
          <source media="(max-width: 1024px)" srcSet={mcBattleKartTablet} />
          <img src={mcBattleKart} alt="" className="music-card-img" />
        </picture>

        <div className="music-card-content">
          <h2 className="music-card-title" style={{ maxWidth: '700px', marginBottom: '56px' }}>
            Red Bull Turn It Up – DJ&nbsp;Battle
          </h2>
          <div className="music-card-bottom">
            <button type="button" className="music-card-btn" style={{ gap: '8px' }}>
              <PiCalendarStarBold />
              Tədbir haqqında Məlumat
            </button>
            <img src={turnItUp} alt="Red Bull Turn It Up" style={{ width: '56px' }} />
            <span className="music-card-meta">
              <img src={aze} alt="" style={{ width: '18px', marginRight: '8px' }} />
              8 Fevral 2026 · Musiqi
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default McBattle;
