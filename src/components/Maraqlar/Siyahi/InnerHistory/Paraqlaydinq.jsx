import React, { useEffect, useRef, useState } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import '../../Music/Music.css';
import paraqlaydinqBanner from '../../../Images/paraq-banner.jpg';
import paraqlaydinqBannerTablet from '../../../Images/paraq-banner-tablet.jpg';
import paraqlaydinqBannerMobil from '../../../Images/paraq-banner-mobil.jpg';
import paraqlaydinqKart from '../../../Images/paraq-kart.jpg';
import paraqlaydinqKartTablet from '../../../Images/paraq-kart-tablet.jpg';
import paraqlaydinqNext from '../../../Images/paraq-novbeti.jpg';
import yamac from '../../../Images/paraq-1.jpg';
import ekstremal from '../../../Images/paraq-2.jpg';
import oten from '../../../Images/paraq-3.jpg';
import quslar from '../../../Images/paraq-4.jpg';
import macera from '../../../Images/paraq-5.jpg';

function Paraqlaydinq() {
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
    document.title = 'Paraqlaydinq | Red Bull';
    return () => {
      document.title = 'Red Bull Energy Drink – Qanadlandırııır';
    };
  }, []);

  return (
    <div className="music">
      <div className="music-banner">
        <picture>
          <source media="(max-width: 480px)" srcSet={paraqlaydinqBannerMobil} />
          <source media="(max-width: 1024px)" srcSet={paraqlaydinqBannerTablet} />
          <img src={paraqlaydinqBanner} alt="" className="music-banner-img" />
        </picture>
        <h1 className="music-title">Paraqlaydinq</h1>
      </div>

      <div className="music-card">
        <picture>
          <source media="(max-width: 1024px)" srcSet={paraqlaydinqKartTablet} />
          <img src={paraqlaydinqKart} alt="" className="music-card-img" />
        </picture>

        <div className="music-card-content">
          <h2 className="music-card-title" style={{ maxWidth: '520px' }}>
            Kolliakos Vlyoranın Rəngli&nbsp;Duz Sahələrinin Üzərindən Uçaraq Kəşf Edir
          </h2>
          <p className="music-card-text">
            Albaniyanın yerləşən Vlyora duz sahələri öz möhtəşəm rəngləri ilə insanı başqa bir
            planetə aparır. Dimitris Kolliakosla birlikdə səmada uçaraq çəhrayı sulara toxunmağa
            hazırsansa, başlayaq!
          </p>
          <div className="music-card-bottom">
            <button type="button" className="music-card-btn">Hekayəni Oxumaq</button>
            <span className="music-card-meta">Paraqlaydinq · 4 Min</span>
          </div>
        </div>
      </div>

      <section className="music-more">
        <h2 className="music-more-title">Daha çox hekayə oxu</h2>

        <div className="music-slider">
          <div className="music-list" ref={listRef} onScroll={checkArrows}>
            <div className="music-story">
              <div className="music-story-img">
                <img src={yamac} alt="" />
              </div>
              <span className="music-story-tag">PARAQLAYDİNQ</span>
              <h3>Açıq hava idman növü: Yamac paraşütü</h3>
              <p>Səmanı kəşf etmək və özünü küləyə təslim etmək istəyirsənsə o zaman yamac paraşü...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={ekstremal} alt="" />
              </div>
              <span className="music-story-tag">PARAQLAYDİNQ</span>
              <h3>Azərbaycanda məşğul ola biləcəyiniz ekstremal idman növləri.</h3>
              <p>Ekstremal idmanla məşğul olan insanların sayı ilbəil artmaqdadır. Əgər nə ilə məşğul...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={oten} alt="" />
              </div>
              <span className="music-story-tag">VİNQSYUTLA UÇUŞ</span>
              <h3>Ötən ilin 10 ən böyük macərası</h3>
              <p>2019-cu ildə baş verən ən inanılmaz sərgüzəştləri nəzərdən keçir.</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={quslar} alt="" />
              </div>
              <span className="music-story-tag">PARAMOTOR</span>
              <h3>Quşlarla uçan bu paraşütçüyə Siz də qoşulun!</h3>
              <p>Yamac paraşütü üzrə dünya çempionu Horacio Llorens sığırçınlara xas bir hadisə...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={macera} alt="" />
              </div>
              <span className="music-story-tag">DIRMANMA</span>
              <h3>2016-cı ilin macərası 80 saniyədə</h3>
              <p>Diqqət: izləyəcəyin video 2017-ci il üçün etmək istədiyinin siyahısına rəngarənglik...</p>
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
          <img src={paraqlaydinqNext} alt="" />
        </div>

        <div className="music-next-content">
          <span className="music-next-label">NÖVBƏTİ HEKAYƏNİ OXU</span>
          <div>
            <h2>Kolliakos Vlyoranın Rəngli Duz Sahələrinin Üzərindən Uçaraq Kəşf Edir</h2>
            <p>
              Albaniyanın yerləşən Vlyora duz sahələri öz möhtəşəm rəngləri ilə insanı başqa bir
              planetə aparır. Dimitris Kolliakosla birlikdə səmada uçaraq çəhrayı sulara toxunmağa
              hazırsansa, başlayaq!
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

export default Paraqlaydinq;
