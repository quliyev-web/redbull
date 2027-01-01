import React, { useCallback, useEffect, useRef, useState } from 'react';
import { FiChevronLeft, FiChevronRight, FiMaximize2, FiX } from 'react-icons/fi';
import { Son, Zolaq } from '../Bars/Bars';
import './TurnItUp.css';
import banner from '../../Images/turnitup-banner.jpg';
import bannerLaptop from '../../Images/turnitup-banner-laptop.jpg';
import bannerTablet from '../../Images/turnitup-banner-tablet.jpg';
import bannerMobil from '../../Images/turnitup-banner-mobil.jpg';
import izleyici from '../../Images/turnitup-izleyici.jpg';
import ax from '../../Images/turnitup-ax.jpg';
import bixfour from '../../Images/turnitup-bixfour.jpg';
import stasy from '../../Images/turnitup-stasy.jpg';
import gachoo from '../../Images/turnitup-gachoo.jpg';
import kartYaris from '../../Images/turnitup-hekaye-yaris.jpg';

const sekiller = [
  { sekil: izleyici, ad: 'Red Bull Turn It Up – Izləyici' },
  { sekil: ax, ad: 'DJ AX' },
  { sekil: bixfour, ad: 'DJ BIXFOUR' },
  { sekil: stasy, ad: 'DJ STASY' },
  { sekil: gachoo, ad: 'DJ GACHOO' },
];

const yaris = {
  sekil: kartYaris,
  ad: '2026-cı ildə Azərbaycanda keçirilən ən fərqli Red Bull yarışları',
  metn: 'DJ pultu arxasında improvizasiya, dənizin üstündə yağlı dirək, İçərişəhərin küçələrində...',
  etiket: '',
};

function Qalereya({ ac }) {
  const siyahiRef = useRef(null);
  const [yer, setYer] = useState(0);
  const say = sekiller.length - 1;

  const addim = () => {
    const [bir, iki] = siyahiRef.current.children;
    return iki.offsetLeft - bir.offsetLeft;
  };

  const surusdur = (yon) => {
    siyahiRef.current.scrollBy({ left: yon * addim(), behavior: 'smooth' });
  };

  return (
    <div className="turn-qalereya">
      <div className="turn-slayd">
        <div className="turn-siyahi" ref={siyahiRef} onScroll={() => setYer(siyahiRef.current.scrollLeft / addim())}>
          {sekiller.slice(1).map((s, i) => (
            <figure key={s.ad}>
              <button type="button" onClick={() => ac(i + 1)}>
                <img src={s.sekil} alt={s.ad} />
              </button>
              <figcaption>{s.ad}</figcaption>
              <span>© Murad Orujov</span>
            </figure>
          ))}
        </div>
        <button type="button" aria-label="Əvvəlki" className={yer < 0.1 ? 'turn-ox sol gizli' : 'turn-ox sol'} onClick={() => surusdur(-1)}>
          <FiChevronLeft />
        </button>
        <button type="button" aria-label="Növbəti" className={yer > say - 1.1 ? 'turn-ox sag gizli' : 'turn-ox sag'} onClick={() => surusdur(1)}>
          <FiChevronRight />
        </button>
      </div>
      <div className="turn-xett">
        <span style={{ width: `${Math.min(1, (yer + 1) / say) * 100}%` }} />
      </div>
    </div>
  );
}

function BoyukSekil({ yer, bagla }) {
  const qutuRef = useRef(null);
  const s = sekiller[yer];

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') bagla();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [bagla]);

  const tamEkran = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (qutuRef.current.requestFullscreen) qutuRef.current.requestFullscreen();
  };

  return (
    <div className="turn-boyuk" ref={qutuRef} role="dialog" aria-label={s.ad}>
      <img src={s.sekil} alt={s.ad} />
      <span className="turn-say">0{yer + 1} / 0{sekiller.length}</span>
      <div className="turn-duymeler">
        <button type="button" aria-label="Tam ekran" onClick={tamEkran}><FiMaximize2 /></button>
        <button type="button" aria-label="Bağla" onClick={bagla}><FiX /></button>
      </div>
      <div className="turn-ad">
        <b>{s.ad}</b>
        <span>© Murad Orujov</span>
      </div>
    </div>
  );
}

function TurnItUp() {
  const meqaleRef = useRef(null);
  const [acilan, setAcilan] = useState(null);
  const bagla = useCallback(() => setAcilan(null), []);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Red Bull Turn It Up Bakıda DJ səhnəsinə yeni hava qatdı';
    return () => {
      document.title = 'Red Bull Energy Drink – Qanadlandırııır';
    };
  }, []);

  return (
    <div className="bars turn">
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
          <h1>Red Bull Turn It Up Bakıda DJ səhnəsinə yeni hava qatdı</h1>
        </div>
        <span className="bars-hero-muellif">© Murad Orujov</span>
      </header>

      <article className="bars-meqale" ref={meqaleRef}>
        <p className="bars-lead">
          8 Fevral Bakıda ilk dəfə keçirilən Red Bull Turn It Up DJ layihəsi şəhərə fərqli bir
          hərəkətlilik qatdı. Tədbir FOMO Club-da baş tutdu və DJ mədəniyyətinə maraq göstərənləri
          bir araya gətirdi.
        </p>
        <p className="bars-yazan">Red Bull Team tərəfindən yazılıb</p>
        <p className="bars-tarix">dəq. oxu · Published on 20.02.2026 · 07:09 UTC+4</p>

        <p className="turn-ilk">
          Red Bull Turn It Up DJ battle formatında keçirildi və iştirakçılar üç mərhələ boyunca
          səhnədə üz-üzə gəldilər. Formatın əsas xüsusiyyəti əvvəlcədən hazırlanmış setlər deyil,
          tam improvizə üzərində qurulması oldu.
        </p>

        <figure className="turn-foto">
          <button type="button" onClick={() => setAcilan(0)}>
            <img src={izleyici} alt={sekiller[0].ad} />
          </button>
          <figcaption>{sekiller[0].ad}</figcaption>
          <span>© Murad Orujov</span>
        </figure>

        <p>
          Hər mərhələdə MC tərəfindən elan olunan gözlənilməz mövzu DJ-lər üçün yeni istiqamət
          yaratdı və onlara həmin mövzuya uyğun trekləri miks etmək üçün məhdud vaxt verildi. Hər DJ
          səhnəyə öz MC-si ilə çıxaraq çıxışlara əlavə dinamika qatdı.
        </p>
        <p>İlk raundda səhnəyə çıxan komandalar isə belə oldu:</p>
        <p>Komanda 1: DJ BixFour və DJ Gachoo</p>
        <p>Komanda 2: DJ Ax və DJ Stasy</p>
        <p>
          Mərhələlər boyunca DJ-lər mövzuya uyğun seçimlər edərək öz üslublarını nümayiş etdirdilər
          və qalib tamaşaçıların reaksiyasına əsasən müəyyən olundu. Gecənin sonunda təqdim etdiyi
          set ilə DJ Ax layihənin Bakı üzrə ilk qalibi oldu.
        </p>

        <Qalereya ac={setAcilan} />

        <p>
          Tədbirin aparıcısı, “old school” rep səhnəsinin tanınmış simalarından Uran çıxışlar
          arasında keçidləri idarə edərək gecənin axarını qorudu.
        </p>
        <p>Səhnənin xüsusi qonağı Alizade isə canlı performansı ilə tədbirə özünəməxsus rəng qatdı.</p>
        <p>
          Bu isə yalnız başlanğıc idi. Red Bull Turn It Up növbəti mərhələlərdə DJ-ləri yeni
          səhnələrdə və fərqli mövzularla bir araya gətirməyə davam edəcək.
        </p>
      </article>

      <Son cixar="/maraqlar/musiqi/turn-it-up" evez={yaris} />

      {acilan !== null && <BoyukSekil yer={acilan} bagla={bagla} />}
    </div>
  );
}

export default TurnItUp;
