import React, { useCallback, useEffect, useRef, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { FiBookOpen, FiChevronLeft, FiChevronRight, FiExternalLink, FiLink, FiShoppingCart, FiX } from 'react-icons/fi';
import { FaFacebookF, FaPlay, FaRedditAlien, FaShareAlt } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import './Bars.css';
import banner from '../../Images/bars-banner.jpg';
import bannerLaptop from '../../Images/bars-banner-laptop.jpg';
import bannerTablet from '../../Images/bars-banner-tablet.jpg';
import bannerMobil from '../../Images/bars-banner-mobil.jpg';
import okaber from '../../Images/bars-okaber.jpg';
import trino from '../../Images/bars-trino.jpg';
import uran from '../../Images/bars-uran.jpg';
import samra from '../../Images/bars-samra.jpg';
import noton from '../../Images/bars-noton.jpg';
import frhyme from '../../Images/bars-frhyme.jpg';
import banka from '../../Images/bars-banka.jpg';
import bankaMobil from '../../Images/bars-banka-mobil.jpg';
import stekan from '../../Images/elektron-stekan.jpg';
import kartFrhyme from '../../Images/elektron-hekaye-frhyme.jpg';
import kartTrino from '../../Images/elektron-hekaye-trino.jpg';
import kartSamra from '../../Images/elektron-hekaye-samra.jpg';
import kartOkaber from '../../Images/elektron-hekaye-okaber.jpg';
import kartNoton from '../../Images/elektron-hekaye-noton.jpg';
import kartTurnItUp from '../../Images/elektron-hekaye-turnitup.jpg';
import kartHouse from '../../Images/bars-hekaye-house.jpg';
import okaberVideo from '../../Videos/bars-okaber.mp4';
import trinoVideo from '../../Videos/bars-trino.mp4';
import uranVideo from '../../Videos/bars-uran.mp4';
import samraVideo from '../../Videos/bars-samra.mp4';
import notonVideo from '../../Videos/bars-noton.mp4';
import frhymeVideo from '../../Videos/bars-frhyme.mp4';

const hekayeler = [
  { sekil: kartFrhyme, ad: "Red Bull 64 Bars: F'RHYME prod. ALIGEE", metn: "F'Rhyme Red Bull 64 Bars çıxışında Bakının küçələrinə qayıdır.", link: '/maraqlar/musiqi/frhyme' },
  { sekil: kartTrino, ad: "Red Bull 64 Bars: TRINO prod. AMAL'", metn: 'İKİNCİ OLMAMAQ: TRİNO-NUN RED BULL 64 BARS HEKAYƏSİ', link: '/maraqlar/musiqi/trino' },
  { sekil: kartSamra, ad: 'Red Bull 64 Bars: SAMRA prod. ALIGEE', metn: 'Samranı “Miracle” ilə tanıyanlar üçün bu çıxış sürpriz ola bilər lakin “Göz” və “AZN”i...', link: '/maraqlar/musiqi/samra' },
  { sekil: kartOkaber, ad: 'Red Bull 64 Bars: OKABER prod. ALIGEE | TEGIN', metn: 'Azərbaycan repində öz dəsti-xətti ilə seçilən Okaber “Red Bull 64 Bars”-ın ilk sezonunu...', link: '/maraqlar/musiqi/okaber' },
  { sekil: kartNoton, ad: "Red Bull 64 Bars: NOTON prod. AMAL'", metn: 'Milyonlarla dinlənilən mahnıların müəllifi, battle rap-in sərt səsi NOTON – Elvin Nəsirov Red Bull...', link: '/maraqlar/musiqi/noton' },
  { sekil: kartTurnItUp, ad: 'Red Bull Turn It Up Bakıda DJ səhnəsinə yeni hava qatdı', metn: '8 Fevral Bakıda ilk dəfə keçirilən Red Bull Turn It Up DJ layihəsi şəhərə fərqli bir hərəkətlilik qatdı...', link: '/maraqlar/musiqi/turn-it-up' },
  { sekil: kartHouse, ad: 'House, techno, trance və daha artığı: Elektron musiqi janrlarına bələdçi', metn: 'House və techno-dan drum and bass və EDM-ə qədər elektron musiqi yarandığı gündən bəri...', link: '/maraqlar/musiqi/elektron-musiqi' },
];

export const yuxari = () => window.scrollTo(0, 0);

export function VideoKart({ sekil, video, ad, vaxt = '3 dəq.' }) {
  const kartRef = useRef(null);
  const videoRef = useRef(null);
  const [oynayir, setOynayir] = useState(false);

  const basla = useCallback(() => {
    const v = videoRef.current;
    if (!v.paused) return;
    v.currentTime = 0;
    v.play().then(() => setOynayir(true)).catch(() => {});
  }, []);

  const dayan = useCallback(() => {
    videoRef.current.pause();
    setOynayir(false);
  }, []);

  useEffect(() => {
    const izle = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) basla();
      else dayan();
    }, { threshold: 0.5 });
    izle.observe(kartRef.current);
    return () => izle.disconnect();
  }, [basla, dayan]);

  return (
    <div className="bars-video" ref={kartRef} onMouseEnter={basla} onMouseLeave={dayan}>
      <img src={sekil} alt="" />
      <video
        ref={videoRef}
        className={oynayir ? 'oynayir' : ''}
        src={video}
        muted
        playsInline
        preload="metadata"
        onEnded={() => setOynayir(false)}
      />
      <div className="bars-video-metn">
        <span>{vaxt}</span>
        <h3>{ad}</h3>
        <button type="button" onClick={basla}><FaPlay /> İzlə</button>
      </div>
    </div>
  );
}

export function Banka() {
  return (
    <div className="bars-banka">
      <picture>
        <source media="(max-width: 768px)" srcSet={bankaMobil} />
        <img src={banka} alt="Red Bull Enerji İçkisi" />
      </picture>
      <div className="bars-banka-metn">
        <span>ORİJİNAL RED BULL</span>
        <h3>Red Bull Enerji İçkisi</h3>
        <NavLink to="/ickiler" onClick={yuxari}><FiBookOpen /> Daha ətraflı öyrən</NavLink>
      </div>
    </div>
  );
}

function Paylas({ bagla }) {
  const [kopyalandi, setKopyalandi] = useState(false);
  const link = encodeURIComponent(window.location.href);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') bagla();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [bagla]);

  const kopyala = () => {
    navigator.clipboard.writeText(window.location.href).then(() => setKopyalandi(true));
  };

  return (
    <div className="bars-pencere" onClick={bagla}>
      <div className="bars-pencere-qutu" role="dialog" aria-label="Share this story" onClick={(e) => e.stopPropagation()}>
        <div className="bars-pencere-bas">
          <h3>Share this story</h3>
          <button type="button" aria-label="Bağla" onClick={bagla}><FiX /></button>
        </div>
        <button type="button" className="bars-paylas-setir" onClick={kopyala}>
          <span className="link"><FiLink /></span>
          {kopyalandi ? 'Keçid kopyalandı' : 'Keçidi kopyala'}
        </button>
        <a className="bars-paylas-setir" href={`https://www.facebook.com/sharer/sharer.php?u=${link}`} target="_blank" rel="noreferrer">
          <span className="facebook"><FaFacebookF /></span>
          Facebook
        </a>
        <a className="bars-paylas-setir" href={`https://www.reddit.com/submit?url=${link}`} target="_blank" rel="noreferrer">
          <span className="reddit"><FaRedditAlien /></span>
          Reddit
        </a>
        <a className="bars-paylas-setir" href={`https://x.com/intent/tweet?url=${link}`} target="_blank" rel="noreferrer">
          <span className="x"><FaXTwitter /></span>
          X
        </a>
      </div>
    </div>
  );
}

function Hekaye({ h }) {
  const ic = (
    <>
      <div className="bars-kart-sekil">
        <img src={h.sekil} alt="" />
      </div>
      <div className="bars-kart-metn">
        <h3>{h.ad}</h3>
        <p>{h.metn}</p>
        <div>
          <b>{h.etiket ?? 'MUSİQİ'}</b>
          <span>dəq. oxu</span>
        </div>
      </div>
    </>
  );
  if (h.link) return <NavLink to={h.link} className="bars-kart" onClick={yuxari}>{ic}</NavLink>;
  return <div className="bars-kart">{ic}</div>;
}

export function Zolaq({ meqale: meqaleRef }) {
  const xettRef = useRef(null);
  const zolaqRef = useRef(null);

  useEffect(() => {
    const doldur = () => {
      if (!meqaleRef.current) return;
      const meqale = meqaleRef.current.getBoundingClientRect();
      const yol = meqale.height - window.innerHeight + 320;
      const faiz = Math.min(1, Math.max(0, (320 - meqale.top) / yol));
      zolaqRef.current.classList.toggle('gorunur', faiz > 0);
      xettRef.current.style.transform = `scaleX(${faiz})`;
    };
    doldur();
    window.addEventListener('scroll', doldur, { passive: true });
    window.addEventListener('resize', doldur);
    return () => {
      window.removeEventListener('scroll', doldur);
      window.removeEventListener('resize', doldur);
    };
  }, [meqaleRef]);

  return (
    <div className="bars-zolaq" ref={zolaqRef}>
      <span ref={xettRef} />
    </div>
  );
}

export function Son({ cixar, evez }) {
  const siyahiRef = useRef(null);
  const [pencere, setPencere] = useState(false);
  const [basda, setBasda] = useState(true);
  const [sonda, setSonda] = useState(false);
  const bagla = useCallback(() => setPencere(false), []);
  const siyahi = hekayeler
    .map((h) => (evez && h.link === cixar ? evez : h))
    .filter((h) => !cixar || h.link !== cixar);

  const oxlar = () => {
    const s = siyahiRef.current;
    setBasda(s.scrollLeft < 5);
    setSonda(s.scrollLeft > s.scrollWidth - s.clientWidth - 5);
  };

  const surusdur = (yon) => {
    const s = siyahiRef.current;
    s.scrollBy({ left: yon * s.clientWidth, behavior: 'smooth' });
  };

  return (
    <>
      <div className="bars-alt">
        <button type="button" className="bars-btn" onClick={() => setPencere(true)}>
          Paylaş <FaShareAlt />
        </button>
        <NavLink to="/maraqlar/musiqi" className="bars-btn" onClick={yuxari}>Musiqi</NavLink>
      </div>

      <section className="bars-magaza">
        <div>
          <h2>Shop the Collection</h2>
          <a href="https://www.redbullshop.com" target="_blank" rel="noreferrer" className="bars-magaza-btn"><FiExternalLink /> Go to Shop</a>
        </div>
        <div className="bars-mehsul">
          <img src={stekan} alt="Red Bull Glass" />
          <h3>Red Bull Glass</h3>
          <a href="https://www.redbullshop.com" target="_blank" rel="noreferrer" className="bars-btn"><FiShoppingCart /> Buy Now</a>
        </div>
      </section>

      <section className="bars-hekayeler">
        <h2>Most popular stories</h2>
        <div className="bars-karusel">
          <div className="bars-kartlar" ref={siyahiRef} onScroll={oxlar}>
            {siyahi.map((h) => <Hekaye key={h.ad} h={h} />)}
          </div>
          <button type="button" aria-label="Əvvəlki" className={basda ? 'bars-ox sol gizli' : 'bars-ox sol'} onClick={() => surusdur(-1)}>
            <FiChevronLeft />
          </button>
          <button type="button" aria-label="Növbəti" className={sonda ? 'bars-ox sag gizli' : 'bars-ox sag'} onClick={() => surusdur(1)}>
            <FiChevronRight />
          </button>
        </div>
      </section>

      {pencere && <Paylas bagla={bagla} />}
    </>
  );
}

function Bars() {
  const meqaleRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Red Bull 64 Bars: Azərbaycanda ilk mövsümün yekunu';
    return () => {
      document.title = 'Red Bull Energy Drink – Qanadlandırııır';
    };
  }, []);

  return (
    <div className="bars">
      <Zolaq meqale={meqaleRef} />

      <header className="bars-hero">
        <picture>
          <source media="(max-width: 480px)" srcSet={bannerMobil} />
          <source media="(max-width: 768px)" srcSet={bannerTablet} />
          <source media="(max-width: 1024px)" srcSet={bannerLaptop} />
          <img src={banner} alt="" />
        </picture>
        <div className="bars-hero-metn">
          <span>MUSİQİ</span>
          <h1>Red Bull 64 Bars: Azərbaycanda ilk mövsümün yekunu</h1>
        </div>
        <span className="bars-hero-muellif">© Teemu Heljo / Red Bull Content Pool</span>
      </header>

      <article className="bars-meqale" ref={meqaleRef}>
        <p className="bars-lead">
          Altı reper, iki prodüser və hər epizodda 64 sətir. Red Bull 64 Bars layihəsinin
          Azərbaycandakı ilk mövsümü başa çatdı. Gəl, onu birlikdə xatırlayaq.
        </p>
        <p className="bars-yazan">Red Bull tərəfindən yazılıb</p>
        <p className="bars-tarix">dəq. oxu · Published on 31.12.2026 · 14:33 UTC+4</p>

        <h2 className="bars-ilk">Red Bull 64 Bars nədir?</h2>
        <p>
          Red Bull 64 Bars dünyanın bir çox ölkəsində keçirilən hip-hop layihəsidir. Onu 2015-ci
          ildə reper Deyvid Dallas Yeni Zelandiyanın Oklend şəhərində Red Bull studiyası ilə
          birlikdə yaradıb.
        </p>
        <p>
          Qayda sadədir: bir mikrofon, bir bit və 64 sətir. Nəqarət yoxdur, autotune yoxdur, ikinci
          şans da yoxdur. Reper bitlə təkbətək qalır və özünü yalnız sözlə, flow ilə və texnika ilə
          göstərir. Hər reper öz seçdiyi prodüserin biti üzərində çıxış edir.
        </p>

        <h2>Mövsüm necə keçdi?</h2>
        <p>
          Layihə iyunda Azərbaycana gəldi və noyabrın sonuna qədər altı epizod işıq üzü gördü.
          Bitləri iki prodüser hazırladı: Aligee və Amal'.
        </p>
        <p>
          Bu <NavLink to="/maraqlar/musiqi" onClick={yuxari}>mövsümdə</NavLink> çox fərqli reperlər
          çıxış etdi. Mikrofon qarşısına 2000-ci illərdən rep oxuyan sənətçilər də keçdi, 2015-ci
          ildə musiqiyə başlayan reper də. Aralarında battle rap ustası da var idi,
          «Eurovision»dan tanınan ifaçı da. Hər biri 64 sətrə öz hekayəsini sığdırdı.
        </p>

        <h2>Okaber «TEGIN» çıxışında</h2>
        <VideoKart sekil={okaber} video={okaberVideo} ad="Red Bull 64 Bars: OKABER prod. ALIGEE | TEGIN" />
        <p>
          Mövsümü Okaber açdı. O, 2005-ci ildən Azərbaycan hip-hopunun bir parçasıdır. İllər ərzində
          həm qrupda, həm də solo çıxış edib. Sosial mövzulara və həyat müşahidələrinə toxunan
          mətnləri ilə tanınır. «TEGIN» adlı çıxışında da Aligee-nin biti üzərində 64 sətir boyu öz
          ritmini diktə etdi.
        </p>

        <h2>Trino Azərbaycan repinə «yeni lingo» gətirdiyini deyir</h2>
        <VideoKart sekil={trino} video={trinoVideo} ad="Red Bull 64 Bars: TRINO prod. AMAL'" />
        <p>
          Trinonun hekayəsi bir kasetdən başlayır. 2002-ci ildə əlinə «The Eminem Show» albomu keçir
          və o, özü də rep oxumaq istəyir. Altı il sonra ilk trekini yazır. Red Bull 64 Bars
          çıxışında fərqli olmaq istəyini belə dilə gətirir: “Tək bir dərdim, etməkdi fərqli.” Başqa
          bir sətirdə isə Azərbaycan repinə öz sözlərini və danışıq tərzini gətirdiyini deyir: “Az
          repə gətirmişəm yeni lingo.”
        </p>

        <h2>Uran iyirmi ildən artıq təcrübəsini 64 sətrə sığdırdı</h2>
        <VideoKart sekil={uran} video={uranVideo} ad="Red Bull 64 Bars URAN prod AMAL'" />
        <p>
          Uran, əsl adı ilə İbrahim İbrahimov, rep yoluna 2002-ci ildə başlayıb. Striminq
          platformaları və sosial şəbəkələr yaranmamışdan çox əvvəl Azərbaycan repinin inkişafında
          rol oynayıb. Öz 64 sətrində layk və baxış saylarından, «fake» ilə «true» arasındakı
          sərhəddən danışır. Mövqeyini isə bir sətirlə ifadə edir: “Öz dilində, amma səviyyə
          beynəlxalq.”
        </p>

        <h2>Samra mikrofon qarşısında</h2>
        <VideoKart sekil={samra} video={samraVideo} ad="Red Bull 64 Bars: SAMRA prod. ALIGEE" />
        <p>
          2016-cı ildə Azərbaycanı «Eurovision»da təmsil edən Səmra Rəhimlini, yəni Samranı çoxları
          «Miracle» mahnısı ilə tanıyır. Amma «Göz» və «AZN» mahnılarını dinləyənlər üçün onun bu
          çıxışı sürpriz olmadı. Samra 64 sətir boyu özünəinamla danışır, sözlə oynayır və zarafat
          edir. “Kəlmələr körpüdür şərqdən qərbə” kimi misralar isə üzərində düşünməyə dəyər. Onun
          iştirakı qadın ifaçıların rep səhnəsində daha çox görünməsi baxımından da önəmli oldu.
        </p>

        <h2>NOTON battle rap enerjisini geri qaytardı</h2>
        <VideoKart sekil={noton} video={notonVideo} ad="Red Bull 64 Bars: NOTON prod. AMAL'" />
        <p>
          NOTON, əsl adı ilə Elvin Nəsirov, Azərbaycan repində bir neçə rolda tanınır: reper,
          müəllif, prodüser və menecer. Ayaz Babayevin bəzi məşhur mahnılarının sözləri və musiqisi
          də onundur. 2017-ci ildə isə battle rap səhnəsində Noton M Kalibre adı ilə çıxış edib. Red
          Bull 64 Bars çıxışında həmin keçmişi yenidən oyadır: “Kalibr 10 ildir yatmış vulkan,
          püskürür lava.”
        </p>

        <h2>F'Rhyme Bakının küçələrinə qayıdır</h2>
        <VideoKart sekil={frhyme} video={frhymeVideo} ad="Red Bull 64 Bars: F'RHYME prod. ALIGEE" vaxt="4 dəq." />
        <p>
          Mövsümü F'Rhyme bağladı. Əsl adı Fikrət Tağıyev olan reper 2001-ci ildə Bakıda doğulub və
          2015-ci ildə musiqi ilə məşğul olmağa başlayıb. Maraqlıdır ki, Red Bull 64 Bars da elə
          həmin il yaranıb. Bu layihə üçün yazdığı misralarda on bir il əvvəl repə necə gəldiyini
          xatırlayır və bugünkü Bakıya iti istehza ilə baxır. Onun çıxışında böyüdüyü Bakı ilə
          bugünkü Bakı üz-üzə gəlir.
        </p>

        <Banka />

        <h2>Altı reper, altı hekayə</h2>
        <p>
          Reperlər fərqli idi, amma qayda hamı üçün eyni idi: bir mikrofon, bir bit və 64 sətir.
          İndi isə gözlər ikinci sezondadır!
        </p>
        <p>Bəs sənin favoritin hansı çıxışdır?</p>
      </article>

      <Son />
    </div>
  );
}

export default Bars;
