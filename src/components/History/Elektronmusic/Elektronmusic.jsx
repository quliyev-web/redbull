import React, { useEffect, useRef, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { FiChevronLeft, FiChevronRight, FiExternalLink, FiLink, FiShoppingCart, FiX } from 'react-icons/fi';
import { FaFacebookF, FaInstagram, FaRedditAlien, FaShareAlt } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { IoWarning } from 'react-icons/io5';
import './Elektronmusic.css';
import dj from '../../Images/elektron-banner.jpg';
import djLaptop from '../../Images/elektron-banner-laptop.jpg';
import djTablet from '../../Images/elektron-banner-tablet.jpg';
import djMobil from '../../Images/elektron-banner-mobil.jpg';
import klub from '../../Images/elektron-klub.jpg';
import edm from '../../Images/elektron-edm.jpg';
import fisher from '../../Images/elektron-fisher.jpg';
import goldie from '../../Images/elektron-goldie.jpg';
import midsummer from '../../Images/elektron-midsummer.jpg';
import stekan from '../../Images/elektron-stekan.jpg';
import frhyme from '../../Images/elektron-hekaye-frhyme.jpg';
import samra from '../../Images/elektron-hekaye-samra.jpg';
import turnItUp from '../../Images/elektron-hekaye-turnitup.jpg';
import trino from '../../Images/elektron-hekaye-trino.jpg';
import proqram from '../../Images/elektron-hekaye-proqram.jpg';
import okaber from '../../Images/elektron-hekaye-okaber.jpg';
import noton from '../../Images/elektron-hekaye-noton.jpg';
import mental from '../../Images/elektron-hekaye-mental.jpg';
import djSec from '../../Images/elektron-hekaye-dj.jpg';

const basliqlar = [
  'Elektron musiqi nədir?',
  'Elektron musiqinin əsas alt janrları hansılardır?',
  'EDM nədir?',
  'House musiqisi nədir?',
  'Techno musiqisi nədir?',
  'Trance musiqisi nədir?',
  'Drum and bass nədir?',
  'Dubstep nədir?',
  'UK garage nədir?',
  'Ambient musiqisi nədir?',
  'Techno və trance arasındakı fərq nədir?',
  'Elektron musiqidə hansı alətlərdən istifadə olunur?',
  'Ən populyar elektron musiqi janrı hansıdır?',
  'Elektron musiqini digər janrlardan fərqləndirən nədir?',
];

const janrlar = [
  ['EDM', '2010-cu illərdə ABŞ-da festival musiqisinin yüksəlişi', 'Güclü sintezator melodiyaları və pop üslubunda enerjili drop-lar'],
  ['House', 'Çikaqoda yaranması, İbizanın yay festivalları', 'İsti, melodik və sabit ritm'],
  ['Techno', 'Detroytda yaranması, Berlin klubları', 'Qaranlıq, hipnotik və təkrarlanan ritmlər'],
  ['Trance', 'Möhtəşəm festival himnləri', 'Yüksələn sintezator melodiyaları və emosional drop-lar'],
  ['Drum and bass', 'Böyük Britaniyanın rave mədəniyyəti', 'Sürətli breakbeat ritmləri və dərin bas səsləri'],
  ['Dubstep', 'Cənubi London və ABŞ festivalları', 'Yarımtemp ritmlər və titrəyən bas səsləri'],
  ['UK garage', '1990-cı illərin sonlarında Londonun pirat radio stansiyaları', 'Oynaq, sinkopalı ritmlər və R&B vokalları'],
  ['Hardstyle', 'Niderlandın nəhəng musiqi festivalları', 'Təhrif olunmuş güclü ritmlər və möhtəşəm melodiyalar'],
  ['Ambient', 'İstirahət zonaları və qulaqcıqla dinləmə', 'Ritmsiz, xəyalpərəst və atmosferik səslənmə'],
];

const hekayeler = [
  { sekil: frhyme, ad: "Red Bull 64 Bars: F'RHYME prod. ALIGEE", metn: "F'Rhyme Red Bull 64 Bars çıxışında Bakının küçələrinə qayıdır.", link: '/maraqlar/musiqi/frhyme' },
  { sekil: samra, ad: 'Red Bull 64 Bars: SAMRA prod. ALIGEE', metn: 'Samranı “Miracle” ilə tanıyanlar üçün bu çıxış sürpriz ola bilər lakin “Göz” və “AZN”i...', link: '/maraqlar/musiqi/samra' },
  { sekil: turnItUp, ad: 'Red Bull Turn It Up Bakıda DJ səhnəsinə yeni hava qatdı', metn: '8 Fevral Bakıda ilk dəfə keçirilən Red Bull Turn It Up DJ layihəsi şəhərə fərqli bir hərəkətlilik qatdı...', link: '/maraqlar/musiqi/turn-it-up' },
  { sekil: trino, ad: "Red Bull 64 Bars: TRINO prod. AMAL'", metn: 'İKİNCİ OLMAMAQ: TRİNO-NUN RED BULL 64 BARS HEKAYƏSİ', link: '/maraqlar/musiqi/trino' },
  { sekil: proqram, ad: 'Musiqinin yaradılması üçün 7 proqram', metn: 'Səni evdə musiqinin hazırlanması və redaktə edilməsi üçün proqram maraqlandırır? Biz bunun üçün...' },
  { sekil: okaber, ad: 'Red Bull 64 Bars: OKABER prod. ALIGEE | TEGIN', metn: 'Azərbaycan repində öz dəsti-xətti ilə seçilən Okaber “Red Bull 64 Bars”-ın ilk sezonunu...', link: '/maraqlar/musiqi/okaber' },
  { sekil: noton, ad: "Red Bull 64 Bars: NOTON prod. AMAL'", metn: 'Milyonlarla dinlənilən mahnıların müəllifi, battle rap-in sərt səsi NOTON – Elvin Nəsirov Red Bull...', link: '/maraqlar/musiqi/noton' },
  { sekil: mental, ad: 'Musiqinin sənin mental gücünü inkişaf etdirə biləcək 6 yolu', metn: 'Musiqinin vəziyyətimizə necə müsbət təsir göstərdiyi məlumdur. Səsin şəfaverici gücünü...' },
  { sekil: djSec, ad: 'Red Bull Turn It Up Bakıda: Ən Güclü DJ-i Sən Seçirsən', metn: '8 fevralda Bakıda ilk dəfə DJ battle – ən parlaq istedadlar səhnədə.' },
];

function Sekil({ src, ad, muellif, dar }) {
  const ref = useRef(null);
  const [gorunur, setGorunur] = useState(false);

  useEffect(() => {
    const izle = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setGorunur(true);
        izle.disconnect();
      }
    });
    izle.observe(ref.current);
    return () => izle.disconnect();
  }, []);

  return (
    <figure ref={ref} className={`em-sekil ${dar ? 'dar' : ''} ${gorunur ? 'gorunur' : ''}`}>
      <div className="em-sekil-qutu">
        <img src={src} alt={ad} />
      </div>
      <figcaption>
        {ad}
        <span>{muellif}</span>
      </figcaption>
    </figure>
  );
}

function Instagram({ link }) {
  return (
    <div className="em-insta">
      <h4>Instagram post</h4>
      <a href={link} target="_blank" rel="noreferrer">
        <FaInstagram /> Burada aç: Instagram
      </a>
      <div className="em-insta-qutu">
        <span className="em-insta-ikon"><IoWarning /></span>
        <h5>Adblock aşkarlandı</h5>
        <p>Bu məzmunu görmək üçün adblock parametrlərini dəyişdirməlisi və ya söndürməlisiniz.</p>
        <button type="button">AdBlock-u söndürmüşəm</button>
      </div>
    </div>
  );
}

function Bolme({ no, children }) {
  return (
    <section className="em-bolme">
      <span className="em-no">{String(no).padStart(2, '0')}</span>
      <div className="em-metn">
        <h2 id={`bolme-${no}`}>{basliqlar[no - 1]}</h2>
        {children}
      </div>
    </section>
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
    <div className="em-pencere" onClick={bagla}>
      <div className="em-pencere-qutu" role="dialog" aria-label="Share this story" onClick={(e) => e.stopPropagation()}>
        <div className="em-pencere-bas">
          <h3>Share this story</h3>
          <button type="button" aria-label="Bağla" onClick={bagla}><FiX /></button>
        </div>
        <button type="button" className="em-paylas-setir" onClick={kopyala}>
          <span className="link"><FiLink /></span>
          {kopyalandi ? 'Keçid kopyalandı' : 'Keçidi kopyala'}
        </button>
        <a className="em-paylas-setir" href={`https://www.facebook.com/sharer/sharer.php?u=${link}`} target="_blank" rel="noreferrer">
          <span className="facebook"><FaFacebookF /></span>
          Facebook
        </a>
        <a className="em-paylas-setir" href={`https://www.reddit.com/submit?url=${link}`} target="_blank" rel="noreferrer">
          <span className="reddit"><FaRedditAlien /></span>
          Reddit
        </a>
        <a className="em-paylas-setir" href={`https://x.com/intent/tweet?url=${link}`} target="_blank" rel="noreferrer">
          <span className="x"><FaXTwitter /></span>
          X
        </a>
      </div>
    </div>
  );
}

function Elektronmusic() {
  const meqaleRef = useRef(null);
  const xettRef = useRef(null);
  const zolaqRef = useRef(null);
  const surusme = useRef(0);
  const siyahiRef = useRef(null);
  const cedvelRef = useRef(null);
  const cedvelXettRef = useRef(null);
  const [pencere, setPencere] = useState(false);
  const [basda, setBasda] = useState(true);
  const [sonda, setSonda] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Elektron musiqinin əsas janrları: House, Techno və EDM';
    return () => {
      document.title = 'Red Bull Energy Drink – Qanadlandırııır';
    };
  }, []);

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
  }, []);

  useEffect(() => {
    const dayan = () => cancelAnimationFrame(surusme.current);
    window.addEventListener('wheel', dayan, { passive: true });
    window.addEventListener('touchstart', dayan, { passive: true });
    return () => {
      dayan();
      window.removeEventListener('wheel', dayan);
      window.removeEventListener('touchstart', dayan);
    };
  }, []);

  const bolmeyeGet = (e, no) => {
    e.preventDefault();
    cancelAnimationFrame(surusme.current);
    const hedef = document.getElementById(`bolme-${no}`);
    const basla = window.scrollY;
    const yol = hedef.getBoundingClientRect().top;
    const muddet = Math.min(2200, 900 + Math.abs(yol) / 10);
    const vaxt = performance.now();

    const addim = (indi) => {
      const t = Math.min(1, Math.max(0, (indi - vaxt) / muddet));
      const yumsaq = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      window.scrollTo(0, basla + yol * yumsaq);
      if (t < 1) surusme.current = requestAnimationFrame(addim);
    };
    surusme.current = requestAnimationFrame(addim);
  };

  const cedvelSurus = () => {
    const c = cedvelRef.current;
    if (!c) return;
    const x = cedvelXettRef.current;
    const hisse = c.clientWidth / c.scrollWidth;
    const yer = x.parentElement.clientWidth;
    x.style.width = hisse < 1 ? `${hisse * 100}%` : '0';
    x.style.transform = `translateX(${(c.scrollLeft / c.scrollWidth) * yer}px)`;
  };

  useEffect(() => {
    cedvelSurus();
    window.addEventListener('resize', cedvelSurus);
    return () => window.removeEventListener('resize', cedvelSurus);
  }, []);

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
    <div className="em">
      <div className="em-zolaq" ref={zolaqRef}>
        <span ref={xettRef} />
      </div>

      <header className="em-hero">
        <picture>
          <source media="(max-width: 480px)" srcSet={djMobil} />
          <source media="(max-width: 768px)" srcSet={djTablet} />
          <source media="(max-width: 1024px)" srcSet={djLaptop} />
          <img src={dj} alt="" />
        </picture>
        <span className="em-hero-tag">MUSİQİ</span>
        <h1>House, techno, trance və daha artığı: Elektron musiqi janrlarına bələdçi</h1>
        <span className="em-hero-muellif">© Matthias Heschl/Red Bull Content Pool</span>
      </header>

      <article className="em-meqale" ref={meqaleRef}>
        <div className="em-giris">
          <p className="em-lead">
            House və techno-dan drum and bass və EDM-ə qədər elektron musiqi yarandığı gündən bəri
            yüzlərlə fərqli janra bölünüb. Bu bələdçidə elektron musiqi haqqında bilməli olduğun
            əsas məqamları topladıq.
          </p>
          <p className="em-yazan">Ed Cooper tərəfindən yazılıb</p>
          <p className="em-tarix">dəq. oxu · Published on 10.12.2026 · 14:53 UTC+4</p>

          <h2 className="em-meqam">Əsas məqamlar</h2>
          <ol className="em-siyahi">
            {basliqlar.map((b, i) => (
              <li key={b}>
                <a href={`#bolme-${i + 1}`} onClick={(e) => bolmeyeGet(e, i + 1)}>
                  <span>{i + 1}</span>
                  {b}
                </a>
              </li>
            ))}
          </ol>

          <p>
            Spotify-ın Every Noise at Once adlı janr xəritəsi fəaliyyətinin ən aktiv dövründə dünya
            musiqisini 5 000-dən çox kateqoriyaya ayırmışdı. Bu siyahıda Finlandiya trip-hopundan
            tutmuş, hətta “catstep” adlanan janra qədər hər şey var idi. Elektron musiqinin isə bu
            siyahıda böyük yer tutması təəccüblü deyil. Eyni zamanda, elektron musiqi dünyasının ən
            ətraflı xəritələrindən biri hesab olunan Ishkur’s Guide to Electronic Music 166 janr və
            alt janrı əhatə edir. Bu janrların hər biri müəyyən bir şəhərdə, klubda və ya ev
            studiyasında yaranıb, daha sonra dünyanın rəqs meydançalarına yayılıb.
          </p>
        </div>

        <Bolme no={1}>
          <Sekil src={klub} ad="Elektron musiqi" muellif="© Ian Witlen/Red Bull Content Pool" />
          <p>
            Elektron musiqi əsasən sintezatorlar, baraban maşınları, sampler-lər və kompüterlər kimi
            elektron alətlər vasitəsilə yaradılan musiqidir. Gitara və canlı zərb alətləri əvəzinə,
            burada elektron səslər əsas rol oynayır.
          </p>
          <p>
            Bu janr XX əsrin ortalarında eksperimental studiyalarda yaranıb, 1980-ci illərdə Çikaqo və
            Detroyt klublarında populyarlaşıb. O vaxtdan bəri isə daim yeni istiqamətlərə ayrılaraq
            inkişaf edib. Bu gün elektron musiqinin geniş spektri 120 BPM tempində səslənən house
            ritmlərindən tutmuş, 180 BPM-i keçən gabber və hardstyle ritmlərinə qədər uzanır.
          </p>
        </Bolme>

        <Bolme no={2}>
          <p>
            Elektron musiqinin əsas alt janrlarına EDM, house, techno, trance, drum and bass, dubstep,
            hardstyle və ambient daxildir. Hər birinin özünəməxsus tempi və səslənmə tərzi var. Tech
            house və UK garage kimi digər üslublar isə adətən bu janrlardan birinin və ya bir neçəsinin
            elementlərini birləşdirir.
          </p>
        </Bolme>

        <Bolme no={3}>
          <p>
            Əgər nə vaxtsa musiqi festivalının canlı yayımına baxmısansa və minlərlə insanın eyni anda
            ritmə uyğun tullanmasını görmüsənsə, deməli, EDM-in təsirinə şahid olmusan.
          </p>
          <p>
            EDM – Electronic Dance Music ifadəsinin qısaltmasıdır. Bu janr böyük festivallar üçün
            nəzərdə tutulan, güclü sintezator melodiyaları, pop vokalları və dinamik keçidlərlə müşayiət
            olunan musiqidir. Mahnılar adətən gərginliyin tədricən artması ilə başlayır və sonda
            izdihamı coşduran güclü ritmlə davam edir.
          </p>
          <p>
            EDM house və trance janrlarından çox təsirlənib, lakin böyük stadionlarda və festivallarda
            səslənməsi üçün daha enerjili formada təqdim olunur. Adətən tempi 126–130 BPM arasında
            dəyişir.
          </p>
          <p>
            Bu termin 2010-cu illərdə ABŞ-da geniş yayılmağa başladı. David Guetta, Swedish House Mafia
            və Avicii elektron rəqs musiqisini pop musiqi siyahılarının zirvəsinə daşıyan əsas
            ifaçılardan oldular.
          </p>
          <p>
            EDM-in ən çox səsləndiyi məkanlar Belçikadan Las-Veqasa qədər uzanan böyük musiqi
            festivallarının əsas səhnələridir. Burada DJ-lər on minlərlə insanın qarşısında, pirotexniki
            effektlər və rəngli konfeti yağışı altında çıxış edirlər.
          </p>
          <Sekil src={edm} ad="EDM yüksək enerjili musiqini səhnə quruluşu ilə birləşdirir" muellif="© Gabriela Barbieri/Red Bull Content Pool" />
          <p>Dinləməyə bu ifaçılardan başlaya bilərsən:</p>
          <ul>
            <li>Calvin Harris</li>
            <li>Martin Garrix</li>
            <li>Alesso</li>
          </ul>
          <p>
            Səhnə effektlərini bir kənara qoysaq, bu ifaçıların bir çox məşhur mahnılarının kökü 1980-ci
            illərin Çikaqo klublarına gedib çıxır. Gəlin, bunun necə başladığına nəzər salaq...
          </p>
        </Bolme>

        <Bolme no={4}>
          <p>
            House müasir elektron rəqs musiqisinin əsasını təşkil edən janrlardan biridir. Bu janr
            təxminən 120–125 BPM tempində sabit ritmə əsaslanır. Çox vaxt ona gospel üslubunda vokallar
            və piano melodiyaları da əlavə olunur. House musiqisinin insanları bir araya gətirən xüsusi
            enerjisi var.
          </p>
          <p>
            Bu janrın əsası 1980-ci illərin əvvəllərində Frankie Knuckles tərəfindən qoyulub. O,
            Çikaqoda yerləşən və janra adını verən Warehouse klubunda disko musiqisini baraban
            maşınlarının səsləri ilə birləşdirirdi.
          </p>
          <p>
            Daha sonra house musiqisi İbizaya və Londona yayıldı və populyarlığını qoruyub saxladı. 40
            ildən çox vaxt keçməsinə baxmayaraq, hələ də elektron musiqinin ən populyar janrlarından
            biridir. 2026-cı il IMS Electronic Music Business Report-a əsasən, onun alt janrı olan tech
            house artıq dörd ildir ki, Beatport-da ən çox satılan janr olaraq qalır.
          </p>
          <p>
            FISHER və Chris Lake tech house janrının aparıcı nümayəndələrindəndir. Adam Port-un “Move”
            mahnısının Spotify-da 370 milyondan çox dinlənməsi isə Afro house-un əsas musiqi axınına
            daxil olduğunu göstərir.
          </p>
          <p>
            Deep house-u da bu siyahıya əlavə etsək, house musiqisinin İbiza klublarından tutmuş yay
            festivallarının əsas səhnələrinə qədər nə qədər geniş yayıldığını görə bilərik.
          </p>
          <p>Bu üç ifaçını dinləməyi tövsiyə edirik:</p>
          <ul>
            <li>Kerri Chandler</li>
            <li>Honey Dijon</li>
            <li>Black Coffee</li>
          </ul>
          <Sekil src={fisher} ad="FISHER Red Bull Midsummer festivalında" muellif="© Matthias Heschl/Red Bull Content Pool" />
        </Bolme>

        <Bolme no={5}>
          <p>
            Techno house-un daha qaranlıq və sərt səslənən qardaşı hesab olunur. Təkrarlanan, güclü
            ritmlər və mexaniki səslər dinləyicini hipnotik atmosferə qərq edir. Bu janrın tempi adətən
            125–140 BPM arasında dəyişir.
          </p>
          <p>
            Techno 1980-ci illərin ortalarında Detroytda yaranıb. Belleville Three adı ilə tanınan üç
            məktəb dostu — Juan Atkins, Derrick May və Kevin Saunderson — Kraftwerk-in elektron pop
            musiqisindən və şəhərin avtomobil zavodlarından gələn mexaniki səslərdən ilhamlanaraq
            gələcəyin musiqisinə bənzəyən yeni bir üslub yaratdılar.
          </p>
          <p>
            Berlin divarının süqutundan sonra Almaniyanın paytaxtı techno musiqisini öz mədəniyyətinin
            bir hissəsinə çevirdi. Berghain kimi klublar isə bu janrın əsas məkanlarından birinə
            çevrildi.
          </p>
          <p>
            Bu gün Amelie Lens və Richie Hawtin techno səhnəsinin ən tanınmış adları arasındadır. Hard
            techno və minimal techno isə janrın ən məşhur alt istiqamətlərindəndir. Berlin xaricində
            techno dinləmək istəyirsənsə, böyük festivalların ən qaranlıq səhnələrinə üz tut.
          </p>
          <p><strong>Bu ifaçılara qulaq as:</strong></p>
          <ul>
            <li>Jeff Mills</li>
            <li>Charlotte de Witte</li>
            <li>Ben Klock</li>
          </ul>
          <Instagram link="https://www.instagram.com/p/DgNGUt6oj9V" />
          <p>
            Almaniya yalnız techno musiqisini mənimsəməklə kifayətlənmədi. 1990-cı illərin əvvəllərində
            yerli prodüserlər bu musiqiyə daha güclü melodiyalar və emosional keçidlər əlavə etməyə
            başladılar. Nəticədə trance janrı yarandı.
          </p>
        </Bolme>

        <Bolme no={6}>
          <p>
            Trance techno-nun daha emosional tərəfini əks etdirir. Güclü melodiyalar, yüksələn
            sintezator səsləri və uzun musiqi keçidləri bu janrın əsas xüsusiyyətləridir. Adətən
            130–140 BPM tempində səslənən trance musiqisində gərginlik tədricən artır, sonra isə
            emosional və enerjili ritmlə zirvəyə çatır.
          </p>
          <p>
            Almaniyada yaranan bu janr daha sonra İbizada və Niderlandda geniş populyarlıq qazandı.
            Armin van Buuren və Tiësto isə trance musiqisinin ən tanınmış ifaçılarına çevrildilər.
          </p>
          <p>
            Van Buuren-in 2001-ci ildən yayımlanan həftəlik radio proqramı A State of Trance bu gün
            beynəlxalq festival brendinə də çevrilib.
          </p>
          <p>
            Daha fərqli səslənmə axtarırsansa, psytrance janrına nəzər sala bilərsən. Burada güclü
            emosional melodiyalar əvəzinə, psixodelik səslər və dalğavari bas ritmləri ön plana çıxır.
            Psytrance xüsusilə Niderlandda və İbizada keçirilən böyük festivallarda sevilir.
          </p>
          <p><strong>Dinləmək üçün bir neçə ifaçı:</strong></p>
          <ul>
            <li>Paul van Dyk</li>
            <li>Above &amp; Beyond</li>
            <li>Ferry Corsten</li>
          </ul>
          <Instagram link="https://www.instagram.com/p/Df1KkEVgjQM" />
          <p>
            Böyük Britaniyada isə elektron musiqi həvəskarları tamamilə fərqli istiqamətdə inkişaf
            edirdilər. Onlar breakbeat ritmlərini sürətləndirərək musiqiyə daha dinamik və həyəcanlı
            səslənmə qazandırırdılar.
          </p>
        </Bolme>

        <Bolme no={7}>
          <p>
            Drum and bass təxminən 170–175 BPM tempində səslənən sürətli və enerjili musiqi janrıdır.
            Sürətli, parçalanmış ritmlər dərin və axıcı bas səsləri ilə birləşərək dinləyicinin bütün
            bədənində hiss olunan güclü atmosfer yaradır.
          </p>
          <p>
            Bu janr 1990-cı illərin əvvəllərində Böyük Britaniyanın jungle musiqi səhnəsindən yaranıb.
            London və Bristol isə onun əsas mərkəzləri olub.
          </p>
          <p>
            Goldie bu janrın ilk inkişaf etdiricilərindən biri hesab olunur. Bu gün isə Chase &amp;
            Status və Nia Archives drum and bass musiqisini təmsil edən əsas adlardandır.
          </p>
          <p>
            Daha sakit səslənmə axtarırsansa, liquid drum and bass janrını sınaya bilərsən. Bu üslub
            daha yumşaq və melodik səslənir.
          </p>
          <p>
            Böyük Britaniya hələ də bu janrın əsas mərkəzidir. Hospital Records-un təşkil etdiyi
            Hospitality gecələri ölkənin müxtəlif klublarında və Boomtown kimi festivallarda böyük
            auditoriya toplayır.
          </p>
          <p>Başlamaq üçün bu üç ifaçını dinləyə bilərsən:</p>
          <ul>
            <li>Andy C</li>
            <li>Sub Focus</li>
            <li>Pendulum</li>
          </ul>
          <Sekil src={goldie} ad="Goldie-nin Londonda çıxışı." muellif="© Naki" dar />
        </Bolme>

        <Bolme no={8}>
          <p>
            Dubstep təxminən 140 BPM tempində səslənir. Lakin yarımtemp ritmlər musiqinin daha yavaş
            hiss olunmasına səbəb olur. Bu da güclü, titrəyən və gurultulu bas səsləri üçün geniş imkan
            yaradır.
          </p>
          <p>
            Dubstep 2000-ci illərin əvvəllərində Cənubi Londonda Skream və Benga kimi ifaçıların
            iştirakı ilə yaranıb. O dövrdə bu musiqi səhnəsinin əsas məkanları Shoreditch-də yerləşən
            Plastic People klubu, FWD&gt;&gt; gecələri və Brixtonda keçirilən DMZ tədbirləri idi.
          </p>
          <p>
            Prodüserlər yeni musiqilərini güclü səs sistemlərində sınaqdan keçirərək hansı ritmlərin
            rəqs meydançasını daha çox silkələdiyini yoxlayırdılar.
          </p>
          <p>
            Daha sonra Skrillex dubstep-in daha sərt səslənən “brostep” alt janrını ABŞ-da
            populyarlaşdırdı və bu üslub böyük festivalların ayrılmaz hissəsinə çevrildi.
          </p>
          <p>
            Bu gün dubstep-in ən güclü səsləndiyi məkanlar bas musiqisinə həsr olunmuş festivallardır.
            Evdə də bu enerjini hiss etmək istəyirsənsə, bu üç ifaçını dinlə:
          </p>
          <ul>
            <li>Mala</li>
            <li>Rusko</li>
            <li>Excision</li>
          </ul>
          <p>
            Dubstep bir neçə il əvvəl London musiqi səhnəsində populyar olan başqa bir janra da çox şey
            borcludur...
          </p>
        </Bolme>

        <Bolme no={9}>
          <p>
            UK garage təxminən 130–135 BPM tempində səslənən ritmik və oynaq elektron musiqi janrıdır.
            Burada ikiaddımlı ritmlər R&amp;B vokallarının parçalanmış nümunələri ilə birləşir.
          </p>
          <p>
            Bu janr London DJ-lərinin Nyu-York və Nyu-Cersidə yaranan soul üslublu garage house
            musiqisini daha sürətli tempdə təqdim etməsi ilə formalaşıb. İlk vaxtlar əsasən bazar günü
            günortadan sonra keçirilən musiqi tədbirlərində səslənirdi.
          </p>
          <p>
            1990-cı illərin sonlarına doğru UK garage London klublarına və pirat radio stansiyalarına
            hakim olmağa başladı. Craig David və So Solid Crew isə bu janrı musiqi hit-paradlarına
            daşıdılar.
          </p>
          <p>
            Bu gün Sammy Virji və Interplanetary Criminal UK garage janrının yenidən populyarlaşmasına
            töhfə verən əsas ifaçılardandır. Ən yaxşı geyimini seç və Londonun gündüz keçirilən musiqi
            tədbirlərindən birinə yollan!
          </p>
          <p>Və nəhayət, gecə bitib musiqi səsləri sakitləşəndə dinləmək üçün xüsusi bir janr var.</p>
          <Instagram link="https://www.instagram.com/p/De7cQXLRych" />
        </Bolme>

        <Bolme no={10}>
          <p>
            Ambient rəqs ritmlərindən imtina edərək diqqəti sakit və xəyalpərəst səslənmələrə yönəldir.
            Bu musiqi rəqs etməkdən daha çox, sadəcə dinləmək və atmosferə qərq olmaq üçün nəzərdə
            tutulub.
          </p>
          <p>
            Ambient terminini 1970-ci illərin sonlarında Brian Eno yaradıb. Onun 1978-ci ildə yayımlanan
            Ambient 1: Music for Airports albomu hava limanlarının gözləmə zallarında səyahətçiləri
            sakitləşdirmək məqsədilə hazırlanmışdı. Bu albom sonrakı ambient musiqilərinin
            formalaşmasına böyük təsir göstərdi.
          </p>
          <p>
            Daha sonra Aphex Twin bu səslənməni 1990-cı illərin rave mədəniyyətinin istirahət zonalarına
            gətirdi. Beləcə, yorğun rəqqaslar DJ setləri arasında dincəlmək üçün daha sakit musiqi
            dinləyə bildilər.
          </p>
          <p>Uzun və enerjili bir gecədən sonra ambient musiqisi dinlə. Qulaqların sənə təşəkkür edəcək.</p>
          <ul>
            <li>The Orb</li>
            <li>Biosphere</li>
            <li>Jon Hopkins</li>
          </ul>
        </Bolme>

        <Bolme no={11}>
          <p>Techno və trance arasındakı əsas fərq melodiyadadır.</p>
          <p>
            Techno əsasən ritmə söykənir. Təkrarlanan, güclü beat-lər və minimal melodiyalar qaranlıq,
            hipnotik atmosfer yaradır. Bu ritmlər insanları saatlarla rəqs meydançasında saxlaya bilir.
          </p>
          <p>
            Trance isə melodiyanı ön plana çıxarır. Yüksələn sintezator səsləri və uzun musiqi keçidləri
            tədricən emosional zirvəyə çataraq enerjili ritmlə davam edir.
          </p>
          <p>
            Hər iki janrın tempi adətən 125–140 BPM arasında dəyişir. Lakin onların yaranma tarixləri
            fərqlidir: techno 1980-ci illərin ortalarında Detroytda yaranıb və daha sonra Berlində geniş
            yayılıb. Trance isə 1990-cı illərin əvvəllərində Almaniyada formalaşıb, ardınca İbiza və
            Niderlandda populyarlaşıb.
          </p>
          <p>
            Fərqi özün hiss etmək üçün əvvəlcə Charlotte de Witte-nin, sonra isə Armin van Buuren-in DJ
            setinə qulaq as. Aradakı fərqi cəmi bir dəqiqəyə anlayacaqsan.
          </p>
        </Bolme>

        <Bolme no={12}>
          <p>
            Elektron musiqi əsasən sintezatorlar, baraban maşınları, sampler-lər və kompüter proqramları
            vasitəsilə yaradılır. Ənənəvi akustik alətlərdən fərqli olaraq, bu alətlər elektron səslər
            yaratmağa və onları dəyişdirməyə imkan verir.
          </p>
          <p>
            Sintezatorlar sıfırdan yeni səslər yaradır. Roland TR-808 və TR-909 kimi baraban maşınları
            isə onilliklərdir house və techno musiqisinin əsasını təşkil edən güclü ritmləri təmin edir.
          </p>
          <p>
            Bu gün əksər musiqi parçaları Ableton Live kimi proqramlardan istifadə etməklə kompüterlərdə
            hazırlanır.
          </p>
          <Sekil src={midsummer} ad="Red Bull Midsummer 2026" muellif="© Ryan Dinham/Red Bull Content Pool" />
        </Bolme>

        <Bolme no={13}>
          <p>
            House elektron musiqinin ən populyar janrı hesab olunur. Onun alt janrı olan tech house isə
            hazırda ən çox diqqət çəkən istiqamətlərdən biridir.
          </p>
          <p>
            2026-cı il IMS Electronic Music Business Report-a əsasən, tech house bir neçə ildir
            Beatport-da ən çox satılan janr mövqeyini qoruyur.
          </p>
          <p>
            Bu janr klassik house musiqisinin enerjili və oynaq ritmlərini techno-nun daha güclü
            zərbələri və dərin bas səsləri ilə birləşdirir. Məhz buna görə FISHER, Chris Lake və Mau P
            kimi ifaçılar həm kiçik klublarda, həm də böyük festivalların səhnələrində minlərlə insanı
            bir araya gətirə bilirlər.
          </p>
          <p>
            Spotify-da da oxşar mənzərə müşahidə olunur. 2025-ci ildə Almaniyada elektron musiqi
            dinləyicilərinin aylıq ümumi sayı 604 milyona çatıb. Eyni zamanda, Afro house da əsas musiqi
            axınında özünə yer tapıb.
          </p>
          <p>
            Adam Port-un “Move” mahnısı yayımlandıqdan bir neçə ay sonra Spotify-da 370 milyondan çox
            dinlənmə toplayıb. Platformanın rəqs musiqisi üzrə redaktorları da Afro house elementlərinin
            pop və elektron musiqi istehsalında getdikcə daha çox istifadə olunduğunu qeyd edirlər.
          </p>
        </Bolme>

        <Bolme no={14}>
          <p>
            Elektron musiqi pop və rok musiqisindəki bənd-nəqarət quruluşundan fərqlənir. Burada musiqi
            parçaları adətən tədricən inkişaf edən ritmlər üzərində qurulur. Uzun keçidlərdən sonra əsas
            ritm güclü şəkildə geri qayıdaraq drop hissəsini yaradır.
          </p>
          <p>
            Bu mahnılar əsasən DJ-lər üçün hazırlanır. Buna görə də onların giriş və çıxış hissələri
            növbəti mahnıya rahat keçid etmək üçün daha sadə və ritmik olur.
          </p>
          <div className="em-cedvel">
            <div className="em-cedvel-sur" ref={cedvelRef} onScroll={cedvelSurus}>
              <table>
                <thead>
                  <tr>
                    <th>Genre</th>
                    <th>Known for</th>
                    <th>How it sounds</th>
                  </tr>
                </thead>
                <tbody>
                  {janrlar.map((j) => (
                    <tr key={j[0]}>
                      <td>{j[0]}</td>
                      <td>{j[1]}</td>
                      <td>{j[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="em-cedvel-xett"><span ref={cedvelXettRef} /></div>
          </div>
        </Bolme>
      </article>

      <div className="em-alt">
        <button type="button" className="em-btn" onClick={() => setPencere(true)}>
          Paylaş <FaShareAlt />
        </button>
        <NavLink to="/maraqlar/musiqi" className="em-btn" onClick={() => window.scrollTo(0, 0)}>Musiqi</NavLink>
      </div>

      <section className="em-magaza">
        <div>
          <h2>Shop the Collection</h2>
          <a href="https://www.redbullshop.com" target="_blank" rel="noreferrer" className="em-magaza-btn"><FiExternalLink /> Go to Shop</a>
        </div>
        <div className="em-mehsul">
          <img src={stekan} alt="Red Bull Glass" />
          <h3>Red Bull Glass</h3>
          <a href="https://www.redbullshop.com" target="_blank" rel="noreferrer" className="em-btn"><FiShoppingCart /> Buy Now</a>
        </div>
      </section>

      <section className="em-hekayeler">
        <h2>Most popular stories</h2>
        <div className="em-karusel">
          <div className="em-kartlar" ref={siyahiRef} onScroll={oxlar}>
            {hekayeler.map((h) => {
              const ic = (
                <>
                  <div className="em-kart-sekil">
                    <img src={h.sekil} alt="" />
                  </div>
                  <div className="em-kart-metn">
                    <h3>{h.ad}</h3>
                    <p>{h.metn}</p>
                    <div>
                      <b>MUSİQİ</b>
                      <span>dəq. oxu</span>
                    </div>
                  </div>
                </>
              );
              if (h.link) return <NavLink to={h.link} className="em-kart" key={h.ad}>{ic}</NavLink>;
              return <div className="em-kart" key={h.ad}>{ic}</div>;
            })}
          </div>
          <button type="button" aria-label="Əvvəlki" className={basda ? 'em-ox sol gizli' : 'em-ox sol'} onClick={() => surusdur(-1)}>
            <FiChevronLeft />
          </button>
          <button type="button" aria-label="Növbəti" className={sonda ? 'em-ox sag gizli' : 'em-ox sag'} onClick={() => surusdur(1)}>
            <FiChevronRight />
          </button>
        </div>
      </section>

      {pencere && <Paylas bagla={() => setPencere(false)} />}
    </div>
  );
}

export default Elektronmusic;
