import React, { useEffect, useRef, useState } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import '../../Music/Music.css';
import tennisBanner from '../../../Images/tennis-banner.jpg';
import tennisBannerTablet from '../../../Images/tennis-banner-tablet.jpg';
import tennisBannerMobil from '../../../Images/tennis-banner-mobil.jpg';
import tennisKart from '../../../Images/tennis-kart.jpg';
import tennisKartTablet from '../../../Images/tennis-kart-tablet.jpg';
import tennisNext from '../../../Images/tennis-novbeti.jpg';
import sammy from '../../../Images/tennis-1.jpg';
import baslamaq from '../../../Images/tennis-2.jpg';
import badminton from '../../../Images/tennis-3.jpg';
import thiem from '../../../Images/tennis-4.jpg';

function Tennis() {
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
    document.title = 'Tennis | Red Bull';
    checkArrows();
    return () => {
      document.title = 'Red Bull Energy Drink – Qanadlandırııır';
    };
  }, []);

  return (
    <div className="music">
      <div className="music-banner">
        <picture>
          <source media="(max-width: 480px)" srcSet={tennisBannerMobil} />
          <source media="(max-width: 1024px)" srcSet={tennisBannerTablet} />
          <img src={tennisBanner} alt="" className="music-banner-img" />
        </picture>
        <h1 className="music-title">Tennis</h1>
      </div>

      <div className="music-card">
        <picture>
          <source media="(max-width: 1024px)" srcSet={tennisKartTablet} />
          <img src={tennisKart} alt="" className="music-card-img" />
        </picture>

        <div className="music-card-content">
          <h2 className="music-card-title" style={{ maxWidth: '500px' }}>
            Padel, pickleball və tennis: Fərqləri nələrdir?
          </h2>
          <p className="music-card-text">
            Raketka ilə oynanılan idmanlar bütün dünyada sevilir. Amma tennis, padel və pickleball
            bir-birindən nə ilə fərqlənir? Gəl, sadə dillə izah edək.
          </p>
          <div className="music-card-bottom">
            <button type="button" className="music-card-btn">Hekayəni Oxumaq</button>
            <span className="music-card-meta">Tennis · 7 Min</span>
          </div>
        </div>
      </div>

      <section className="music-more">
        <h2 className="music-more-title">Daha çox hekayə oxu</h2>

        <div className="music-slider">
          <div className="music-list" ref={listRef} onScroll={checkArrows}>
            <div className="music-story">
              <div className="music-story-img">
                <img src={sammy} alt="" />
              </div>
              <span className="music-story-tag">TENNİS</span>
              <h3>Kort onun üçün sadəcə oyun deyil: Sammy-nin tennis hekayəsi.</h3>
              <p>Tennisdən padelə uzanan idman sevgisi: Sammy kortun onun həyatındakı yerindən ...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={baslamaq} alt="" />
              </div>
              <span className="music-story-tag">TENNİS</span>
              <h3>Tenisə necə başlamaq olar?</h3>
              <p>Raketkanı əlinə alıb, gücünü və zəkanı bir araya gətirən bu oyuna başlamağa hazırsan?</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={badminton} alt="" />
              </div>
              <span className="music-story-tag">BADMİNTON</span>
              <h3>Sürət və çevikliyi birləşdirən idman – Badminton</h3>
              <p>Maraqlı vaxt keçirərkən gümrahlığını və çevikliyini artırmaq istəyirsənsə, bu idman...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={thiem} alt="" />
              </div>
              <span className="music-story-tag">TENNİS</span>
              <h3>US Open Çempionu Dominic Thiem haqqında bilməli olduğun hər şey</h3>
              <p>Avstriyalı tennisçi Dominic Thiem US Open turnirindəki rəqibi Alexander Zverevi...</p>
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
          <img src={tennisNext} alt="" />
        </div>

        <div className="music-next-content">
          <span className="music-next-label">NÖVBƏTİ HEKAYƏNİ OXU</span>
          <div>
            <h2>Padel, pickleball və tennis: Fərqləri nələrdir?</h2>
            <p>
              Raketka ilə oynanılan idmanlar bütün dünyada sevilir. Amma tennis, padel və pickleball
              bir-birindən nə ilə fərqlənir? Gəl, sadə dillə izah edək.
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

export default Tennis;
