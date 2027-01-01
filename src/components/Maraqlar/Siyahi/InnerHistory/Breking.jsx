import React, { useEffect, useRef, useState } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import '../../Music/Music.css';
import reqsKart from '../../../Images/reqs-kart.jpg';
import reqsKartTablet from '../../../Images/reqs-kart-tablet.jpg';
import reqsNext from '../../../Images/reqs-novbeti.jpg';
import hiphop from '../../../Images/reqs-hiphop.jpg';
import film from '../../../Images/breking-film.jpg';
import ritm from '../../../Images/breking-ritm.jpg';
import musiqi from '../../../Images/breking-musiqi.jpg';
import ayumi from '../../../Images/breking-ayumi.jpg';

function Breking() {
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
    document.title = 'Breaking | Red Bull';
    return () => {
      document.title = 'Red Bull Energy Drink – Qanadlandırııır';
    };
  }, []);

  return (
    <div className="music music-light">
      <div className="music-banner">
        <h1 className="music-title">Breaking</h1>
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
                <img src={hiphop} alt="" />
              </div>
              <span className="music-story-tag">BREAKİNG</span>
              <h3>Mütləq izləməli olduğunuz 6 hip-hop filmi</h3>
              <p>Gəl illər keçsə də populyarlığını qoruyan və trenddən düşməyən filmlərə birlikdə nəzər...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={film} alt="" />
              </div>
              <span className="music-story-tag">RƏQS</span>
              <h3>Red Bull TV-də İzləyə Biləcəyin Ən Yaxşı Rəqs Film və Serialları</h3>
              <p>Rəqs universaldır, eyni zamanda onunla bağlı öyrənəcək çox şey var. Red Bull TV-d...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={ritm} alt="" />
              </div>
              <span className="music-story-tag">BREAKİNG</span>
              <h3>Breykinq ilə həyatın ritmini tut!</h3>
              <p>Özünü kəşf et, ritmlə rəqs et. Öz ritmini tapmağın üçün Breykinqə başla!</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={musiqi} alt="" />
              </div>
              <span className="music-story-tag">BREAKİNG</span>
              <h3>Red Bull BC One-ı hərəkətə gətirən musiqi</h3>
              <p>Red Bull BC One-da musiqinin ritmi ilə addımla və sərhədləri aş!</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={ayumi} alt="" />
              </div>
              <span className="music-story-tag">RƏQS</span>
              <h3>B-girl Ayumi Fukuşima Red Bull BC One səhnəsinə layiq olduğunu sübut edib</h3>
              <p>Yapon uşaq bağçası müəlliməsi 2017-ci ildə keçirilən Red Bull BC One yarışmasının fin...</p>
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

export default Breking;
