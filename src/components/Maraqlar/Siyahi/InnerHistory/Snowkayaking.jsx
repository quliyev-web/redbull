import React, { useEffect } from 'react';
import '../../Music/Music.css';
import snowkayakingBanner from '../../../Images/kayak-banner.jpg';
import snowkayakingBannerTablet from '../../../Images/kayak-banner-tablet.jpg';
import snowkayakingBannerMobil from '../../../Images/kayak-banner-mobil.jpg';
import snowkayakingKart from '../../../Images/kayak-kart.jpg';
import snowkayakingKartTablet from '../../../Images/kayak-kart-tablet.jpg';
import snowkayakingNext from '../../../Images/kayak-novbeti.jpg';

function Snowkayaking() {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Snowkayaking | Red Bull';
    return () => {
      document.title = 'Red Bull Energy Drink – Qanadlandırııır';
    };
  }, []);

  return (
    <div className="music">
      <div className="music-banner">
        <picture>
          <source media="(max-width: 480px)" srcSet={snowkayakingBannerMobil} />
          <source media="(max-width: 1024px)" srcSet={snowkayakingBannerTablet} />
          <img src={snowkayakingBanner} alt="" className="music-banner-img" />
        </picture>
        <h1 className="music-title">Snowkayaking</h1>
      </div>

      <div className="music-card">
        <picture>
          <source media="(max-width: 1024px)" srcSet={snowkayakingKartTablet} />
          <img src={snowkayakingKart} alt="" className="music-card-img" />
        </picture>

        <div className="music-card-content">
          <h2 className="music-card-title" style={{ maxWidth: '580px' }}>
            Soyuq havalarda sınamalı olduğun 10 çılğın idman növü
          </h2>
          <p className="music-card-text">
            Bu qış səni sakitləşdirmək üçün yox, içindəki adrenalini oyatmaq üçün gəlir. Soyuğa
            meydan oxu, sərhədlərini aş və həyatında yalnız bir dəfə yaşayacağın macəraya atıl —
            oyun indi başlayır.
          </p>
          <div className="music-card-bottom">
            <button type="button" className="music-card-btn">Hekayəni Oxumaq</button>
            <span className="music-card-meta">Snowkayaking · 5 Min</span>
          </div>
        </div>
      </div>

      <section className="music-next-story">
        <div className="music-next-img">
          <img src={snowkayakingNext} alt="" />
        </div>

        <div className="music-next-content">
          <span className="music-next-label">NÖVBƏTİ HEKAYƏNİ OXU</span>
          <div>
            <h2>Soyuq havalarda sınamalı olduğun 10 çılğın idman növü</h2>
            <p>
              Bu qış səni sakitləşdirmək üçün yox, içindəki adrenalini oyatmaq üçün gəlir. Soyuğa
              meydan oxu, sərhədlərini aş və həyatında yalnız bir dəfə yaşayacağın macəraya atıl —
              oyun indi başlayır.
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

export default Snowkayaking;
