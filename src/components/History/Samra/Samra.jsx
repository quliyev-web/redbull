import React, { useEffect, useRef } from 'react';
import { Son, VideoKart, Zolaq } from '../Bars/Bars';
import '../Frhyme/Frhyme.css';
import banner from '../../Images/samra-banner.jpg';
import foto from '../../Images/samra-foto.jpg';
import poster from '../../Images/bars-samra.jpg';
import video from '../../Videos/bars-samra.mp4';

const sozler = [];

function Samra() {
  const meqaleRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "Red Bull 64 Bars: SAMRA prod. ALIGEE";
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
          <h1>Red Bull 64 Bars: SAMRA prod. ALIGEE</h1>
          <p>Samranı “Miracle” ilə tanıyanlar üçün bu çıxış sürpriz ola bilər lakin “Göz” və “AZN”i dinləyənlər isə onun bu üslubuna artıq bələddirlər.</p>
          <div className="epizod-yazan">
            <p>Red Bull tərəfindən yazılıb</p>
            <p>dəq. oxu · Published on 16.09.2026 · 20:49 UTC+4</p>
          </div>
        </div>
      </header>

      <article className="bars-meqale" ref={meqaleRef}>
        <p className="epizod-lead">
          Red Bull 64 Bars layihəsinin yeni epizodunda Samra mikrofon qarşısına keçir və 64 sətir
          boyunca dinləyicini öz dünyasına aparır. Bu dünyada özünəinam da var, zarafat da, meydan
          oxumaq da.
        </p>
        <VideoKart sekil={poster} video={video} ad="Red Bull 64 Bars: SAMRA prod. ALIGEE" />

        <h2>Samranın musiqisində yeni səhifə</h2>
        <p>
          2016-cı ildə Azərbaycanı “Eurovision”da təmsil edən Səmra Rəhimlinin musiqi yolu
          “Miracle” ilə məhdudlaşmır. “Armas”, “Göz”, “AZN” və ingilisdilli “Tamagotchi” onun
          müxtəlif səslərə və ifadə formalarına marağını göstərir. Red Bull 64 Bars bu
          axtarışların davamını dinləmək üçün fürsətdir.
        </p>
        <p>
          Bu dəfə Samranı studiyada, bütün diqqətin ifaya yönəldiyi bir formatda görürük. Səsi gah
          sərtləşir, gah sözlərin arasından istehza duyulur. Harada pauza verdiyi, hansı ifadəni
          qabartdığı, ritmə necə qoşulduğu mətn qədər maraq doğurur.
        </p>

        <h2>Nəqarət yoxdur, söz isə çoxdur</h2>
        <p>
          Red Bull 64 Bars formatında ifaçı bir bit üzərində 64 sətirlik rep təqdim edir. Burada
          ifanın axını xüsusilə vacibdir. Dinləyicini sona qədər aparmaq mətnin və onu səsləndirən
          ifaçının üzərinə düşür.
        </p>
        <p>
          Samra bu çıxışda iddialı danışır, sözlə oynayır və arada dinləyiciyə sataşır. “Bu qız
          hot deyil, bu qız bildiyin qaynar” kimi sətirlər mətnin əhvalını dərhal çatdırır.
          Buradakı yumor da, özünəinam da gündəlik danışıq dilindən gəlir və ifaya sərbəstlik
          verir.
        </p>
        <p>
          Mətnin istinadları da müxtəlifdir. Dəb və texnologiya ilə bağlı ifadələrin ardınca
          “Kəlmələr körpüdür şərqdən qərbə” misrası gəlir, son sətirdə isə dəmirqapı Dərbənd
          xatırlanır. Samra bunları eyni ifada birləşdirərək dinləyiciyə həm asan yadda qalan
          ifadələr, həm də üzərində dayanmağa dəyən misralar təqdim edir.
        </p>

        <h2>Mikrofon qarşısında qadın</h2>

        <figure className="epizod-foto">
          <img src={foto} alt="" />
          <figcaption>Samra</figcaption>
          <span>© Red Bull</span>
        </figure>

        <p>
          Samranın layihədə iştirakı qadınların rep səhnəsində daha çox görünməsi baxımından da
          dəyərlidir. Qadın ifaçıların öz hekayələrini danışması, istədikləri mövzuya toxunması və
          üslublarını sərbəst seçməsi repə fərqli baxışlar gətirir. Onların belə platformalarda
          yer alması həm dinləyicinin tanış olduğu səslərin dairəsini genişləndirir, həm də yeni
          ifaçılar üçün cəsarətləndirici nümunə yaradır.
        </p>
        <p>
          Red Bull 64 Bars bu baxımdan sənətçi ilə auditoriya arasında mühüm görüş yeridir. Red
          Bull Samraya bu formatda yer verməklə onun rep ifasını geniş auditoriyaya təqdim edir və
          qadın ifaçıların da janr daxilində öz sözünü deməsi üçün görünən bir məkan yaradır. Repə
          maraq göstərən gənc bir qız üçün Samranı burada izləmək “mən də bacararam” düşüncəsinə
          təkan verə bilər.
        </p>
        <p>
          Samranın musiqisini əvvəldən izləyənlər bu çıxışda tanış cizgilər tapacaqlar. Onu ilk
          dəfə dinləyənlər isə haqqında öz fikirlərini formalaşdırmaq üçün 64 sətirə qulaq asa
          bilərlər.
        </p>
        <p>Samranın Red Bull 64 Bars çıxışını izləyin.</p>

        <h2>Sözlər</h2>
        {sozler.map((setir, i) => <p key={i}>{setir}</p>)}
      </article>

      <Son cixar="/maraqlar/musiqi/samra" />
    </div>
  );
}

export default Samra;
