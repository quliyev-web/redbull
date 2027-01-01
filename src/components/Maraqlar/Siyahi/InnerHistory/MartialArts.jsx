import React, { useEffect } from 'react';
import '../../Music/Music.css';
import martialArtsBanner from '../../../Images/martial-banner.jpg';
import martialArtsBannerTablet from '../../../Images/martial-banner-tablet.jpg';
import martialArtsBannerMobil from '../../../Images/martial-banner-mobil.jpg';
import martialArtsKart from '../../../Images/atletika-kart.jpg';
import martialArtsKartTablet from '../../../Images/atletika-kart-tablet.jpg';
import martialArtsNext from '../../../Images/atletika-novbeti.jpg';

function MartialArts() {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Martial Arts | Red Bull';
    return () => {
      document.title = 'Red Bull Energy Drink – Qanadlandırııır';
    };
  }, []);

  return (
    <div className="music">
      <div className="music-banner">
        <picture>
          <source media="(max-width: 480px)" srcSet={martialArtsBannerMobil} />
          <source media="(max-width: 1024px)" srcSet={martialArtsBannerTablet} />
          <img src={martialArtsBanner} alt="" className="music-banner-img" />
        </picture>
        <h1 className="music-title">Martial Arts</h1>
      </div>

      <div className="music-card">
        <picture>
          <source media="(max-width: 1024px)" srcSet={martialArtsKartTablet} />
          <img src={martialArtsKart} alt="" className="music-card-img" />
        </picture>

        <div className="music-card-content">
          <h2 className="music-card-title" style={{ maxWidth: '540px' }}>
            Hidayət Heydərov Red Bull tarixində yeni səhifə açır
          </h2>
          <p className="music-card-text">
            Olimpiya çempionu, dünya və dördqat Avropa çempionu Hidayət Heydərov Red Bull ailəsinə
            qoşulan ilk cüdoçu kimi brendin tarixinə düşür.
          </p>
          <div className="music-card-bottom">
            <button type="button" className="music-card-btn">Hekayəni Oxumaq</button>
            <span className="music-card-meta">Martial Arts · 4 Min</span>
          </div>
        </div>
      </div>

      <section className="music-next-story">
        <div className="music-next-img">
          <img src={martialArtsNext} alt="" />
        </div>

        <div className="music-next-content">
          <span className="music-next-label">NÖVBƏTİ HEKAYƏNİ OXU</span>
          <div>
            <h2>Hidayət Heydərov Red Bull tarixində yeni səhifə açır</h2>
            <p>
              Olimpiya çempionu, dünya və dördqat Avropa çempionu Hidayət Heydərov Red Bull ailəsinə
              qoşulan ilk cüdoçu kimi brendin tarixinə düşür.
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

export default MartialArts;
