import React, { useEffect, useRef, useState } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import '../../Music/Music.css';
import atletikaBanner from '../../../Images/atletika-banner.jpg';
import atletikaBannerTablet from '../../../Images/atletika-banner-tablet.jpg';
import atletikaBannerMobil from '../../../Images/atletika-banner-mobil.jpg';
import atletikaKart from '../../../Images/atletika-kart.jpg';
import atletikaKartTablet from '../../../Images/atletika-kart-tablet.jpg';
import atletikaNext from '../../../Images/atletika-novbeti.jpg';
import tania from '../../../Images/atletika-1.jpg';
import qacis from '../../../Images/atletika-2.jpg';
import nerdivan from '../../../Images/atletika-3.jpg';
import final from '../../../Images/atletika-4.jpg';
import jonne from '../../../Images/atletika-5.jpg';

function Atletika() {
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
    document.title = 'Atletika | Red Bull';
    return () => {
      document.title = 'Red Bull Energy Drink – Qanadlandırııır';
    };
  }, []);

  return (
    <div className="music">
      <div className="music-banner">
        <picture>
          <source media="(max-width: 480px)" srcSet={atletikaBannerMobil} />
          <source media="(max-width: 1024px)" srcSet={atletikaBannerTablet} />
          <img src={atletikaBanner} alt="" className="music-banner-img" />
        </picture>
        <h1 className="music-title">Atletika</h1>
      </div>

      <div className="music-card">
        <picture>
          <source media="(max-width: 1024px)" srcSet={atletikaKartTablet} />
          <img src={atletikaKart} alt="" className="music-card-img" />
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

      <section className="music-more">
        <h2 className="music-more-title">Daha çox hekayə oxu</h2>

        <div className="music-slider">
          <div className="music-list" ref={listRef} onScroll={checkArrows}>
            <div className="music-story">
              <div className="music-story-img">
                <img src={tania} alt="" />
              </div>
              <span className="music-story-tag">CHESS</span>
              <h3>Tania Sachdev: İdman şahmat oyununa necə təsir edir?</h3>
              <p>Qrossmeyster Tanya Saçdev uzun turnirlərdə diqqətini necə topladığını və gərginliyin...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={qacis} alt="" />
              </div>
              <span className="music-story-tag">QAÇIŞ</span>
              <h3>Qaçışın hər kəsə uyğun olduğunu göstərən 10 səbəb</h3>
              <p>Qaçış təkcə peşəkar idmançılar üçün deyil. Sprinter Kolin Cekson və əlil arabasında...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={nerdivan} alt="" />
              </div>
              <span className="music-story-tag">DIRMANMA</span>
              <h3>600 tutacaqlı asma nərdivanla körpünü keçmək heç də asan deyildi</h3>
              <p>216 metr yüksəklik, 600 tutacaq və cəmi 45 dəqiqəlik mübarizə! Thomas van Tonder...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={final} alt="" />
              </div>
              <span className="music-story-tag">FİTNES</span>
              <h3>Bakıdan Dünya Finalına: Red Bull Gym Clash-in qalibi bəlli oldu</h3>
              <p>Doqquz komanda, gərgin mübarizə və Dünya Finalına aparan bir qələbə. “Vikings...</p>
              <span className="music-story-time">dəq. oxu</span>
            </div>

            <div className="music-story">
              <div className="music-story-img">
                <img src={jonne} alt="" />
              </div>
              <span className="music-story-tag">FİTNES</span>
              <h3>Red Bull Gym Clash : Jonne Koskidən yarış öncəsi məsləhətlər</h3>
              <p>Sentyabrın 13-ü, saat 17:00-da Dəniz Mall-un önündə ölkənin ən iddialı zalları və...</p>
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
          <img src={atletikaNext} alt="" />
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

export default Atletika;
