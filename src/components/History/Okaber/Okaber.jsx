import React, { useEffect, useRef } from 'react';
import { Son, VideoKart, Zolaq } from '../Bars/Bars';
import '../Frhyme/Frhyme.css';
import banner from '../../Images/okaber-banner.jpg';
import poster from '../../Images/bars-okaber.jpg';
import video from '../../Videos/bars-okaber.mp4';

const sozler = [];

function Okaber() {
  const meqaleRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "Red Bull 64 Bars: OKABER prod. ALIGEE | TEGIN";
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
          <h1>Red Bull 64 Bars: OKABER prod. ALIGEE | TEGIN</h1>
          <p>Azərbaycan repində öz dəsti-xətti ilə seçilən Okaber “Red Bull 64 Bars”-ın ilk sezonunu “TEGIN”lə açır. Aligee-nin biti üzərində qurulan çıxışda Okaber 64 sətir boyunca öz ritmini diktə edir.</p>
          <div className="epizod-yazan">
            <p>Red Bull tərəfindən yazılıb</p>
            <p>dəq. oxu · Published on 13.06.2026 · 20:50 UTC+4</p>
          </div>
        </div>
      </header>

      <article className="bars-meqale" ref={meqaleRef}>
        <VideoKart sekil={poster} video={video} ad="Red Bull 64 Bars: OKABER prod. ALIGEE | TEGIN" />
        <p>
          2005-ci ildən etibarən Azərbaycan hip-hop mədəniyyətinin bir hissəsi olan Okaber illər
          ərzində həm qrup, həm də solo yaradıcılığı ilə rep səhnəsində öz yerini formalaşdırıb.
          Sosial mövzulara, həyat müşahidələrinə və şəxsi düşüncələrə toxunan mətnləri ilə tanınan
          sənətçi bu dəfə Red Bull 64 Bars platformasında çıxış edir.
        </p>

        <h2>Red Bull 64 Bars nədir?</h2>
        <p>
          Red Bull 64 Bars dünyanın müxtəlif ölkələrində reallaşdırılan qlobal hip-hop
          layihəsidir. Hər epizod bir sənətçinin xüsusi hazırlanmış bit üzərində təqdim etdiyi 64
          sətirlik eksklüziv performans ətrafında qurulur və onun yaradıcılığını fərqli formatda
          nümayiş etdirir
        </p>
        <p>Burada nə refren var, nə də ikinci şans. Yalnız söz, ritm və 64 sətir.</p>
        <p>
          Çünki söhbət sadəcə repdən getmir. Söhbət illərin təcrübəsini, düşüncələri və baxış
          bucağını bir bit üzərinə sığdırmaqdan gedir.
        </p>

        <h2>Harada izləmək olar?</h2>
        <p>Okaberin Red Bull 64 Bars performansı artıq yayımdadır.</p>
        <p>
          “TEGIN”i <u>Okaberin rəsmi YouTube kanalında</u> və <u>UnderGame YouTube kanalında</u>{' '}
          izləmək mümkündür.
        </p>

        <h2>Sözlər</h2>
        {sozler.map((setir, i) => <p key={i}>{setir}</p>)}
      </article>

      <Son cixar="/maraqlar/musiqi/okaber" />
    </div>
  );
}

export default Okaber;
