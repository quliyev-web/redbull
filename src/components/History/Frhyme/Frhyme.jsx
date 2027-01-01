import React, { useEffect, useRef } from 'react';
import { Banka, Son, VideoKart, Zolaq } from '../Bars/Bars';
import './Frhyme.css';
import banner from '../../Images/frhyme-banner.jpg';
import poster from '../../Images/bars-frhyme.jpg';
import video from '../../Videos/bars-frhyme.mp4';

const sozlerEvvel = [];

const sozlerSonra = [];

function Frhyme() {
  const meqaleRef = useRef(null);
  const sozRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "Red Bull 64 Bars: F'RHYME prod. ALIGEE";
    return () => {
      document.title = 'Red Bull Energy Drink – Qanadlandırııır';
    };
  }, []);

  return (
    <div className="bars epizod">
      <Zolaq meqale={meqaleRef} />

      <header className="epizod-hero">
        <div className="epizod-sekil">
          <img src={banner} alt="" />
          <span>© Red Bull</span>
        </div>
        <div className="epizod-metn">
          <span className="epizod-tag">MUSİQİ</span>
          <h1>Red Bull 64 Bars: F'RHYME prod. ALIGEE</h1>
          <p>F'Rhyme Red Bull 64 Bars çıxışında Bakının küçələrinə qayıdır.</p>
          <div className="epizod-yazan">
            <p>Red Bull tərəfindən yazılıb</p>
            <p>dəq. oxu · Published on 27.11.2026 · 18:51 UTC+4</p>
          </div>
        </div>
      </header>

      <article className="bars-meqale" ref={meqaleRef}>
        <nav className="epizod-menyu">
          <h4>Əsas məqamlar</h4>
          <button type="button" onClick={() => sozRef.current.scrollIntoView({ behavior: 'smooth' })}>
            <span>1</span> Sözlər
          </button>
        </nav>

        <p className="epizod-lead">
          Azərbaycanlı reper F'Rhyme Bakının küçələrində qoyduğu izlərdən danışır. Red Bull 64
          Bars üçün yazdığı 64 misrada on bir il əvvəl repə necə gəldiyini xatırlayır və indi
          şəhərdə gördüklərini iti istehza ilə dilə gətirir. Bir vaxtlar içində böyüdüyü Bakı ilə
          bu gün üz tutduğu Bakı həmin çıxışda qarşılaşır.
        </p>
        <VideoKart sekil={poster} video={video} ad="Red Bull 64 Bars: F'RHYME prod. ALIGEE" vaxt="4 dəq." />

        <h2>Repdə öz səsini tapmaq</h2>
        <p>
          Sürətli oxuyan reper ilk misradan diqqəti çəkə bilər. Gözlənilməz bir qafiyə isə yadında
          qalır və səni həmin parçaya yenidən qaytarır. Sənətçinin öz səsini bir neçə misradan
          sonra tanıyırsan. Sözləri necə seçməsi, cümləni harada kəsməsi və fikri hansı anda
          tamamlaması ifanın kimə məxsus olduğunu ələ verir.
        </p>
        <p>
          F'Rhyme bəzən sözləri ritmin ardınca aparır, bəzən də vurğunu elə dəyişir ki, ritmi
          sanki sözlər idarə edir. Misranın ortasında səsləşən iki söz fikrin ağırlığını həmin
          yerə çəkə bilir. Beləcə, qafiyənin harada qurulması misranın ovqatına da təsir edir.
        </p>
        <p>
          İlk dəfə dinləyəndə qulağına bir qafiyə ilişir. Həmin yerə qayıdanda isə əvvəldən
          eşitdiyin sözlər arasında yeni bir məna bağı tapırsan. Bəzən ilk dəfə adi gələn bir söz
          əsl ağırlığını bir neçə misra sonra qazanır. Həmin vaxt başa düşürsən ki, reper ipucunu
          əvvəldən verib.
        </p>

        <h2>Bakı küçələri və etiraz repi</h2>
        <p>
          F'Rhyme bu çıxışda səsləndirdiyi fikirləri etiraz repinə aid edir. Şəhərə dair
          müşahidələrini gah üstüörtülü eyhamla çatdırır, gah da tanış bir mənzərəni sərt bir
          bənzətmə ilə dəyişir. İstehza da həmin yerdə işə düşür. Dinləyici bənzətmənin nəyi
          nəzərdə tutduğunu anlayanda etirazın hara yönəldiyini də özü müəyyənləşdirir.
        </p>
        <p>
          Əsl adı Fikrət Tağıyev olan reper iki min birinci ildə Bakıda doğulub. Hələ yeniyetmə
          ikən, iki min on beşinci ildə musiqi ilə məşğul olmağa başlayıb. O, Azərbaycan Dövlət
          Mədəniyyət və İncəsənət Universitetində kinoşünaslıq üzrə təhsil alıb.
        </p>
        <p>
          Filmdə işıq baxışını bir nöqtəyə çəkir, montaj isə bir anda qarşında başqa mənzərə açır.
          Repdə bəzən bu işi bircə söz görür. Reper onu elə yerdə deyir ki, bir an əvvəl təsəvvür
          etdiyin mənzərə dəyişir. F'Rhyme şəhərdən danışanda bir obrazın qəfildən başqası ilə
          əvəzlənməsi kino montajını xatırladır. Aradakı əlaqəni dinləyici özü qurur.
        </p>

        <h2>MUTANT və yeni səslənmə axtarışı</h2>
        <p>
          Sənətçi öz səsini tapandan sonra da onun imkanlarını sınaya bilər. Bir parçada sözləri
          ritmə sıx yerləşdirər, o birində nəfəsə daha çox yer ayırar. F'Rhyme bu axtarışa albom
          və miksteyp üçün seçdiyi adlarda da yer verib.
        </p>
        <p>
          İki min on səkkizinci ildə F'Rhyme 140 Vibes musiqi birliyinin yaradılmasında iştirak
          edib. Bu, onun müstəqil musiqi səhnəsində formalaşdığı illərin mühüm hadisələrindən biri
          olub. İki min iyirmi ikinci ildə 17 parçadan ibarət «MUTANT» albomu çıxıb. Növbəti il
          albomun adındakı fikri davam etdirən «Mutasiya Davam Edir» adlı miksteyp işıq üzü görüb.
        </p>
        <p>
          «MUTANT» adı dəyişmiş bir varlığın obrazını yada salır. «Mutasiya Davam Edir» ifadəsi
          isə diqqəti dəyişmənin özünə çəkir. Birinci ad göz önündə bir obraz yaradır, ikincisi
          həmin obrazın hələ dəyişməkdə olduğunu deyir. İki buraxılış arasında əlaqə mahnıları
          dinləməzdən əvvəl, elə adlarından başlayır.
        </p>
        <p>
          Albomdakı «Xzibit Haralıdır» və «Biggie Haralıdır 2» adları dil oyununa başqa bir
          nümunədir. Amerika repindən tanış iki ad Azərbaycan dilində verilən gündəlik bir sualın
          içinə düşür. «Haralıdır» sözü həmin istinadları elə bir tona gətirir ki, sanki bu sual
          Bakı küçəsində söhbət əsnasında verilib.
        </p>

        <h2>Red Bull 64 Bars mikrofonunda on bir ilin izi</h2>
        <p>
          F'Rhyme Bakıda musiqiyə başladığı il reper David Dallas və Red Bull studiyası Yeni
          Zelandiyanın Oklend şəhərində 64 Bars layihəsini yaratdılar. Dallası reperlərin radio
          efirində yeni misralar oxuması ilhamlandırmışdı. Sonralar o, layihənin Tokioda
          başlamasına da kömək etdi. Artıq bir neçə buraxılışdır ki, layihə Azərbaycan dilində də
          səslənir.
        </p>
        <p>
          Bu buraxılışda F'Rhyme elə həmin ilə, Bakıda repə başladığı günlərə qayıdır. On bir
          illik yolunu 64 misraya sığdıran reper şəhərin küçələrində qoyduğu izlərdən danışır. Bir
          neçə obrazla musiqidə özünə necə yer açdığını və o illərdən bu günə nə daşıdığını hiss
          etdirir.
        </p>
        <p>
          Red Bull 64 Bars üçün bir ritm, bir mikrofon və 64 misra kifayətdir. Nəqarətsiz ifanın
          gedişini misraların ardıcıllığı müəyyən edir. Bir misra fikri yarımçıq saxlayıb ötürə, o
          biri onu gözlənilməz bir yerdən götürüb davam etdirə bilər. Mətnə kağız üzərində baxanda
          bu keçidi cümlənin gedişində görürsən. Dinləyəndə isə onu bəzən növbəti sözdən əvvəl
          gələn qısa fasilə xəbər verir.
        </p>
        <p>
          Bu quruluşda nəfəsin də işi var. Reper uzun bir fikri bir nəfəsə aparanda misralar vahid
          cümlə kimi eşidilə bilir. Qısa dayananda isə bir sözə ayrıca ağırlıq düşür. Sözün kağız
          üzərindəki yeri ilə ifadə tutduğu yer arasındakı fərq belə məqamlarda üzə çıxır.
        </p>

        <h2>Misraları qulağa mismarlamaq</h2>
        <p>
          Çıxışın ən yaddaqalan obrazlarından biri bir mismardan yaranır. F'Rhyme misraları yazıb
          imzalamaqdan, sonra onları dinləyicinin qulağına mismarlamaqdan danışır. Söz yazmaq bu
          bənzətmədə əllə görülən işə çevrilir. İmza misranın kimdən gəldiyini bildirir. Mismar
          onun harada qalacağını göstərir.
        </p>
        <p>
          Küçədə iz qoymaqdan danışan reper burada izin yerini dəyişir. Şəhərin onda buraxdığı iz
          misraya keçir. Misra isə ifa bitəndən sonra dinləyicinin yaddaşında qala bilir. Çıxışın
          əvvəlində Bakı küçələrinə qayıdan hekayə sonda belə bir sual doğurur. Bütün ifa başa
          çatanda sənə hansı misra qalacaq?
        </p>

        <div className="epizod-bolme" ref={sozRef}>
          <span>01</span>
          <h2>Sözlər</h2>
        </div>
        {sozlerEvvel.map((setir, i) => <p key={i}>{setir}</p>)}
        <Banka />
        {sozlerSonra.map((setir, i) => <p key={i}>{setir}</p>)}
      </article>

      <Son cixar="/maraqlar/musiqi/frhyme" />
    </div>
  );
}

export default Frhyme;
