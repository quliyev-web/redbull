import React, { useEffect, useRef, useState } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { FaPlay } from 'react-icons/fa';
import '../../Music/Music.css';
import serbestQacisBanner from '../../../Images/serbest-banner.jpg';
import serbestQacisBannerTablet from '../../../Images/serbest-banner-tablet.jpg';
import serbestQacisBannerMobil from '../../../Images/serbest-banner-mobil.jpg';
import serbestQacisKart from '../../../Images/drift-kart.jpg';
import serbestQacisKartTablet from '../../../Images/drift-kart-tablet.jpg';
import serbestQacisNext from '../../../Images/serbest-novbeti.jpg';
import didi from '../../../Images/serbest-1.jpg';
import movement from '../../../Images/serbest-2.jpg';
import imtahan from '../../../Images/serbest-3.jpg';
import olson from '../../../Images/serbest-4.jpg';
import buz from '../../../Images/serbest-5.jpg';

function SerbestQacis() {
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
    document.title = 'Sərbəst qaçış | Red Bull';
    return () => {
      document.title = 'Red Bull Energy Drink – Qanadlandırııır';
    };
  }, []);

  return (
    <div className="music">
      <div className="music-banner">
        <picture>
          <source media="(max-width: 480px)" srcSet={serbestQacisBannerMobil} />
          <source media="(max-width: 1024px)" srcSet={serbestQacisBannerTablet} />
          <img src={serbestQacisBanner} alt="" className="music-banner-img" />
        </picture>
        <h1 className="music-title">Sərbəst qaçış</h1>
      </div>

      <div className="music-card">
        <picture>
          <source media="(max-width: 1024px)" srcSet={serbestQacisKartTablet} />
          <img src={serbestQacisKart} alt="" className="music-card-img" />
        </picture>

        <div className="music-card-content">
          <h2 className="music-card-title solo">
            Abdo Feghali sərbəst qaçış ustasına qarşı
          </h2>
          <div className="music-card-bottom">
            <button type="button" className="music-card-btn play">
              <FaPlay size={12} />
              Videoya Baxmaq
            </button>
            <span className="music-card-meta">Sərbəst qaçış · 3 dəq.</span>
          </div>
        </div>
      </div>

      <section className="music-more">
        <h2 className="music-more-title">Daha çox hekayə oxu</h2>

        <div className="music-slider">
          <div className="music-list" ref={listRef} onScroll={checkArrows}>
            <div className="music-story">
              <div className="music-story-img">
                <img src={didi} alt="" />
              </div>
              <span className="music-story-tag">PARKUR</span>
              <h3>Mərakeşli friraner Didi Alaui – böyük xəyallar qurmağa cəsarət edən oğlan</h3>
              <p>Didi Alauinin "Red Bull Art of Motion"da qələbə çalması özünəgüvən hissinin...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={movement} alt="" />
              </div>
              <span className="music-story-tag">SƏRBƏST QAÇIŞ</span>
              <h3>Art of Movement platformasının yaradıcısı ilə müsahibə</h3>
              <p>Əli Mərdanov – riyaziyyat müəllimi, psixoloq və Art of Movement platformasının...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={imtahan} alt="" />
              </div>
              <span className="music-story-tag">SƏRBƏST QAÇIŞ</span>
              <h3>Imtahana gecikməmək</h3>
              <p>Ukraynalı sərbəst qaçışçı Aleksandr Titarenkodan imtahanlara gecikməmək üç...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={olson} alt="" />
              </div>
              <span className="music-story-tag">SƏRBƏST QAÇIŞ</span>
              <h3>Red Bull Art of Motion 2019 Final: Alaoui və Olson Zirvədə</h3>
              <p>Didi Alaoui və Sidni Olson çox çətin keçən mübarizənin qalibləri oldular.</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={buz} alt="" />
              </div>
              <span className="music-story-tag">SƏRBƏST QAÇIŞ</span>
              <h3>Getdikcə daha soyuq olur!</h3>
              <p>Dünyanın ən soyuq şəhərindən buzlu görüntülər! Bu Jason Paul'un "Buz üzərinə...</p>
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
          <img src={serbestQacisNext} alt="" />
        </div>

        <div className="music-next-content">
          <span className="music-next-label">NÖVBƏTİ HEKAYƏNİ OXU</span>
          <div>
            <h2>Dominik Di Tommaso Yohannesburqda parkur üzrə qızıl medal qazanıb.</h2>
            <p>
              Öz məharət və bacarığını 'Qızıl Şəhəri' adlanan Yohannesburqun məşhur yerlərində tullanmaqla
              və müxtəlif akrobatik hərəkətlərlə göstərən bu çılğın Avstraliyalı idmançıya sən də qoşul.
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

export default SerbestQacis;
