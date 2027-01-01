import React, { useEffect, useRef, useState } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import '../../Music/Music.css';
import reqsBanner from '../../../Images/reqs-banner.jpg';
import reqsBannerTablet from '../../../Images/reqs-banner-tablet.jpg';
import reqsBannerMobil from '../../../Images/reqs-banner-mobil.jpg';
import reqsKart from '../../../Images/reqs-kart.jpg';
import reqsKartTablet from '../../../Images/reqs-kart-tablet.jpg';
import reqsNext from '../../../Images/reqs-novbeti.jpg';
import zico from '../../../Images/reqs-zico.jpg';
import final from '../../../Images/reqs-final.jpg';
import muasir from '../../../Images/reqs-muasir.jpg';
import tedbir from '../../../Images/reqs-tedbir.jpg';
import hiphop from '../../../Images/reqs-hiphop.jpg';

function Reqs() {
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
    document.title = 'Rəqs | Red Bull';
    return () => {
      document.title = 'Red Bull Energy Drink – Qanadlandırııır';
    };
  }, []);

  return (
    <div className="music">
      <div className="music-banner">
        <picture>
          <source media="(max-width: 480px)" srcSet={reqsBannerMobil} />
          <source media="(max-width: 1024px)" srcSet={reqsBannerTablet} />
          <img src={reqsBanner} alt="" className="music-banner-img" />
        </picture>
        <h1 className="music-title">Rəqs</h1>
      </div>

      <div className="music-card">
        <picture>
          <source media="(max-width: 1024px)" srcSet={reqsKartTablet} />
          <img src={reqsKart} alt="" className="music-card-img" />
        </picture>

        <div className="music-card-content">
          <h2 className="music-card-title" style={{ maxWidth: '580px' }}>
            Red Bull BC One Toronto&nbsp;Dünya&nbsp;Finalının çempionları: Syssy və Jet&nbsp;Leg
          </h2>
          <p className="music-card-text">
            Fransalı Syssy və italiyalı Jet Leg yeni Red Bull BC One Dünya Finalı çempionlarıdır.
            Onların Torontoda necə mübarizə apararaq qalib gəldiklərini və bu yolda tarix
            yazdıqlarını öyrən.
          </p>
          <div className="music-card-bottom">
            <button type="button" className="music-card-btn">Hekayəni Oxumaq</button>
            <span className="music-card-meta">Breaking · 5 Min</span>
          </div>
        </div>
      </div>

      <section className="music-more">
        <h2 className="music-more-title">Daha çox hekayə oxu</h2>

        <div className="music-slider">
          <div className="music-list" ref={listRef} onScroll={checkArrows}>
            <div className="music-story">
              <div className="music-story-img">
                <img src={zico} alt="" />
              </div>
              <span className="music-story-tag">RƏQS</span>
              <h3>Red Bull Dance Your Style Dünya Finalı: Zico Firestar dünya səhnəsində</h3>
              <p>12 milli titul, təxminən 20 illik təcrübə və Red Bull Dance Your Style Azərbaycan...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={final} alt="" />
              </div>
              <span className="music-story-tag">RƏQS</span>
              <h3>Red Bull Dance Your Style Dünya Finalı 2026 haqqında bilməli olduqların</h3>
              <p>Red Bull Dance Your Style Dünya Finalının harada keçiriləcəyini və onu necə izləyə...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={muasir} alt="" />
              </div>
              <span className="music-story-tag">RƏQS</span>
              <h3>Müasir rəqs növləri və hərəkətin sərhədlərini aşan üslublar</h3>
              <p>"Contemporary", "Lyrical", "Contact Improvisation" və daha bir çox müasir rəq...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={tedbir} alt="" />
              </div>
              <span className="music-story-tag">TRAVEL</span>
              <h3>2026-cı ildə gedə biləcəyin Red Bull tədbirləri</h3>
              <p>İstər dünya səviyyəli idmançıları canlı izləmək, istərsə də atmosferi yerində...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={hiphop} alt="" />
              </div>
              <span className="music-story-tag">BREAKİNG</span>
              <h3>Mütləq izləməli olduğunuz 6 hip-hop filmi</h3>
              <p>Gəl illər keçsə də populyarlığını qoruyan və trenddən düşməyən filmlərə birlikdə nəzər...</p>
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
          <img src={reqsNext} alt="" />
        </div>

        <div className="music-next-content">
          <span className="music-next-label">NÖVBƏTİ HEKAYƏNİ OXU</span>
          <div>
            <h2>Red Bull BC One Toronto Dünya Finalının çempionları: Syssy və Jet Leg</h2>
            <p>
              Fransalı Syssy və italiyalı Jet Leg yeni Red Bull BC One Dünya Finalı
              çempionlarıdır. Onların Torontoda necə mübarizə apararaq qalib gəldiklərini və bu
              yolda tarix yazdıqlarını öyrən.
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

export default Reqs;
