import { useState, useRef, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import './CanSlider.css';
import FlavorMenu from '../FlavorMenu/FlavorMenu';

// ../../ = iki qovluq yuxarı: CanSlider → AllDrinks → components
import originalCan from '../../Images/redbull-energy-drink.jpg';
import sugarfreeCan from '../../Images/redbull-sugarfree.jpg';
import blueCan from '../../Images/redbull-blue.jpg';
import apricotCan from '../../Images/redbull-apricot.jpg';
import yellowCan from '../../Images/redbull-yellow.jpg';

// Bütün slaydların məlumatı: rəngləri, başlığı və öz bankası.
// Slaydların sırası bankaların dairədəki sırasıdır
const allSlides = [
  {
    id: 'original',
    title: 'Red Bull Enerji İçkisi',
    background: '#e8e8e8',
    textColor: '#0a1a2f',
    primaryBg: '#f3002d',
    primaryColor: '#ffffff',
    secondaryBg: '#6b6e72',
    can: originalCan,
    to: '/ickiler/klassik',
  },
  {
    id: 'sugarfree',
    title: 'Red Bull Sugarfree',
    background: '#12a8df',
    textColor: '#ffffff',
    primaryBg: '#ffffff',
    primaryColor: '#0a1a2f',
    secondaryBg: '#0a4a63',
    can: sugarfreeCan,
    to: '/ickiler/sekersiz',
  },
  {
    id: 'blue',
    title: 'The Blue Edition',
    background: '#0d8bbd',
    textColor: '#ffffff',
    primaryBg: '#ffffff',
    primaryColor: '#0a1a2f',
    secondaryBg: '#0a4f6e',
    can: blueCan,
    to: '/ickiler/cesidler/blue',
  },
  {
    id: 'apricot',
    title: 'Red Bull Apricot Edition',
    background: '#f28211',
    textColor: '#0a1a2f',
    primaryBg: '#ffffff',
    primaryColor: '#0a1a2f',
    secondaryBg: '#5a3510',
    can: apricotCan,
    to: '/ickiler/cesidler/apricot',
  },
  {
    id: 'yellow',
    title: 'The Yellow Edition',
    background: '#f7c300',
    textColor: '#0a1a2f',
    primaryBg: '#ffffff',
    primaryColor: '#0a1a2f',
    secondaryBg: '#5c4a00',
    can: yellowCan,
    to: '/ickiler/cesidler/yellow',
  },
];
// Bankanın dairədəki yeri (offset): 0 = öndə (aktiv banka).
// first = cədvəldəki ilk yerin offset-i, list = hər yer üçün mövqe (%), ölçü (%),
// əyilmə (dərəcə) və şəffaflıq. Kənardakı opacity: 0 yerlər gizli gözləmə yerləridir.

// Masaüstü: -1 = arxada (görünmür), 0 = öndə, 1 və 2 = sağda, 3 = sağdan kənarda (görünmür)
const SLOTS_WIDE = {
  first: -1,
  list: [
    { left: 18, top: 40, height: 36, rotate: 0, opacity: 0 }, // -1 arxa
    { left: 14, top: 53, height: 76, rotate: 2, opacity: 1 }, // 0 ön
    { left: 49, top: 55, height: 66, rotate: 8, opacity: 1 }, // 1
    { left: 85, top: 61, height: 60, rotate: 12, opacity: 1 }, // 2
    { left: 120, top: 64, height: 54, rotate: 15, opacity: 0 }, // 3 sağda kənar
  ],
};

// Laptop (769-1024px): qat sağ yarını tutur, öndəki banka rəng sərhədinin üstündədir,
// üçüncü banka sağ kənarda yarımçıq görünür
const SLOTS_MEDIUM = {
  first: -1,
  list: [
    { left: 4, top: 40, height: 36, rotate: 0, opacity: 0 }, // -1 arxa
    { left: 0, top: 53, height: 76, rotate: 2, opacity: 1 }, // 0 ön
    { left: 50, top: 55, height: 66, rotate: 8, opacity: 1 }, // 1
    { left: 97, top: 61, height: 60, rotate: 12, opacity: 1 }, // 2
    { left: 135, top: 64, height: 54, rotate: 15, opacity: 0 }, // 3 sağda kənar
  ],
};

// Tablet və mobil: öndəki banka ortada, hər tərəfdə 2 banka (kənardakılar yarımçıq),
// bankaların altı təxminən bir xətdədir
const SLOTS_COMPACT = {
  first: -3,
  list: [
    { left: -20, top: 57, height: 70, rotate: -12, opacity: 0 }, // -3 soldan kənar
    { left: 4, top: 55, height: 70, rotate: -8, opacity: 1 }, // -2 sol kənar
    { left: 25, top: 57, height: 78, rotate: -3, opacity: 1 }, // -1
    { left: 50, top: 50, height: 92, rotate: 0, opacity: 1 }, // 0 orta
    { left: 75, top: 57, height: 78, rotate: 3, opacity: 1 }, // 1
    { left: 96, top: 55, height: 70, rotate: 8, opacity: 1 }, // 2 sağ kənar
    { left: 120, top: 57, height: 70, rotate: 12, opacity: 0 }, // 3 sağdan kənar
  ],
};

// Mobil (500px və kiçik): ortada böyük banka, kənarlarda yarımçıq 2 banka
const SLOTS_MOBILE = {
  first: -2,
  list: [
    { left: -35, top: 62, height: 79, rotate: -6, opacity: 0 }, // -2 soldan kənar
    { left: 10, top: 62, height: 79, rotate: -2, opacity: 1 }, // -1 sol
    { left: 50, top: 50, height: 92, rotate: 0, opacity: 1 }, // 0 orta
    { left: 90, top: 62, height: 79, rotate: 2, opacity: 1 }, // 1 sağ
    { left: 135, top: 62, height: 79, rotate: 6, opacity: 0 }, // 2 sağdan kənar
  ],
};
// Bankalar bu qədər piksel sürüşdürüləndə slayd dəyişir
const SWIPE_THRESHOLD = 80;
// Bu qədər piksel sürüşdürmə = bankaların tam bir addım hərəkəti
const DRAG_RANGE = 250;

// Ekranın eninə görə hansı yerlər cədvəlinin istifadə olunacağını qaytarır
function getSlotsForScreen() {
  // Ən kiçik ekran birinci yoxlanılır, yoxsa 768px şərti onu da tutar
  if (window.matchMedia('(max-width: 500px)').matches) return SLOTS_MOBILE;
  if (window.matchMedia('(max-width: 768px)').matches) return SLOTS_COMPACT;
  if (window.matchMedia('(max-width: 1024px)').matches) return SLOTS_MEDIUM;
  return SLOTS_WIDE;
}

// İki yer arasında ara dəyər tapır (a-dan b-yə, amount = 0..1)
const mix = (a, b, amount) => a + (b - a) * amount;

// Verilən offset (məs. 0.4) üçün iki qonşu yerin arasından bankanın üslubunu hesablayır
function getCanStyle(offset, slots) {
  const { first, list } = slots;
  const last = first + list.length - 1;
  // Offset cədvəlin sərhədləri arasında saxlanılır (kənardakılar gizli yerdə qalır)
  const clamped = Math.min(last, Math.max(first, offset));
  const position = clamped - first;
  const lowerIndex = Math.min(Math.floor(position), list.length - 2);
  const amount = position - lowerIndex;
  const from = list[lowerIndex];
  const to = list[lowerIndex + 1];

  // Masaüstündə arxaya gedən banka həmişə altda qalır,
  // mobildə ortadakı banka ən üstdə, kənara getdikcə altda
  const zIndex =
    first === -1 && clamped < 0 ? 1 : 10 - Math.round(Math.abs(clamped));

  return {
    left: `${mix(from.left, to.left, amount)}%`,
    top: `${mix(from.top, to.top, amount)}%`,
    height: `${mix(from.height, to.height, amount)}%`,
    opacity: mix(from.opacity, to.opacity, amount),
    zIndex,
    transform: `translate(-50%, -50%) rotate(${mix(
      from.rotate,
      to.rotate,
      amount
    )}deg)`,
  };
}

// Dairədə ən azı bu qədər banka olmalıdır ki, görünən yerlər və hər iki tərəfdəki
// gizli yerlər dolu olsun (mobildə 5 banka görünür + 2 gizli yer)
const MIN_RING_SIZE = 7;

function CanSlider({ eyebrow, description, slideIds, startIndex = 0 }) {
  // slideIds verilibsə yalnız o slaydlar göstərilir (məs. ['blue', 'apricot', 'yellow']),
  // verilməyibsə hamısı
  const slides = slideIds
    ? slideIds.map((id) => allSlides.find((slide) => slide.id === id))
    : allSlides;

  // Banka azdırsa (məs. 3), dairə dolsun deyə bankalar təkrarlanır: 3 -> 6
  const repeatCount = Math.ceil(MIN_RING_SIZE / slides.length);
  const ringSlides = Array.from(
    { length: slides.length * repeatCount },
    (_, index) => slides[index % slides.length]
  );

  // Dairədə hansı bankanın öndə olduğunu saxlayırıq
  const [ringIndex, setRingIndex] = useState(startIndex);
  // Öndəki bankaya uyğun slaydın nömrəsi (yazılar və rənglər üçün)
  const activeIndex = ringIndex % slides.length;
  // Bankalar tutulub sürüşdürülürkən nə qədər yerdəyişdiyini (px) saxlayırıq
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  // Sürüşdürmənin başladığı yer (render tələb etmir, ona görə ref)
  const dragStartX = useRef(0);
  // Masaüstü, laptop və mobil ekranda bankaların yerləşməsi fərqlidir
  const [slots, setSlots] = useState(getSlotsForScreen);

  // Ekran ölçüsü 768px və ya 1024px sərhədini keçəndə cədvəl yenilənir
  useEffect(() => {
    const queries = [
      window.matchMedia('(max-width: 500px)'), // yeni: 500px sərhədi keçiləndə də yenilənsin
      window.matchMedia('(max-width: 768px)'),
      window.matchMedia('(max-width: 1024px)'),
    ];
    const handleChange = () => setSlots(getSlotsForScreen());
    queries.forEach((query) => query.addEventListener('change', handleChange));
    return () =>
      queries.forEach((query) =>
        query.removeEventListener('change', handleChange)
      );
  }, []);

  const activeSlide = slides[activeIndex];
  // "Məhsula bax": bankanın öz səhifəsinə keçir
  const navigate = useNavigate();
  const openProduct = (path) => {
    navigate(path);
    window.scrollTo(0, 0);
  };

  // "Özünə uyğun dadı seç": sağdan açılan menyu
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setIsMenuOpen(false), []);
  // Sonrakı slayd, sonuncudan sonra yenidən birinciyə qayıdır
  const goNext = () => {
    setRingIndex((prev) => (prev + 1) % ringSlides.length);
  };

  // Əvvəlki slayd, birincidən əvvəl sonuncuya keçir
  const goPrev = () => {
    setRingIndex((prev) => (prev - 1 + ringSlides.length) % ringSlides.length);
  };

  // Siçanla və ya barmaqla bankaya toxunanda sürüşdürmə başlayır
  const handlePointerDown = (event) => {
    dragStartX.current = event.clientX;
    setIsDragging(true);
    // Pointer qutudan çıxsa belə hadisələri almağa davam edirik
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  // Sürüşdürərkən bankalar pointer-in arxasınca gedir
  const handlePointerMove = (event) => {
    if (!isDragging) return;
    setDragX(event.clientX - dragStartX.current);
  };

  // Buraxanda: kifayət qədər sürüşübsə slayd dəyişir, yoxsa bankalar yerinə qayıdır
  const handlePointerEnd = () => {
    if (!isDragging) return;
    if (dragX < -SWIPE_THRESHOLD) {
      goNext();
    } else if (dragX > SWIPE_THRESHOLD) {
      goPrev();
    }
    setIsDragging(false);
    setDragX(0);
  };

  // Sürüşdürmənin tam bir addıma nisbəti: sola çəkmək = mənfi, sağa çəkmək = müsbət
  const dragProgress = Math.max(-1, Math.min(1, dragX / DRAG_RANGE));

  return (
    <section className="can-slider">
      {/* Sol rəngli hissə, rəng yumşaq dəyişir */}
      <div
        className="can-slider__color"
        style={{ backgroundColor: activeSlide.background }}
      />

      {/* Yazılar üst-üstə durur, aktivi görünür, qalanları şəffafdır.
          Dəyişəndə köhnə yavaş-yavaş solur, yenisi eyni anda görünür */}
      {slides.map((slide, index) => {
        const isActive = index === activeIndex;

        return (
          <div
            key={slide.id}
            className={
              isActive ? 'can-slider__slide is-active' : 'can-slider__slide'
            }
            style={{ color: slide.textColor }}
            aria-hidden={!isActive}
          >
            <div className="can-slider__content">
              <p className="can-slider__eyebrow">{eyebrow}</p>
              <h2 className="can-slider__title">{slide.title}</h2>
              <p className="can-slider__text">{description}</p>

              <div className="can-slider__buttons">
                <button
                  className="btn"
                  tabIndex={isActive ? 0 : -1}
                  style={{
                    backgroundColor: slide.primaryBg,
                    color: slide.primaryColor,
                  }}
                  onClick={() => openProduct(slide.to)}
                >
                  Məhsula bax
                </button>
                <button
                  className="btn"
                  tabIndex={isActive ? 0 : -1}
                  style={{ backgroundColor: slide.secondaryBg, color: '#fff' }}
                  onClick={() => setIsMenuOpen(true)}
                >
                  Özünə uyğun dadı seç
                </button>
              </div>
            </div>
          </div>
        );
      })}

      {/* Bankalar dairə kimi düzülüb: bütün 5 banka həmişə burada durur,
          yalnız yerləri dəyişir. Tutub sağa-sola çəkmək olar */}
      <div
        className="can-slider__cans"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
      >
        {ringSlides.map((slide, index) => {
          const ringSize = ringSlides.length;
          // Offset-lərin başladığı yer: masaüstündə -1 (arxa),
          // mobildə ortadan sola (dairənin yarısı solda, yarısı sağda)
          const firstOffset =
            slots.first === -1 ? -1 : -Math.floor((ringSize - 1) / 2);
          // Bankanın öndəki banka ilə müqayisədə neçənci yerdə olduğunu tapırıq
          const offset =
            ((((index - ringIndex - firstOffset) % ringSize) + ringSize) %
              ringSize) +
            firstOffset;

          // Sürüşdürərkən bankalar ara vəziyyətlərdən keçir
          const style = getCanStyle(offset + dragProgress, slots);

          return (
            <img
              key={`${slide.id}-${index}`}
              className="can-slider__can"
              src={slide.can}
              alt="Red Bull can"
              draggable={false}
              style={{
                ...style,
                // Sürüşdürərkən gecikmə olmasın, buraxanda yumşaq yerinə otursun
                transition: isDragging ? 'none' : undefined,
              }}
            />
          );
        })}
      </div>

      {/* Oxlar slaydlardan kənardadır, ona görə keçid zamanı yanıb-sönmür */}
      <div className="can-slider__arrows">
        <button
          className="can-slider__arrow"
          onClick={goPrev}
          aria-label="Previous slide"
          style={{ color: activeSlide.textColor }}
        >
          ‹
        </button>
        <button
          className="can-slider__arrow"
          onClick={goNext}
          aria-label="Next slide"
          style={{ color: activeSlide.textColor }}
        >
          ›
        </button>
      </div>
      <FlavorMenu isOpen={isMenuOpen} onClose={closeMenu} />
    </section>
  );
}

export default CanSlider;