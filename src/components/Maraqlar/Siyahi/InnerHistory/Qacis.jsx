import React, { useEffect, useRef, useState } from 'react';
import { FiCalendar, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { FaPlay } from 'react-icons/fa';
import '../../Music/Music.css';
import qacisBanner from '../../../Images/qacis-banner.jpg';
import qacisBannerTablet from '../../../Images/qacis-banner-tablet.jpg';
import qacisBannerMobil from '../../../Images/qacis-banner-mobil.jpg';
import qacisKart from '../../../Images/qacis-kart.jpg';
import qacisKartTablet from '../../../Images/qacis-kart-tablet.jpg';
import qacisNext from '../../../Images/qacis-novbeti.jpg';
import dunya from '../../../Images/qacis-1.jpg';
import bilmeli from '../../../Images/qacis-2.jpg';
import hesabla from '../../../Images/qacis-3.jpg';
import marafon from '../../../Images/qacis-4.jpg';
import sebeb from '../../../Images/qacis-5.jpg';
import tedbir from '../../../Images/qacis-tedbir.jpg';
import qacisVideo from '../../../Videos/qacis.mp4';
import redbullTv from '../../../Images/redbull-tv.png';

function Qacis() {
  const listRef = useRef(null);
  const videoRef = useRef(null);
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

  const playVideo = () => {
    const video = videoRef.current;
    video.currentTime = 0;
    video.classList.add('playing');
    video.play().catch(() => {});
  };

  const stopVideo = () => {
    const video = videoRef.current;
    video.pause();
    video.classList.remove('playing');
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Qaçış | Red Bull';
    return () => {
      document.title = 'Red Bull Energy Drink – Qanadlandırııır';
    };
  }, []);

  return (
    <div className="music">
      <div className="music-banner">
        <picture>
          <source media="(max-width: 480px)" srcSet={qacisBannerMobil} />
          <source media="(max-width: 1024px)" srcSet={qacisBannerTablet} />
          <img src={qacisBanner} alt="" className="music-banner-img" />
        </picture>
        <h1 className="music-title">Qaçış</h1>
      </div>

      <div className="music-card" onMouseEnter={playVideo} onMouseLeave={stopVideo}>
        <picture>
          <source media="(max-width: 1024px)" srcSet={qacisKartTablet} />
          <img src={qacisKart} alt="" className="music-card-img" />
        </picture>
        <video
          ref={videoRef}
          src={qacisVideo}
          className="music-card-video"
          muted
          playsInline
          preload="auto"
          onEnded={stopVideo}
        />

        <div className="music-card-content">
          <h2 className="music-card-title solo" style={{ maxWidth: '620px' }}>
            Wings For Life World Run 2026
          </h2>
          <div className="music-card-bottom">
            <button type="button" className="music-card-btn play">
              <FaPlay size={12} />
              Videoya Baxmaq
            </button>
            <img src={redbullTv} alt="Red Bull TV" className="music-card-tv" />
            <span className="music-card-meta">Qaçış · 52 dəq.</span>
          </div>
        </div>
      </div>

      <section className="music-more">
        <h2 className="music-more-title">Daha çox hekayə oxu</h2>

        <div className="music-slider">
          <div className="music-list" ref={listRef} onScroll={checkArrows}>
            <div className="music-story">
              <div className="music-story-img">
                <img src={dunya} alt="" />
              </div>
              <span className="music-story-tag">QAÇIŞ</span>
              <h3>Wings for Life World Run 13-cü dəfə dünyanı eyni anda hərəkətə gətirdi</h3>
              <p>Dünyanın ən böyük xeyriyyə qaçışlarından biri olan “Wings for Life World Run” yenid...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={bilmeli} alt="" />
              </div>
              <span className="music-story-tag">QAÇIŞ</span>
              <h3>Wings for Life World Run: Bilməli olduğun hər şey</h3>
              <p>Wings for Life World Run-un 13-cü buraxılışı 10 mayda baş tutacaq. Qeydiyyatdan necə...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={hesabla} alt="" />
              </div>
              <span className="music-story-tag">QAÇIŞ</span>
              <h3>Wings for Life World Run yarışında neçə km qaçacağını əvvəlcədən hesabla</h3>
              <p>Wings for Life World Run-da finiş xətti yoxdur səni Catcher Car yaxalayanda yarış...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={marafon} alt="" />
              </div>
              <span className="music-story-tag">MARAFON</span>
              <h3>2026-cı ildə qatıla biləcəyin 10 marafon</h3>
              <p>Qaçış artıq bütün dünyada məşhurdur. Çantanı yığ, ayaqqabını bağla və dünyanın...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={sebeb} alt="" />
              </div>
              <span className="music-story-tag">QAÇIŞ</span>
              <h3>Wings for Life World Run-u sevmək üçün 5 səbəb</h3>
              <p>Bitiş xətti olmayan bu qlobal yarışa qoşul! 10 May 2026-da keçiriləcək Wings for Life...</p>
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
          <img src={qacisNext} alt="" />
        </div>

        <div className="music-next-content">
          <span className="music-next-label">NÖVBƏTİ HEKAYƏNİ OXU</span>
          <div>
            <h2>Qaçışın hər kəsə uyğun olduğunu göstərən 10 səbəb</h2>
            <p>
              Qaçış təkcə peşəkar idmançılar üçün deyil. Sprinter Kolin Cekson və əlil arabasında
              tennis oynayan Niko Langman «Niyə qaçıram» podkastının xüsusi buraxılışında qaçış
              hekayələrini bölüşüblər.
            </p>
          </div>
          <div className="music-card-bottom">
            <button type="button" className="music-card-btn">Hekayəni Oxumaq</button>
            <span className="music-story-time">dəq. oxu</span>
          </div>
        </div>
      </section>

      <section className="music-events">
        <div className="music-events-top">
          <h2>Join/Watch our events</h2>
          <button type="button">
            Hamısına bax
            <FiChevronRight />
          </button>
        </div>

        <div className="music-event">
          <div className="music-event-img">
            <img src={tedbir} alt="" />
          </div>
          <span className="music-story-tag">QAÇIŞ</span>
          <h3>Wings for Life World Run</h3>
          <p>
            Dünyanın ən böyük qaçış tədbiri Wings for Life World Run 2027-ci ildə geri qayıdır! Yüz
            minlərlə insan qaça bilməyənlər üçün qaçacaq. Məqsəd isə onurğa beyni zədələrinin...
          </p>
          <span className="music-event-date">
            <FiCalendar />9 May 2027
          </span>
        </div>
      </section>
    </div>
  );
}

export default Qacis;
