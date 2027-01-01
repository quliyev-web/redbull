import React, { useEffect, useRef } from 'react';
import { Son, VideoKart, Zolaq } from '../Bars/Bars';
import '../Frhyme/Frhyme.css';
import banner from '../../Images/uran-banner.jpg';
import poster from '../../Images/bars-uran.jpg';
import video from '../../Videos/bars-uran.mp4';

function Uran() {
  const meqaleRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'URAN RED BULL 64 BARS FORMATININ YENİ EPİZODUNDA';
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
          <h1>Red Bull 64 Bars URAN prod. AMAL'</h1>
          <p>Red Bull 64 Bars layihəsinin yeni epizodunda Uran iyirmi ildən artıq yaradıcılıq təcrübəsini 64 sətirlik çıxışda təqdim edir. Uranın Red Bull 64 Bars formatındakı çıxışını indi izlə.</p>
          <div className="epizod-yazan">
            <p>Red Bull tərəfindən yazılıb</p>
            <p>dəq. oxu · Published on 12.08.2026 · 21:45 UTC+4</p>
          </div>
        </div>
      </header>

      <article className="bars-meqale" ref={meqaleRef}>
        <VideoKart sekil={poster} video={video} ad="Red Bull 64 Bars URAN prod AMAL'" />
        <p>
          Bu performans onun Azərbaycan repində keçdiyi yolu, sözə münasibətini və özünəməxsus
          üslubunu diqqəti tamamilə mətnə və ifaya yönəldən format daxilində göstərir.
        </p>
        <p>
          Uran İbrahim İbrahimovun səhnə adıdır. Bu ad AzRap dinləyicilərinin bir neçə nəslinə
          yaxşı tanışdır. Yaradıcılıq yoluna 2002-ci ildə başlayan Uran striminq platformalarının,
          alqoritmlərin və sosial şəbəkələrin meydana çıxmasından çox əvvəl Azərbaycan rep
          səhnəsinin inkişafında rol oynayıb.
        </p>
        <p>
          Bu dəfə həmin yaradıcılıq yolu Red Bull 64 Bars formatı daxilində yeni şəkildə təqdim
          olunur və Uran özünü yalnız mətn, texnika və ifa vasitəsilə ifadə edir.
        </p>

        <h2>SƏTİRLƏRƏ ÇEVRİLƏN ŞƏXSİ HEKAYƏ</h2>
        <p>
          Red Bull 64 Bars formatında artist bitlə təkbətək qalır və özünü 64 sətir boyunca ifadə
          edir. Təkrarın və ənənəvi nəqarətin olmadığı bu formatda diqqəti mətndən yayındırmaq
          mümkün deyil. Buna görə də hər çıxışın gücünü söz, texnika və ifaçının xarakteri müəyyən
          edir.
        </p>
        <p>Uran öz mövqeyini aşağıdakı sətirlərlə aydın dilə gətirir:</p>
        <p><strong>“Mənim həyatımdı, mənim həyatımdı,</strong></p>
        <p><strong>Yazıramsa, şəxsi ədəbiyyatımdı.”</strong></p>
        <p>
          Uran üçün rep yaşadıqlarından danışmaq, zamanın izini yadda saxlamaq və şəxsi
          müşahidələrini qafiyələrə çevirmək üsuludur. O, mətnlərini süni şəkildə
          mürəkkəbləşdirmədən birbaşa ifadəyə, canlı dilə və dinləyiciyə tanış intonasiyaya
          üstünlük verir.
        </p>

        <h2>ÖZ DİLİ. BEYNƏLXALQ SƏVİYYƏ</h2>
        <p>
          Uran müasir Azərbaycan rep səhnəsinin formalaşmasında iştirak edən nəsli təmsil etsə də,
          “old school” anlayışının onun səslənməsini məhdudlaşdırmasına imkan vermir. Öz 64
          sətrində o, janrın keçmişi ilə bu günü arasında körpü qurur. Eyni zamanda layk və baxış
          saylarına, “fake” ilə “true” arasındakı sərhədə, imic arxasınca qaçmağa və əsl
          mədəniyyət axtarışına toxunur.
        </p>
        <p>Bu mövzulara münasibətini isə bir sətirlə ifadə edir:</p>
        <p><strong>“Öz dilində, amma səviyyə beynəlxalq.”</strong></p>
        <p>
          Bu sətir Uranın yaradıcılıq mövqeyini aydın şəkildə ifadə etməklə yanaşı hazırkı
          layihənin də əsas yanaşması ilə də səsləşir. Layihə fərqli nəsillərdən və üslublardan
          olan artistlərə öz dillərini, kimliklərini və fərdi səslənmələrini qoruyaraq qlobal hip
          hop mədəniyyətinin bir hissəsi kimi çıxış etmək imkanı verir.
        </p>
        <p>
          Azərbaycan dili Uran üçün məhdudiyyət deyil, onun yaradıcılığının əsas alətidir. O,
          dilin səslənməsindən, danışıq leksikasından və daxili ritmindən istifadə edərək öz
          kimliyini qoruyur.
        </p>
        <p>
          Red Bull 64 Bars isə fərqli nəsilləri, üslubları və baxışları eyni yaradıcı çərçivədə
          bir araya gətirməklə Azərbaycan repinin geniş və çoxsəsli mənzərəsini təqdim edir. Hər
          epizod artistin öz yaradıcılıq mövqeyini ortaya qoymasına şərait yaradır və eyni zamanda
          layihənin təqdim etdiyi ümumi mənzərəni genişləndirir.
        </p>
        <p>
          Uranın illərlə formalaşan təcrübəsi, mətnə bağlılığı və Azərbaycan dilindən inamla
          istifadə etməsi onu bu format üçün uyğun seçimə çevirir. Buna görə də yeni epizod yalnız
          Uranın fərdi çıxışı kimi deyil, Red Bull 64 Bars layihəsinin yerli rep mədəniyyətinin
          müxtəlifliyini və inkişafını göstərən növbəti hissəsi kimi də dəyər qazanır
        </p>

        <h2>HE IS OLD SCHOOL. ÖZ MƏKTƏBİ VAR</h2>
        <p>
          Uran mətnində “old” və “new”, “fake” və “true”, zahiri obraz və real məzmun arasında
          qarşılaşdırmalar qurur. Lakin onun üçün əsas məsələ bu tərəflərdən birini seçmək deyil,
          sözün arxasında nə qədər həqiqət və zəhmət dayandığını göstərməkdir.
        </p>
        <p><strong>“Hər nə qazanılır tərlə,</strong></p>
        <p><strong>Qiyməti avtomatik qalxır...”</strong></p>
        <p>
          Bu sətirlər performansın əsas fikirlərindən birini ifadə edir. Həqiqi dəyər zəhmətlə
          qazanılır. Uranın hər sətrinin arxasında illərin təcrübəsi, saysız çıxışlar və dil
          üzərində davamlı iş dayanır.
        </p>
        <p>
          Trekin başqa hissəsində isə Uran yazmağa davam etməsinin səbəbini daha şəxsi şəkildə
          ifadə edir:
        </p>
        <p><strong>“Mən yazıram səmimi ürəkdə döyüntü’çün.”</strong></p>
        <p>
          Məhz buna görə onun yeni çıxışı yalnız texniki bacarıq nümayişi kimi qalmır. Bu,
          nəsillərin, səslənmənin və sənaye qaydalarının dəyişməsinə şahid olan, bütün bu
          dəyişikliklər boyunca isə öz səsini qoruyan bir artistin mövqeyidir.
        </p>

        <h2>64 SƏTİR VƏ BİR MİKROFON</h2>
        <p>Finalda Uran bütün performansın əsas ideyasını bu sətirlərlə dinləyiciyə çatdırır:</p>
        <p><strong>“Zər qədrini soruş zərgərdən,</strong></p>
        <p><strong>Rep qədrini reppərvərdən.”</strong></p>
        <p>
          Bu epizod layihəmizin artistləri yalnız keçmiş nailiyyətləri ilə təqdim etmədiyini,
          onları bu gün mikrofon qarşısında söz və texnika vasitəsilə özlərini yenidən göstərməyə
          dəvət etdiyini bir daha sübut edir. Uranın 64 sətirlik çıxışı onun şəxsi yaradıcılıq
          mövqeyini ifadə etməklə yanaşı layihənin Azərbaycan rep səhnəsinin fərqli dövrlərini və
          səslərini bir araya gətirmək gücünü də nümayiş etdirir.
        </p>
      </article>

      <Son cixar="/maraqlar/musiqi/uran" />
    </div>
  );
}

export default Uran;
