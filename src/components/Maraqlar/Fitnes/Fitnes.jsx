import React, { useEffect, useRef, useState } from 'react'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import '../Music/Music.css'
import fitnesBanner from '../../Images/fitnes-banner.jpg'
import fitnesBannerMobil from '../../Images/fitnes-banner-mobil.jpg'
import fitnesTania from '../../Images/fitnes-tania.jpg'
import fitnesTaniaTablet from '../../Images/fitnes-tania-tablet.jpg'
import fitnesNext from '../../Images/fitnes-novbeti.jpg'
import korpu from '../../Images/fitnes-korpu.jpg'
import korpuMobil from '../../Images/fitnes-korpu-mobil.jpg'
import gymFinal from '../../Images/fitnes-final.jpg'
import koski from '../../Images/fitnes-koski.jpg'
import gymBaki from '../../Images/fitnes-baki.jpg'
import agirCeki from '../../Images/fitnes-ceki.jpg'

function Fitnes() {

    
    
      const listRef = useRef(null);
      const [atStart, setAtStart] = useState(true);
      const [atEnd, setAtEnd] = useState(false);
    
      // karusel başdadırsa sol ox, sondadırsa sağ ox gizlənir
      const checkArrows = () => {
        const list = listRef.current;
        setAtStart(list.scrollLeft < 5);
        setAtEnd(list.scrollLeft > list.scrollWidth - list.clientWidth - 5);
      };
    
      // hər klikdə ekranda görünən kartlar qədər sürüşür
      const slide = (direction) => {
        const list = listRef.current;
        list.scrollBy({ left: direction * list.clientWidth, behavior: 'smooth' });
      };
    
          useEffect(() => {
              document.title = "Fitnes | Red Bull";
              return () => {
                  document.title = "Red Bull Energy Drink – Qanadlandırııır";
              };
          }, []);

    return (
        <div>
            <div className="music-banner">
                <picture>
                    <source media="(max-width: 1024px)" srcSet={fitnesBannerMobil} />
                    <img src={fitnesBanner} alt="" className="music-banner-img" />
                </picture>
                <h1 className="music-title">Fitnes</h1>
            </div>

            <div className="music-card">
                <picture>
                    <source media="(max-width: 1024px)" srcSet={fitnesTaniaTablet} />
                    <img src={fitnesTania} alt="" className="music-card-img" />
                </picture>

                <div className="music-card-content">
                    <h2 className="music-card-title">
                        Tania Sachdev: İdman şahmat oyununa necə təsir edir?
                    </h2>
                    <p className="music-card-text">
                        Qrossmeyster Tanya Saçdev uzun turnirlərdə diqqətini necə topladığını və
                        gərginliyin öhdəsindən necə gəldiyini danışır. Onun sirri idman, yoqa və düzgün
                        düşüncə tərzidir.
                    </p>
                    <div className="music-card-bottom">
                        <span className="music-card-btn">Hekayəni Oxumaq</span>
                        <span className="music-card-meta">Chess · 3 Min</span>
                    </div>
                </div>
            </div>

            <section className="music-more">
                <h2 className="music-more-title">Daha çox hekayə oxu</h2>

                <div className="music-slider">
                    <div className="music-list" ref={listRef} onScroll={checkArrows}>
                        <div className="music-story">
                            <div className="music-story-img">
                                <picture>
                                    <source media="(max-width: 480px)" srcSet={korpuMobil} />
                                    <img src={korpu} alt="" />
                                </picture>
                            </div>
                            <span className="music-story-tag">DIRMANMA</span>
                            <h3>600 tutacaqlı asma nərdivanla körpünü keçmək heç də asan deyildi</h3>
                            <p>216 metr yüksəklik, 600 tutacaq və cəmi 45 dəqiqəlik mübarizə! Thomas van Tonder...</p>
                            <span className="music-story-time">dəq. oxu</span>
                        </div>

                        <div className="music-story">
                            <div className="music-story-img">
                                <img src={gymFinal} alt="" />
                            </div>
                            <span className="music-story-tag">FİTNES</span>
                            <h3>Bakıdan Dünya Finalına: Red Bull Gym Clash-in qalibi bəlli oldu</h3>
                            <p>Doqquz komanda, gərgin mübarizə və Dünya Finalına aparan bir qələbə. “Vikings...</p>
                            <span className="music-story-time">dəq. oxu</span>
                        </div>

                        <div className="music-story">
                            <div className="music-story-img">
                                <img src={koski} alt="" />
                            </div>
                            <span className="music-story-tag">FİTNES</span>
                            <h3>Red Bull Gym Clash : Jonne Koskidən yarış öncəsi məsləhətlər</h3>
                            <p>Sentyabrın 13-ü, saat 17:00-da Dəniz Mall-un önündə ölkənin ən iddialı zalları və...</p>
                            <span className="music-story-time">dəq. oxu</span>
                        </div>

                        <div className="music-story">
                            <div className="music-story-img">
                                <img src={gymBaki} alt="" />
                            </div>
                            <span className="music-story-tag">FİTNES</span>
                            <h3>Red Bull Gym Clash yenidən Bakıda: Güc, sürət və strategiya bir arada</h3>
                            <p>Sentyabrın 13-ü, saat 17:00-da Dəniz Mall-un qarşısında keçiriləcək Red Bull Gym Clash-...</p>
                            <span className="music-story-time">dəq. oxu</span>
                        </div>

                        <div className="music-story">
                            <div className="music-story-img">
                                <img src={agirCeki} alt="" />
                            </div>
                            <span className="music-story-tag">FİTNES</span>
                            <h3>Peşəkar məsləhətləri: Ağır çəki qaldırarkən zədələrdən necə qorunmaq olar?</h3>
                            <p>Bədəninə və icra texnikana zərər vermədən ağır çəkilər qaldırmaq istəyirsən? Dünya...</p>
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
                    <img src={fitnesNext} alt="" />
                </div>

                <div className="music-next-content">
                    <span className="music-next-label">NÖVBƏTİ HEKAYƏNİ OXU</span>
                    <div>
                        <h2>Tania Sachdev: İdman şahmat oyununa necə təsir edir?</h2>
                        <p>
                            Qrossmeyster Tanya Saçdev uzun turnirlərdə diqqətini necə topladığını və
                            gərginliyin öhdəsindən necə gəldiyini danışır. Onun sirri idman, yoqa və düzgün
                            düşüncə tərzidir.
                        </p>
                    </div>
                    <div className="music-card-bottom">
                        <span className="music-card-btn">Hekayəni Oxumaq</span>
                        <span className="music-story-time">dəq. oxu</span>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Fitnes