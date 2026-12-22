import './CompanyVideo.css';
import ScrollExpand from '../ScrollExpand/ScrollExpand';
import companyVideo from '../../Videos/1987.mp4';

function CompanyVideo() {
  return (
    <section className="company-video">
      {/* Video əvvəl kiçik kart kimi görünür, scroll etdikcə böyüyüb bütün ekranı tutur */}
      <ScrollExpand
        src={companyVideo}
        mediaType="video"
        useWindowScroll
        // Başlanğıc ölçü: ekranın eni və hündürlüyünün 58%-i, künclər 12px yuvarlaq
        startWidth={58}
        startHeight={58}
        startRadius={12}
        endRadius={0}
        // Video başlanğıcda bir az yaxınlaşdırılıb, böyüdükcə normal ölçüyə qayıdır
        mediaZoom={1.15}
        // Bölmənin yuxarısı ekranın 65%-nə çatanda böyümə başlayır,
        // bölmə ekranın yuxarısına çatanda video tam ekran olur
        startOffset={0.65}
        scrollDistance={0.05}
        // Tam ekran olandan sonra bir az da yerində qalır ki, yazı oxunsun
        holdDistance={0.5}
        // Yazı böyümənin ortasından görünməyə başlayır
        overlayStart={0.35}
        overlayScrim={0.3}
        smoothing={0.1}
      >
        <p className="company-video__eyebrow">RED BULL ŞİRKƏTİ</p>
        <h2 className="company-video__title">
          1987-ci ildən insanları və ideyaları qanadlandırırıııq
        </h2>
        <button className="btn btn--red company-video__button">
          Şirkət haqqında
        </button>
      </ScrollExpand>
    </section>
  );
}

export default CompanyVideo;