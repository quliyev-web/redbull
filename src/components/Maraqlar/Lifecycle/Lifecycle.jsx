import React, { useEffect } from 'react';
import './Lifecycle.css';
import SupportCenter from '../../AllDrinks/SupportCenter/SupportCenter';
import dovr from '../../Images/dayaniqliq-dovr.jpg';
import banka from '../../Images/dayaniqliq-banka.jpg';
import asi from '../../Images/dayaniqliq-asi.jpg';
import drs from '../../Images/dayaniqliq-drs.gif';
import sbti from '../../Images/dayaniqliq-sbti.jpg';
import tesekkur from '../../Images/dayaniqliq-tesekkur.jpg';

function Lifecycle() {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Red Bull davamlılığı və bir bankanın həyat dövrü';
    return () => {
      document.title = 'Red Bull Energy Drink – Qanadlandırııır';
    };
  }, []);

  return (
    <div className="lifecycle">
      <section className="lifecycle-top">
        <p className="lifecycle-eyebrow">RED BULL-DA DAVAMLILIQ</p>
        <h1>Bir qab bir neçə dəfə istifadə edilə bilər.</h1>
        <p className="lifecycle-lead">
          Dayanıqlılıq Red Bull üçün prioritet sahələrdən biridir. Bu, qablaşdırma və qabların
          düzgün şəkildə idarə olunmasına, eləcə də mümkün olduqda onların istehsalı və təchizatı
          zamanı karbon emissiyasının və enerji istifadəsinin azaldılmasına diqqət yetirmək
          deməkdir.
        </p>
      </section>

      <figure className="lifecycle-video">
        <div className="lifecycle-video-box">
          <img src={dovr} alt="...sonra təkrar formaya salınır." />
          <button type="button" className="lifecycle-play" aria-label="Oynat">
            <span className="lifecycle-play-tip">Oynat</span>
          </button>
        </div>
        <figcaption>Məhsulun istifadə dövrünün sadələşdirilmiş təsviri</figcaption>
      </figure>

      <section className="lifecycle-title">
        <h2>Alüminium qablaşdırma kimi</h2>
        <p>Red Bull bilərək əsas qablaşdırma materialı kimi alüminiumu seçib.</p>
      </section>

      <section className="lifecycle-row top first">
        <div className="lifecycle-text">
          <h3>Ən çox təkrar emal olunan içki&nbsp;qabı</h3>
          <p>
            Qlobal miqyasda alüminium içki qabları təkrar emalda liderlik edir və onların 70%-dən
            çoxu yeni məhsullara çevrilir, bu isə PET və ya şüşə qab kimi digər içki qablaşdırma
            materiallarından daha yüksək göstəricidir.<sup>1</sup> Məhz bu səbəbdən istehsal edilən
            bütün alüminiumun 75%-i bu gün də istifadə olunur.<sup>2</sup> Dövri istifadə vacibdir.
          </p>
        </div>
        <img src={banka} alt="Red Bull bankası" />
      </section>

      <section className="lifecycle-row">
        <div className="lifecycle-text">
          <h3>Daim istifadə olunan&nbsp;material</h3>
          <p>
            Alüminiumun unikal xüsusiyyətləri onun keyfiyyət itkisi olmadan dəfələrlə təkrar emal
            olunmasına imkan verir. Bu, onu istifadə olunmuş içki qablarını 60 gün ərzində
            yenilərinə çevirmək kimi əlverişli olan qapalı dövrəli sistemlər üçün ideal hala
            gətirir.<sup>3</sup>
          </p>
          <p>
            Bəzən "daim istifadə olunan material" adlandırılan alüminiumun təkrar emal qabiliyyəti,
            xam materialların çıxarılması və emalı ehtiyacını minimuma endirə bilər, bu da enerji
            və suya&nbsp;əhəmiyyətli dərəcədə qənaət etməyə imkan&nbsp;verir.
          </p>
          <p>
            Red Bull <u>Aluminium Stewardship Initiative (ASI)</u> üzvüdür. ASI-nin missiyası
            alüminiumun məsuliyyətli istehsalını, mənbəyini və idarə edilməsini tanımaq və
            əməkdaşlıq yolu ilə təşviq etməkdir. 2025-ci ildən bəri Red Bull içki qabları üçün
            yalnız ASI sertifikatlı alüminiumdan istifadə&nbsp;edir.
          </p>
        </div>
        <img src={asi} alt="Aluminium Stewardship Initiative" />
      </section>

      <section className="lifecycle-title mid">
        <h2>Dövri iqtisadiyyat</h2>
        <p>
          2030-cu ilə qədər qlobal miqyasda istifadə olunan alüminiumun 42%-nin təkrar emal olunmuş
          mənbələrdən əldə ediləcəyi proqnozlaşdırılır. Daha çox təkrar emala keçid ilkin alüminium
          istehsalına olan ehtiyacı əhəmiyyətli dərəcədə azaldacaq.<sup>4</sup>
        </p>
      </section>

      <section className="lifecycle-row top">
        <div className="lifecycle-text">
          <h3>Dövrədə qalan material</h3>
          <p>
            Depozit Qaytarma Sistemi (DRS – Deposit Return System) alüminium içki qablarının
            toplanması və təkrar emal nisbətlərinin artırılmasında mühüm rol oynayır və daha çox
            materialın qapalı dövrə sisteminə yenidən inteqrasiya olunmasını təmin&nbsp;edir.
          </p>
          <p>
            Red Bull yaxşı hazırlanmış DRS kimi alüminium qabların toplanmasını təşviq edən
            təşəbbüsləri fəal şəkildə dəstəkləyir. Bu səylər təkrar emal nisbətlərinin
            artırılmasına və alüminium qabların qapalı dövrə iqtisadiyyatı daxilində saxlanmasına
            kömək edir.
          </p>
        </div>
        <img src={drs} alt="Depozit qaytarma aparatı" />
      </section>

      <section className="lifecycle-title mid last">
        <h2>İqlim dəyişikliyi fəsadlarının azaldılması</h2>
      </section>

      <section className="lifecycle-row">
        <div className="lifecycle-text">
          <p>
            Red Bull istixana qazı tullantılarını azaltmaq üçün 2030 və 2040-cı illər üçün iqlim
            hədəfləri müəyyən edib. Bu hədəflər, korporativ iqlim hədəflərinin elmi əsaslı
            meyarlara uyğun olub-olmadığını qiymətləndirən müstəqil təşkilat olan Science Based
            Targets initiative (SBTi) tərəfindən təsdiqlənib. Təsdiqlənmiş hədəflər haqqında
            məlumat <u>SBTi hədəf panelində</u> əlçatandır.
          </p>
        </div>
        <img src={sbti} alt="Science Based Targets" />
      </section>

      <figure className="lifecycle-video last">
        <div className="lifecycle-video-box">
          <img src={tesekkur} alt="Thank you for recycling." />
          <button type="button" className="lifecycle-play" aria-label="Play">
            <span className="lifecycle-play-tip">Play</span>
          </button>
        </div>
      </figure>

      <section className="lifecycle-notes">
        <div className="lifecycle-notes-in">
          <p>
            [1] 2022: International Aluminium Institute, Aluminium cans are the most recycled
            beverage container, <u>https://international-aluminium.org/landing/aluminium-<span>cans-are-the-most-recycled-</span>beverage-container/</u>.
          </p>
          <p>
            [2] 2023: International Aluminium Institute, 75% of all aluminium ever produced is still
            in use today, <u>https://international-aluminium.org/landing/75-of-all-aluminium-ever-produced-is-still-in-use-today</u>.
          </p>
          <p>
            [3] 2026: European Aluminium, Aluminium in Use – Aluminium Beverage Cans, <u>https://european-aluminium.eu/about-aluminium/aluminium-in-use/</u>.
          </p>
          <p>
            [4] 2024: International Energy Agency, Net Zero Roadmap: A Global Pathway to Keep the
            1.5ºC Goal in Reach,<u>https://iea.blob.core.windows.net/assets/8ad619b9-17aa-473d-8a2f-4b90846f5c19/NetZeroRoadmap_AGlobalPathwaytoKeepthe1.5CGoalinReach-2023Update.pdf</u>.
          </p>
        </div>
      </section>

      <SupportCenter />
    </div>
  );
}

export default Lifecycle;
