import React, { useEffect, useRef, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import './Cartoon.css';
import fitness from '../../Images/fitness.jpg';
import drive from '../../Images/drive.jpg';
import work from '../../Images/work.jpg';
import study from '../../Images/study.jpg';
import gaming from '../../Images/gaming.jpg';
import party from '../../Images/party-and-socializing.jpg';
import banka from '../../Images/cizgi-banka.jpg';
import hidayet from '../../Images/cizgi-hidayet.jpg';
import ferstappen from '../../Images/cizgi-ferstappen.jpg';
import frhyme from '../../Images/cizgi-frhyme.jpg';
import noton from '../../Images/cizgi-noton.jpg';
import samra from '../../Images/cizgi-samra.jpg';
import uran from '../../Images/cizgi-uran.jpg';
import trino from '../../Images/cizgi-trino.jpg';
import okaber from '../../Images/cizgi-okaber.jpg';
// mouse üstünə gələndə oynayan videolar
import frhymeVideo from '../../Videos/cizgi-frhyme.mp4';
import notonVideo from '../../Videos/cizgi-noton.mp4';
import samraVideo from '../../Videos/cizgi-samra.mp4';
import uranVideo from '../../Videos/cizgi-uran.mp4';
import trinoVideo from '../../Videos/cizgi-trino.mp4';
import okaberVideo from '../../Videos/cizgi-okaber.mp4';

// yuxarıdakı böyük karuselin slaydları
const slides = [
  { img: fitness, title: 'MƏŞQİN ÜÇÜN', text: 'Fitnes hədəflərin var? Onda soyuq bir banka Red Bull sənin məşq yoldaşındır.' },
  { img: drive, title: 'YOL ÜÇÜN', text: 'Yoldasan? Gündəlik gediş-gəlişində Red Bull ən yaxşı yoldaşındır.' },
  { img: work, title: 'İŞİN ÜÇÜN', text: 'İş qrafiki sıxdır? Soyuq bir Red Bull ilə günü rahatlıqla başa vur.' },
  { img: study, title: 'SEMESTRİN ÜÇÜN', text: 'Dərs oxumaqdan imtahanları yüksək nəticə ilə başa çatdırana qədər – bir banka Red Bull ideal dərs yoldaşıdır.' },
  { img: gaming, title: 'OYUNUN ÜÇÜN', text: 'İstər onlayn, istərsə də real həyatda oynayarkən – Red Bull oyuna əlavə işıq qatır.' },
  { img: party, title: 'PARTİ ÜÇÜN', text: 'Hər partini və sosial anı soyuq bir banka Red Bull ilə qeyd et.' },
];

// dövrə qırılmasın deyə başa sonuncunun, sona birincinin kopyası qoyulur
const track = [slides[slides.length - 1], ...slides, slides[0]];

const toTop = () => {
  window.scrollTo(0, 0);
};

// mouse kartın istənilən yerinə (yazıya da) gələndə video başdan oynayır
const playVideo = (e) => {
  const video = e.currentTarget.querySelector('video');
  video.currentTime = 0;
  video.classList.add('playing');
  video.play().catch(() => {});
};

// mouse çıxanda dayanır, şəkil qayıdır
const stopVideo = (e) => {
  const video = e.currentTarget.querySelector('video');
  video.pause();
  video.classList.remove('playing');
};

// video axıra çatanda təkrar olunmur, şəkil qayıdır
const endVideo = (e) => {
  e.currentTarget.classList.remove('playing');
};

function Cartoon() {
  /* ----- böyük karusel ----- */
  const [index, setIndex] = useState(1);
  const [moving, setMoving] = useState(false);
  const [dragX, setDragX] = useState(0);
  const drag = useRef({ active: false, startX: 0 });
  const [touched, setTouched] = useState(false);
  const touchTimer = useRef(null);

  // səhifə açılanda yuxarıdan başlasın
  useEffect(toTop, []);

  const go = (step) => {
    if (moving) return;
    setMoving(true);
    setIndex(index + step);
  };

  // hərəkət bitəndə kopyadayıqsa, səssizcə əsl slayda keçirik
  useEffect(() => {
    if (!moving) return;
    const timer = setTimeout(() => {
      setMoving(false);
      if (index === 0) setIndex(slides.length);
      if (index === slides.length + 1) setIndex(1);
    }, 800);
    return () => clearTimeout(timer);
  }, [moving, index]);

  // planşet və telefonda oxlar toxunanda çıxır, 2 saniyədən sonra itir
  const showRound = () => {
    setTouched(true);
    clearTimeout(touchTimer.current);
    touchTimer.current = setTimeout(() => setTouched(false), 2000);
  };

  useEffect(() => () => clearTimeout(touchTimer.current), []);

  const onPointerDown = (e) => {
    showRound();
    if (moving || e.target.closest('button')) return;
    drag.current = { active: true, startX: e.clientX };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e) => {
    if (drag.current.active) setDragX(e.clientX - drag.current.startX);
  };

  const onPointerUp = () => {
    if (!drag.current.active) return;
    drag.current.active = false;
    if (dragX < -60) go(1);
    if (dragX > 60) go(-1);
    setDragX(0);
  };

  /* ----- aşağıdakı kartların karuseli ----- */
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

  return (
    <div className="cartoon">
      <section
        className={touched ? 'cartoon-hero touched' : 'cartoon-hero'}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <div
          className={moving ? 'cartoon-track moving' : 'cartoon-track'}
          style={{ transform: `translateX(calc(${-index * 100}% + ${dragX}px))` }}
        >
          {track.map((s, i) => (
            <div
              key={i}
              className={i === index ? 'cartoon-slide active' : 'cartoon-slide'}
              aria-hidden={i !== index}
            >
              <img src={s.img} alt="" draggable={false} />
              <div className="cartoon-slide-text">
                <h2>{s.title}<br />QANADLAAAR</h2>
                <p>{s.text}</p>
              </div>
            </div>
          ))}
        </div>

        <button type="button" aria-label="Əvvəlki" className="cartoon-round left" onClick={() => go(-1)}>
          <FiChevronLeft />
        </button>
        <button type="button" aria-label="Növbəti" className="cartoon-round right" onClick={() => go(1)}>
          <FiChevronRight />
        </button>
      </section>

      <div className="cartoon-body">
        <section className="cartoon-can">
          <div className="cartoon-can-text">
            <h2>İÇİNDƏ QANADLAR VAR</h2>
            <p>Qanadların olanda həyatı uça-uça yaşamaq daha rahatdır.</p>
            <NavLink to="/ickiler" className="cartoon-btn" onClick={toTop}>Məhsulları Göstər</NavLink>
          </div>
          <img src={banka} alt="Red Bull Energy Drink" className="cartoon-can-img" />
        </section>

        <section className="cartoon-more">
          <h2 className="cartoon-more-title">RED BULL DÜNYASINI KƏŞF ET</h2>

          <div className="cartoon-slider">
            <div className="cartoon-list" ref={listRef} onScroll={checkArrows}>
              <div className="cartoon-card">
                <img src={hidayet} alt="" />
                <div className="cartoon-card-text">
                  <h3>Hidayət Heydərov Red Bull tarixində yeni səhifə açır</h3>
                  <p>Olimpiya çempionu, dünya və dördqat Avropa çempionu Hidayət Heydərov Red Bull ailəsinə...</p>
                  <div className="cartoon-card-bottom">
                    <b>MARTİAL ARTS</b>
                    <span>dəq. oxu</span>
                  </div>
                </div>
              </div>

              <NavLink to="/maraqlar/musiqi/frhyme" className="cartoon-card video" onClick={toTop} onMouseEnter={playVideo} onMouseLeave={stopVideo}>
                <img src={frhyme} alt="" />
                <video src={frhymeVideo} muted playsInline preload="metadata" onEnded={endVideo} />
                <span className="cartoon-play"></span>
                <div className="cartoon-card-text">
                  <h3>Red Bull 64 Bars: F'RHYME prod. ALIGEE</h3>
                  <div className="cartoon-card-bottom">
                    <b>MUSİQİ</b>
                    <span>4 dəq.</span>
                  </div>
                </div>
              </NavLink>

              <NavLink to="/maraqlar/f1" className="cartoon-card" onClick={toTop}>
                <img src={ferstappen} alt="" />
                <div className="cartoon-card-text">
                  <h3>Maks Ferstappen 2027-ci ildə IMSA Daytona 24 Saat yarışında iştirak edəcək</h3>
                  <p>O, Daytona trasında virtual olaraq qalib gəlib. İndi isə dördqat Formula 1 dünya çempionu...</p>
                  <div className="cartoon-card-bottom">
                    <b>MOTORİNQ</b>
                    <span>dəq. oxu</span>
                  </div>
                </div>
              </NavLink>

              <NavLink to="/maraqlar/musiqi/noton" className="cartoon-card video" onClick={toTop} onMouseEnter={playVideo} onMouseLeave={stopVideo}>
                <img src={noton} alt="" />
                <video src={notonVideo} muted playsInline preload="metadata" onEnded={endVideo} />
                <span className="cartoon-play"></span>
                <div className="cartoon-card-text">
                  <h3>Red Bull 64 Bars: NOTON prod. AMAL'</h3>
                  <div className="cartoon-card-bottom">
                    <b>MUSİQİ</b>
                    <span>3 dəq.</span>
                  </div>
                </div>
              </NavLink>

              <NavLink to="/maraqlar/musiqi/samra" className="cartoon-card video" onClick={toTop} onMouseEnter={playVideo} onMouseLeave={stopVideo}>
                <img src={samra} alt="" />
                <video src={samraVideo} muted playsInline preload="metadata" onEnded={endVideo} />
                <span className="cartoon-play"></span>
                <div className="cartoon-card-text">
                  <h3>Red Bull 64 Bars: SAMRA prod. ALIGEE</h3>
                  <div className="cartoon-card-bottom">
                    <b>MUSİQİ</b>
                    <span>3 dəq.</span>
                  </div>
                </div>
              </NavLink>

              <NavLink to="/maraqlar/musiqi/uran" className="cartoon-card video" onClick={toTop} onMouseEnter={playVideo} onMouseLeave={stopVideo}>
                <img src={uran} alt="" />
                <video src={uranVideo} muted playsInline preload="metadata" onEnded={endVideo} />
                <span className="cartoon-play"></span>
                <div className="cartoon-card-text">
                  <h3>Red Bull 64 Bars URAN prod AMAL'</h3>
                  <div className="cartoon-card-bottom">
                    <b>MUSİQİ</b>
                    <span>3 dəq.</span>
                  </div>
                </div>
              </NavLink>

              <NavLink to="/maraqlar/musiqi/trino" className="cartoon-card video" onClick={toTop} onMouseEnter={playVideo} onMouseLeave={stopVideo}>
                <img src={trino} alt="" />
                <video src={trinoVideo} muted playsInline preload="metadata" onEnded={endVideo} />
                <span className="cartoon-play"></span>
                <div className="cartoon-card-text">
                  <h3>Red Bull 64 Bars: TRINO prod. AMAL'</h3>
                  <div className="cartoon-card-bottom">
                    <b>MUSİQİ</b>
                    <span>3 dəq.</span>
                  </div>
                </div>
              </NavLink>

              <NavLink to="/maraqlar/musiqi/okaber" className="cartoon-card video" onClick={toTop} onMouseEnter={playVideo} onMouseLeave={stopVideo}>
                <img src={okaber} alt="" />
                <video src={okaberVideo} muted playsInline preload="metadata" onEnded={endVideo} />
                <span className="cartoon-play"></span>
                <div className="cartoon-card-text">
                  <h3>Red Bull 64 Bars: OKABER prod. ALIGEE | TEGIN</h3>
                  <div className="cartoon-card-bottom">
                    <b>MUSİQİ</b>
                    <span>3 dəq.</span>
                  </div>
                </div>
              </NavLink>
            </div>

            <button
              type="button"
              aria-label="Əvvəlki"
              className={atStart ? 'cartoon-arrow left off' : 'cartoon-arrow left'}
              onClick={() => slide(-1)}
            >
              <FiChevronLeft />
            </button>
            <button
              type="button"
              aria-label="Növbəti"
              className={atEnd ? 'cartoon-arrow right off' : 'cartoon-arrow right'}
              onClick={() => slide(1)}
            >
              <FiChevronRight />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Cartoon;
