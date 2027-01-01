import React, { useEffect, useRef } from 'react';
import { Banka, Son, VideoKart, Zolaq } from '../Bars/Bars';
import '../Frhyme/Frhyme.css';
import banner from '../../Images/noton-banner.jpg';
import foto from '../../Images/noton-foto.jpg';
import poster from '../../Images/bars-noton.jpg';
import video from '../../Videos/bars-noton.mp4';

const sozlerEvvel = [];

const sozlerSonra = [];

function Noton() {
  const meqaleRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "Red Bull 64 Bars: NOTON prod. AMAL'";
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
          <h1>Red Bull 64 Bars: NOTON prod. AMAL'</h1>
          <p>Milyonlarla dinlənilən mahnıların müəllifi, battle rap-in sərt səsi NOTON – Elvin Nəsirov Red Bull 64 Bars-da!</p>
          <div className="epizod-yazan">
            <p>Red Bull tərəfindən yazılıb</p>
            <p>dəq. oxu · Published on 21.10.2026 · 20:50 UTC+4</p>
          </div>
        </div>
      </header>

      <article className="bars-meqale" ref={meqaleRef}>
        <VideoKart sekil={poster} video={video} ad="Red Bull 64 Bars: NOTON prod. AMAL'" />
        <p>
          Azərbaycan repində trendlər və nəsillər dəyişir. NOTON isə bu dəyişikliklərin içində
          müxtəlif rollarda görünməyi bacaran adlardan biridir: reper, müəllif, prodüser, menecer
          və battle rap-dən gələn MC.
        </p>
        <p>
          Əsl adı <strong>Elvin Nəsirov</strong> olan NOTON-un replə tanışlığı Hüseyn Dərya, Elşad
          Xose, Ceza və Sagopa Kajmeri dinləməklə başlayıb. Özünün dediyinə görə, H.O.S.T. onda
          rep yazmaq istəyinin yaranmasına ciddi təsir göstərib. İlk səs yazısını isə 2011-ci ildə
          edib.
        </p>
        <p><strong>Məqsəd: Repi daha böyük auditoriyaya çatdırmaq</strong></p>
        <p>
          Aslixanla birgə “Boş Şeylərdir”, eləcə də “Rəqs Edək”, “Bağışla, Allah”, “Yalnız
          Biriyəm” kimi solo treklər NOTON-un yaradıcılığının müxtəlif tərəflərini göstərir.
        </p>
        <p>
          Amma onun musiqidəki izi yalnız mikrofon qarşısında görünmür. Ayaz Babayevin geniş
          auditoriyaya çatan “Ay Tənli Qadın”, “Sən Mənlə” və “Qara Gözlər” mahnılarının söz və
          musiqisinin arxasında da Noton M Kalibre imzası dayanır.
        </p>
        <p>NOTON-un Azərbaycan repinə yanaşmasını isə öz sözləri daha yaxşı ifadə edir:</p>

        <blockquote className="epizod-sitat">
          <svg viewBox="0 0 62 45" fill="currentColor"><path d="M2 0h22v20c0 15-8 23-22 25v-9c6-2 9-6 9-13H2zM38 0h22v20c0 15-8 23-22 25v-9c6-2 9-6 9-13h-9z" /></svg>
          <p>Məqsədimiz böyük auditoriyaya çıxmaq və bu musiqini sevdirmək idi</p>
          <cite>NOTON</cite>
        </blockquote>

        <p>
          O, eyni zamanda bu gün Azərbaycan repinin inkişafı ilə bağlı məsuliyyətin onların
          çiyinlərinə düşdüyünü də vurğulayıb.
        </p>
        <p>
          Yəni məqsəd yalnız şəxsi karyeranı böyütmək deyil – repi öz auditoriyasının
          sərhədlərindən çıxarmaq və daha çox insana çatdırmaqdır.
        </p>
        <p>
          <strong>Bəs böyük auditoriyaya çıxmaq battle ruhundan uzaqlaşmaq deməkdirmi?</strong>
        </p>
        <p>NOTON-un–<strong>Red Bull 64 Bars performans</strong>ı bunun tam əksini göstərir.</p>
        <p><strong>Kalibr yenidən oyanır</strong></p>

        <figure className="epizod-foto">
          <img src={foto} alt="" />
          <figcaption>NOTON</figcaption>
          <span>© Red Bull</span>
        </figure>

        <p>Red Bull 64 Bars-da nəqarət və klassik mahnı strukturu yoxdur.</p>
        <p><strong>Bir beat. Bir MC. 64 bar.</strong></p>
        <p>
          Belə formatda əsas yük sözün, flow-un, texnikanın və reperin xarakterinin üzərinə düşür.
        </p>
        <p>NOTON isə məhz burada keçmişinə işarə edən bir bar səsləndirir:</p>
        <p><strong>“Kalibr 10 ildir yatmış vulkan, püskürür lava.”</strong></p>
        <p>
          Bu sətir təsadüfi görünmür. 2017-ci ildə battle rap səhnəsində Noton M Kalibre adı ilə
          çıxış edən Elvin Nəsirov illər sonra “Kalibr”i 64 Bars-da yenidən oyadır – bu dəfə sanki
          uzun müddət içəridə saxlanılan battle enerjisinin işarəsi kimi.
        </p>
        <p>Və həmin enerji bütün performans boyunca hiss olunur.</p>
        <p>
          <strong>“Beat üstündə high level takılaraq, düzürəm misket kimi rhyme-ları
          taktlara.”</strong>
        </p>
        <p>
          Rhyme-lar, dəyişən flow və ardıcıl punchline-lar performansın əsas xəttinə çevrilir.
          NOTON təkcə “mən buradayam” demir – niyə burada olduğunu göstərir.
        </p>
        <p><strong>“Harada battle rap var, deməli, orada varam”</strong></p>
        <p>
          Performans sona yaxınlaşdıqca NOTON mövqeyini artıq açıq şəkildə ortaya qoyur. Ardınca
          isə 64 Bars-ın ən iddialı bəyanatlarından biri gəlir:
        </p>

        <blockquote className="epizod-sitat">
          <svg viewBox="0 0 62 45" fill="currentColor"><path d="M2 0h22v20c0 15-8 23-22 25v-9c6-2 9-6 9-13H2zM38 0h22v20c0 15-8 23-22 25v-9c6-2 9-6 9-13h-9z" /></svg>
          <p>AzRap bağdır, mən də tək bağbanam</p>
          <cite>NOTON</cite>
        </blockquote>

        <p>Bu iki sətir NOTON-un keçmişi ilə bu günü arasında körpü yaradır.</p>
        <p>
          Battle rap-də <strong>Noton M Kalibre</strong>, geniş auditoriyaya çıxan treklər, başqa
          ifaçılar üçün yazılan mahnılar, prodüserlik və menecment — və illər sonra yenidən beat
          qarşısında battle dili ilə danışan NOTON.
        </p>
        <p>
          Bir vaxtlar məqsədinin <strong>“böyük auditoriyaya çıxmaq və bu musiqini
          sevdirmək”</strong> olduğunu deyən reper üçün indi başqa bir sual yaranır:
        </p>
        <p>
          <strong>Reper bütün bu dəyişikliklərin içində öz başlanğıcını nə qədər qoruyub saxlaya
          bilir?</strong>
        </p>
        <p>NOTON-un Red Bull 64 Bars-da buna uzun cavabı yoxdur.</p>
        <p><strong>Beat başlayır.</strong></p>
        <p><strong>Kalibr oyanır.</strong></p>
        <p><strong>Qalanını 64 bar danışır.</strong></p>

        <h2>Sözlər</h2>
        {sozlerEvvel.map((setir, i) => <p key={i}>{setir}</p>)}
        <Banka />
        {sozlerSonra.map((setir, i) => <p key={i}>{setir}</p>)}
      </article>

      <Son cixar="/maraqlar/musiqi/noton" />
    </div>
  );
}

export default Noton;
