import React, { useEffect, useRef } from 'react';
import { Son, VideoKart, Zolaq } from '../Bars/Bars';
import '../Frhyme/Frhyme.css';
import banner from '../../Images/trino-banner.jpg';
import foto from '../../Images/trino-foto.jpg';
import poster from '../../Images/bars-trino.jpg';
import video from '../../Videos/bars-trino.mp4';

const sozler = [];

function Trino() {
  const meqaleRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'TRİNO-NUN RED BULL 64 BARS HEKAYƏSİ';
    return () => {
      document.title = 'Red Bull Energy Drink – Qanadlandırııır';
    };
  }, []);

  return (
    <div className="bars epizod trino">
      <Zolaq meqale={meqaleRef} />

      <header className="epizod-hero">
        <div className="epizod-sekil">
          <img src={banner} alt="" />
          <span>© Red Bull</span>
        </div>
        <div className="epizod-metn">
          <span className="epizod-tag">MUSİQİ</span>
          <h1>Red Bull 64 Bars: TRINO prod. AMAL'</h1>
          <p>İKİNCİ OLMAMAQ: TRİNO-NUN RED BULL 64 BARS HEKAYƏSİ</p>
          <div className="epizod-yazan">
            <p>Red Bull tərəfindən yazılıb</p>
            <p>dəq. oxu · Published on 11.07.2026 · 20:38 UTC+4</p>
          </div>
        </div>
      </header>

      <article className="bars-meqale" ref={meqaleRef}>
        <p>
          Hər sahə zaman keçdikcə öz qaydalarını yaradır: hansı səsin qəbul olunduğunu, nədən
          danışmağın düzgün sayıldığını və necə görünməyin daha çox diqqət çəkdiyini müəyyən edir.
          Çoxları bu qaydalara uyğunlaşır. Amma bəziləri fərqli yol seçir və özünə başqa bir sual
          verir.
        </p>
        <p><strong>BÜTÜN ARTIQLARI ÇIXARSAQ, GERİYƏ NƏ QALAR?</strong></p>

        <VideoKart sekil={poster} video={video} ad="Red Bull 64 Bars: TRINO prod. AMAL'" />

        <p>
          Trino-nun Red Bull 64 Bars çıxışı məhz bu sualın cavabı kimi səslənir. Burada nə nəqarət
          var, nə diqqəti yayındıran effektlər, nə də musiqi tərtibatının arxasında gizlənmək
          imkanı. Sadəcə ifaçı, söz və 64 sətir. Mikrofonun qarşısında dayanan insanı tanımaq üçün
          isə bundan artığına ehtiyac qalmır.
        </p>

        <h2>HƏR ŞEYİN BAŞLADIĞI KASET</h2>
        <p>Trino-nun hekayəsi studiyadan yox, adi bir kasetdən başlayır.</p>
        <p>
          2002-ci ildə onun əlinə “The Eminem Show” albomu keçir. Məhz həmin vaxt rep onun üçün
          sadəcə dinləmək istədiyi musiqi olmaqdan çıxaraq özünün də toxunmaq və bir parçasına
          çevrilmək istədiyi dünyaya dönüşür.
        </p>
        <p>
          <strong>“Deyəsən, elə həmin vaxt özüm də rep demək istədim. Hansının əvvəl gəldiyini, bu
          istəyin, yoxsa ilk cəhdlərimin, artıq xatırlamıram.”</strong>
        </p>
        <p>
          Bu istək zamanla yox olmur. Altı il sonra Trino ilk trekini yazır. Bu gün isə həmin
          günləri gülümsəyərək xatırlayır.
        </p>
        <p><strong>“Gör nə qədər vaxt keçib...”</strong></p>
        <p>
          İllər ərzində çox şey dəyişib. Musiqi onun üçün hobbidən peşəyə çevrilib. Yeni layihələr,
          məsuliyyət və bitməyən işlər həyatının bir hissəsi olub. Lakin musiqinin onun həyatındakı
          yeri dəyişməyib.
        </p>
        <p><strong>“Musiqi həyatım boyu mənə yol yoldaşı olub və həmişə mənimlədir.”</strong></p>
        <p>Buna görə də Red Bull 64 Bars-ı açan sözlər təəccüblü gəlmir.</p>

        <blockquote className="epizod-sitat">
          <svg viewBox="0 0 62 45" fill="currentColor"><path d="M2 0h22v20c0 15-8 23-22 25v-9c6-2 9-6 9-13H2zM38 0h22v20c0 15-8 23-22 25v-9c6-2 9-6 9-13h-9z" /></svg>
          <p>Rapnən əhdi-peyman</p>
        </blockquote>

        <p>Bu, sadəcə giriş sətri deyil. İllər əvvəl başlayan yolun qısa xülasəsidir.</p>

        <h2>ÖZÜNƏMƏXSUS DİLİ</h2>

        <figure className="epizod-foto genis">
          <img src={foto} alt="" />
          <figcaption>TRINO</figcaption>
          <span>© Red Bull</span>
        </figure>

        <p>
          Fərqli görünməyə çalışmaqla həqiqətən fərqli olmaq arasında böyük fərq var. Biri diqqət
          qazanmaq üçündür, digəri isə insanın öz yolunu tapmasının nəticəsidir.
        </p>
        <p>Trino bunu bir sətirlə deyir:</p>
        <p><strong>“Tək bir dərdim, etməkdi fərqli.”</strong></p>
        <p>
          Bu sözlərdə nə kiməsə meydan oxumaq, nə də başqaları ilə yarışmaq istəyi var. Burada öz
          yolunu seçmiş və həmin yoldan dönməyən bir insanın əminliyi hiss olunur.
        </p>
        <p>Bir qədər sonra isə bu fikri başqa tərəfdən davam etdirir:</p>
        <p><strong>“Az repə gətirmişəm yeni lingo.”</strong></p>
        <p>
          Trino bununla sadəcə fərqli səsləndiyini demir. O, Azərbaycan repinə öz sözlərini,
          ifadələrini və danışıq tərzini gətirdiyini deyir. Çünki yeni dil yaratmaq təkcə yazmaqla
          olmur. Onu yaşamaq və zamanla formalaşdırmaq lazımdır.
        </p>

        <h2>SÖZÜN ÇƏKİSİ</h2>
        <p>
          Red Bull 64 Bars-ın finalı adətən hekayəyə son nöqtəni qoymur. İfa başa çatsa da, geridə
          bizləri düşünməyə vadar edən bir fikir qalır.
        </p>
        <p>Trino-nun çıxışında da belə bir məqam var:</p>
        <p><strong>“То, что мы делаем, много весит.”</strong></p>
        <p>
          Bu sətir onun bütün performansının məğzini təşkil edir çünki burada söhbət təkcə
          musiqidən yox, deyilən sözün və görülən işin məsuliyyətindən gedir.
        </p>
        <p>
          Bəlkə də elə buna görə bu 64 sətirdən sonra yadda qalan təkcə pançlaynlar olmur. Yadda
          qalan mikrofonun qarşısında bütün səmimiyyəti ilə dayanan insandır.
        </p>
        <p>Red Bull 64 Bars üçün isə bundan daha güclü nəticə təsəvvür etmək çətindir.</p>

        <h2>SÖZLƏR</h2>
        {sozler.map((setir, i) => <p key={i}>{setir}</p>)}
      </article>

      <Son cixar="/maraqlar/musiqi/trino" />
    </div>
  );
}

export default Trino;
