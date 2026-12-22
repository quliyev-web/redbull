import { useState, useRef, useEffect } from 'react';
import './IllustrationSlider.css';
import partyImage from '../../Images/party-and-socializing.jpg';
import fitnessImage from '../../Images/fitness.jpg';
import driveImage from '../../Images/drive.jpg';
import workImage from '../../Images/work.jpg';
import studyImage from '../../Images/study.jpg';
import gamingImage from '../../Images/gaming.jpg';

// 6 slaydın şəkli, başlığı və mətni.
// Başlıqdakı \n orijinaldakı kimi sətri iki yerə bölür
const slides = [
  {
    id: 'party',
    image: partyImage,
    title: 'PARTİ ÜÇÜN\nQANADLAAAR',
    text: 'Hər partini və sosial anı soyuq bir banka Red Bull ilə qeyd et.',
  },
  {
    id: 'fitness',
    image: fitnessImage,
    title: 'MƏŞQİN ÜÇÜN\nQANADLAAAR',
    text: 'Fitnes hədəflərin var? Onda soyuq bir banka Red Bull sənin məşq yoldaşındır.',
  },
  {
    id: 'drive',
    image: driveImage,
    title: 'YOL ÜÇÜN QANADLAAAR',
    text: 'Yoldasan? Gündəlik gediş-gəlişində Red Bull ən yaxşı yoldaşındır.',
  },
  {
    id: 'work',
    image: workImage,
    title: 'İŞİN ÜÇÜN\nQANADLAAAR',
    text: 'İş qrafiki sıxdır? Soyuq bir Red Bull ilə günü rahatlıqla başa vur.',
  },
  {
    id: 'study',
    image: studyImage,
    title: 'SEMESTRİN ÜÇÜN\nQANADLAAAR',
    text: 'Dərs oxumaqdan imtahanları yüksək nəticə ilə başa çatdırana qədər – bir banka Red Bull ideal dərs yoldaşıdır.',
  },
  {
    id: 'gaming',
    image: gamingImage,
    title: 'OYUNUN ÜÇÜN\nQANADLAAAR',
    text: 'İstər onlayn, istərsə də real həyatda oynayarkən – Red Bull oyuna əlavə işıq qatır.',
  },
];

const slideCount = slides.length;

// Sonsuz dövrə üçün kənarlara kopya slaydlar qoyulur: [sonuncu, ...hamısı, birinci]
const trackSlides = [slides[slideCount - 1], ...slides, slides[0]];

// Keçid animasiyasının müddəti (ms)
const TRANSITION_MS = 500;

// Ox düyməsinin içindəki nazik ox işarəsi
function ArrowIcon({ direction }) {
  // Sola ox üçün xətt sağdan sola, sağa ox üçün əksinə çəkilir
  const path = direction === 'left' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7';

  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path
        d={path}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IllustrationSlider() {
  // Lentin hansı mövqedə durduğu: 1..6 əsl slaydlar, 0 və 7 isə kopyalar
  const [position, setPosition] = useState(1);
  // Kopyadan əsl slayda atlayanda animasiya olmamalıdır, ona görə ayrıca saxlayırıq
  const [hasTransition, setHasTransition] = useState(true);
  // Animasiya gedərkən yeni klik qəbul olunmur
  const [isAnimating, setIsAnimating] = useState(false);
  // Siçan və ya barmaqla nə qədər sürüşdürüldüyü (px)
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartX = useRef(0);
  const viewportRef = useRef(null);

  // Hazırda görünən əsl slaydın nömrəsi (0..5)
  const activeIndex = (position - 1 + slideCount) % slideCount;

  // Verilən mövqeyə animasiya ilə keçir
  const goTo = (nextPosition) => {
    if (isAnimating) return;
    setHasTransition(true);
    setIsAnimating(true);
    setPosition(nextPosition);
  };

  const goNext = () => goTo(position + 1);
  const goPrev = () => goTo(position - 1);

  // Animasiya bitəndə: kopyadadırsa, heç kim görmədən əsl slayda atlayırıq
  const finishAnimation = () => {
    setIsAnimating(false);
    if (position === 0) {
      setHasTransition(false);
      setPosition(slideCount);
    } else if (position === slideCount + 1) {
      setHasTransition(false);
      setPosition(1);
    }
  };

  const handleTransitionEnd = (event) => {
    // Yalnız lentin öz hərəkəti sayılır (düymə hover-i kimi daxili keçidlər yox)
    if (event.target !== event.currentTarget) return;
    finishAnimation();
  };

  // Ehtiyat: hər hansı səbəbdən transitionend gəlməsə, animasiya yenə də bitmiş sayılır
  useEffect(() => {
    if (!isAnimating) return undefined;
    const timer = setTimeout(finishAnimation, TRANSITION_MS + 150);
    return () => clearTimeout(timer);
  });

  // Toxunanda sürüşdürmə başlayır (düymələrdən başlayan toxunuş istisnadır)
  const handlePointerDown = (event) => {
    if (event.target.closest('button') || isAnimating) return;
    dragStartX.current = event.clientX;
    setIsDragging(true);
    // Pointer qutudan çıxsa belə hadisələri almağa davam edirik
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  // Sürüşdürərkən lent barmağın arxasınca gedir
  const handlePointerMove = (event) => {
    if (!isDragging) return;
    setDragX(event.clientX - dragStartX.current);
  };

  // Buraxanda: kifayət qədər çəkilibsə slayd dəyişir, yoxsa yerinə qayıdır
  const handlePointerEnd = () => {
    if (!isDragging) return;
    // Kartın eninin 15%-i (ən çox 120px) qədər çəkmək kifayətdir
    const threshold = Math.min(120, viewportRef.current.offsetWidth * 0.15);
    setIsDragging(false);
    setDragX(0);

    if (dragX < -threshold) {
      goNext();
    } else if (dragX > threshold) {
      goPrev();
    } else {
      setHasTransition(true);
    }
  };

  // Lentin yeri: hər mövqe bir kart eni qədər sola, üstəlik sürüşdürmə məsafəsi
  const trackStyle = {
    transform: `translateX(calc(${-position * 100}% + ${dragX}px))`,
    transition:
      isDragging || !hasTransition
        ? 'none'
        : `transform ${TRANSITION_MS}ms ease`,
  };

  return (
    <section className="illustration-section">
      <div
        className="illustration-slider"
        ref={viewportRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
      >
        {/* Bütün slaydlar yan-yana bir lentdədir, lent sağa-sola hərəkət edir */}
        <div
          className="illustration-slider__track"
          style={trackStyle}
          onTransitionEnd={handleTransitionEnd}
        >
          {trackSlides.map((slide, index) => {
            // Kopyalar və görünməyən slaydlar ekran oxuyucudan və Tab-dan gizlədilir
            const isVisible = index === position;

            return (
              <div
                key={`${slide.id}-${index}`}
                className="illustration-slider__slide"
                aria-hidden={!isVisible}
              >
                <img
                  className="illustration-slider__image"
                  src={slide.image}
                  alt={slide.title.replace('\n', ' ')}
                  draggable={false}
                />
                <div className="illustration-slider__content">
                  <h2 className="illustration-slider__title">{slide.title}</h2>
                  <p className="illustration-slider__text">{slide.text}</p>
                  <button
                    className="btn btn--red illustration-slider__button"
                    tabIndex={isVisible ? 0 : -1}
                  >
                    Ətraflı
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <button
          className="illustration-slider__arrow illustration-slider__arrow--prev"
          onClick={goPrev}
          aria-label="Previous slide"
        >
          <ArrowIcon direction="left" />
        </button>
        <button
          className="illustration-slider__arrow illustration-slider__arrow--next"
          onClick={goNext}
          aria-label="Next slide"
        >
          <ArrowIcon direction="right" />
        </button>

        {/* Ekran oxuyucu üçün hansı slaydın açıq olduğunu bildirir */}
        <p className="illustration-slider__status" aria-live="polite">
          {activeIndex + 1} / {slideCount}
        </p>
      </div>
    </section>
  );
}

export default IllustrationSlider;