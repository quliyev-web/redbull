import React, { useEffect, useRef, useState } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import '../../Music/Music.css';
import baseTullanmaBanner from '../../../Images/base-banner.jpg';
import baseTullanmaBannerTablet from '../../../Images/base-banner-tablet.jpg';
import baseTullanmaBannerMobil from '../../../Images/base-banner-mobil.jpg';
import baseTullanmaKart from '../../../Images/base-kart.jpg';
import baseTullanmaKartTablet from '../../../Images/base-kart-tablet.jpg';
import baseTullanmaNext from '../../../Images/base-novbeti.jpg';
import ucus from '../../../Images/base-1.jpg';
import pages from '../../../Images/base-2.jpg';
import rozov from '../../../Images/base-3.jpg';
import tros from '../../../Images/base-4.jpg';
import sema from '../../../Images/base-5.jpg';
import dani from '../../../Images/base-dani.jpg';

function BaseTullanma() {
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
    document.title = 'B.A.S.E. Tullanma | Red Bull';
    return () => {
      document.title = 'Red Bull Energy Drink – Qanadlandırııır';
    };
  }, []);

  return (
    <div className="music">
      <div className="music-banner">
        <picture>
          <source media="(max-width: 480px)" srcSet={baseTullanmaBannerMobil} />
          <source media="(max-width: 1024px)" srcSet={baseTullanmaBannerTablet} />
          <img src={baseTullanmaBanner} alt="" className="music-banner-img" />
        </picture>
        <h1 className="music-title">B.A.S.E. Tullanma</h1>
      </div>

      <div className="music-card">
        <picture>
          <source media="(max-width: 1024px)" srcSet={baseTullanmaKartTablet} />
          <img src={baseTullanmaKart} alt="" className="music-card-img" />
        </picture>

        <div className="music-card-content">
          <h2 className="music-card-title" style={{ maxWidth: '500px' }}>
            Avropanın ən hündür bacasından 180 km/saat sürətlə havaya atıldılar
          </h2>
          <p className="music-card-text">
            Nəhəng katapultla Avropanın ən hündür bacasından havaya atılmaq Dani Roman və Fred
            Fugene iki dünya rekordu qazandırdı. Bəs bu necə baş verdi?
          </p>
          <div className="music-card-bottom">
            <button type="button" className="music-card-btn">Hekayəni Oxumaq</button>
            <span className="music-card-person">
              <img src={dani} alt="" />
              Dani Román
            </span>
            <span className="music-card-meta">B.A.S.E. Tullanma · 4 Min</span>
          </div>
        </div>
      </div>

      <section className="music-more">
        <h2 className="music-more-title">Daha çox hekayə oxu</h2>

        <div className="music-slider">
          <div className="music-list" ref={listRef} onScroll={checkArrows}>
            <div className="music-story">
              <div className="music-story-img">
                <img src={ucus} alt="" />
              </div>
              <span className="music-story-tag">AEROBATİK UÇUŞ</span>
              <h3>The Red Bull Air Force-nin 5 ən mürəkkəb uçuşu</h3>
              <p>The Red Bull Air Force-nin planında iri layihələr var, lakin onlar haqqında...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={pages} alt="" />
              </div>
              <span className="music-story-tag">FMX</span>
              <h3>Tom Pages həm FMX, həm də BASE sıçrayışını bir heyrətamiz cəhddə icra etdi.</h3>
              <p>Nəhəng uçurumdan tullanaraq "BASE jumping" sıçrayışını Double Frontflipla...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={rozov} alt="" />
              </div>
              <span className="music-story-tag">B.A.S.E. TULLANMA</span>
              <h3>Valeriy Rozov həyəcan yaşadır</h3>
              <p>Rusiyalı paraşütçünün 6768 metr yüksəklikdən paraşütla tullanması ürəyini...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={tros} alt="" />
              </div>
              <span className="music-story-tag">SLEKLEYN</span>
              <h3>Tros üzərində 75 km/s sürətlə sörfinq</h3>
              <p>Uçan Fransızlar yeni videoları ilə geri qayıdırlar. Xətt boyunca indi aşağı en!</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={sema} alt="" />
              </div>
              <span className="music-story-tag">B.A.S.E. TULLANMA</span>
              <h3>Bu video səni səmaya qalxmağa həvəsləndirəcək</h3>
              <p>Əgər İkar bu klipləri görsəydi, o Günəşə yaxınlaşmaq əvəzinə daha uzağa uçmaq...</p>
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
          <img src={baseTullanmaNext} alt="" />
        </div>

        <div className="music-next-content">
          <span className="music-next-label">NÖVBƏTİ HEKAYƏNİ OXU</span>
          <div>
            <h2>Avropanın ən hündür bacasından 180 km/saat sürətlə havaya atıldılar</h2>
            <p>
              Nəhəng katapultla Avropanın ən hündür bacasından havaya atılmaq Dani Roman və Fred
              Fugene iki dünya rekordu qazandırdı. Bəs bu necə baş verdi?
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

export default BaseTullanma;
