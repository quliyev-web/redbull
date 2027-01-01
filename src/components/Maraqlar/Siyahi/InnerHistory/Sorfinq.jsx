import React, { useEffect, useRef, useState } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import '../../Music/Music.css';
import sorfinqBanner from '../../../Images/sorfinq-banner.jpg';
import sorfinqBannerTablet from '../../../Images/sorfinq-banner-tablet.jpg';
import sorfinqBannerMobil from '../../../Images/sorfinq-banner-mobil.jpg';
import sorfinqKart from '../../../Images/sorfinq-kart.jpg';
import sorfinqKartTablet from '../../../Images/sorfinq-kart-tablet.jpg';
import sorfinqNext from '../../../Images/sorfinq-novbeti.jpg';
import tarix from '../../../Images/sorfinq-tarix.jpg';
import ekstrim from '../../../Images/sorfinq-ekstrim.jpg';
import mik from '../../../Images/sorfinq-mik.jpg';

function Sorfinq() {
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
    document.title = 'Sörfinq | Red Bull';
    checkArrows();
    return () => {
      document.title = 'Red Bull Energy Drink – Qanadlandırııır';
    };
  }, []);

  return (
    <div className="music">
      <div className="music-banner">
        <picture>
          <source media="(max-width: 480px)" srcSet={sorfinqBannerMobil} />
          <source media="(max-width: 1024px)" srcSet={sorfinqBannerTablet} />
          <img src={sorfinqBanner} alt="" className="music-banner-img" />
        </picture>
        <h1 className="music-title">Sörfinq</h1>
      </div>

      <div className="music-card">
        <picture>
          <source media="(max-width: 1024px)" srcSet={sorfinqKartTablet} />
          <img src={sorfinqKart} alt="" className="music-card-img" />
        </picture>

        <div className="music-card-content">
          <h2 className="music-card-title" style={{ maxWidth: '560px' }}>
            Red Bull dünyasından&nbsp;ən əyləncəli yay idman növləri
          </h2>
          <p className="music-card-text">
            Yay mövsümünün son ayını evdə oturaraq keçirmək olmaz. Red Bull dünyasının ən çılğın yay
            idman növləri ilə yayın dadını sonuna qədər çıxarın.
          </p>
          <div className="music-card-bottom">
            <button type="button" className="music-card-btn">Hekayəni Oxumaq</button>
            <span className="music-card-meta">Sörfinq · 2 Min</span>
          </div>
        </div>
      </div>

      <section className="music-more">
        <h2 className="music-more-title">Daha çox hekayə oxu</h2>

        <div className="music-slider">
          <div className="music-list" ref={listRef} onScroll={checkArrows}>
            <div className="music-story">
              <div className="music-story-img">
                <img src={tarix} alt="" />
              </div>
              <span className="music-story-tag">SÖRFİNQ</span>
              <h3>Sörfinqin tarixi. Dalğalar üzərində əfsanəvi səyahət!</h3>
              <p>Bu dəfə sənin üçün sörfinqin tarixi barədə danışacağıq! Səyahətimizə Polineziyadakı...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={ekstrim} alt="" />
              </div>
              <span className="music-story-tag">XİZƏK</span>
              <h3>Başqa ekstrim</h3>
              <p>Həqiqi ekstremallar həmişə yeni adrenalin mənbələrinin axtarışındadır.</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={mik} alt="" />
              </div>
              <span className="music-story-tag">SÖRFİNQ</span>
              <h3>Mik Fenninq köpək balığının hücumuna məruz qalıb</h3>
              <p>Mik C.Afrikada keçirilən J-Bay Open yarışları zamanı köpək balığının hücumundan sağ...</p>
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
          <img src={sorfinqNext} alt="" />
        </div>

        <div className="music-next-content">
          <span className="music-next-label">NÖVBƏTİ HEKAYƏNİ OXU</span>
          <div>
            <h2>Red Bull dünyasından ən əyləncəli yay idman növləri</h2>
            <p>
              Yay mövsümünün son ayını evdə oturaraq keçirmək olmaz. Red Bull dünyasının ən çılğın
              yay idman növləri ilə yayın dadını sonuna qədər çıxarın.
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

export default Sorfinq;
