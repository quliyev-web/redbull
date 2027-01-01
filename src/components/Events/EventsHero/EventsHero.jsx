import { useEffect, useRef, useState } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import EventCard from '../EventCard/EventCard';
import events from '../../../data/events';
import heroImage from '../../Images/tedbir-bg.jpg';
import './EventsHero.css';

function EventsHero() {
  // Kartların yana sürüşən qutusu
  const railRef = useRef(null);
  // Başdayıqsa sol ox, sondayıqsa sağ ox gizlənir
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateArrows = () => {
    const rail = railRef.current;
    // Ən çox nə qədər sürüşmək olar: bütün en - görünən en
    const maxScroll = rail.scrollWidth - rail.clientWidth;

    // 5px ehtiyat: brauzer bəzən 0.5px kimi kəsr rəqəm verir
    setCanPrev(rail.scrollLeft > 5);
    setCanNext(rail.scrollLeft < maxScroll - 5);
  };

  // Ekranın eni dəyişəndə də oxları yenidən yoxla
  useEffect(() => {
    updateArrows();
    window.addEventListener('resize', updateArrows);
    return () => window.removeEventListener('resize', updateArrows);
  }, []);

  // direction: 1 = irəli, -1 = geri
  const move = (direction) => {
    const rail = railRef.current;
    // Qonşu iki kartın arası = kartın eni + boşluq
    const step = rail.children[1].offsetLeft - rail.children[0].offsetLeft;
    // Ekrana neçə kart sığır: desktop 4, laptop 3, tablet 2
    const visibleCount = Math.floor(rail.clientWidth / step);

    rail.scrollBy({ left: direction * step * visibleCount, behavior: 'smooth' });
  };

  return (
    <div className="events-hero">
      <div className="events-hero__head">
        <img className="events-hero__image" src={heroImage} alt="" />
        <h1 className="events-hero__title">Tədbirlər</h1>
        <p className="events-hero__text">
          Qlobal miqyaslı Red Bull tədbirlərini kəşf et. Keçmiş və qarşıdan
          gələn tədbirləri görmək üçün tədbirlər təqvimini incələ: qış idmanı,
          rəqs, drift, basketbol və daha çox.
        </p>
      </div>

      <div className="events-hero__slider">
        <div className="events-hero__rail" ref={railRef} onScroll={updateArrows}>
          {events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>

        {canPrev && (
          <button
            type="button"
            className="events-hero__arrow events-hero__arrow--prev"
            aria-label="Əvvəlki tədbirlər"
            onClick={() => move(-1)}
          >
            <FiChevronLeft />
          </button>
        )}
        {canNext && (
          <button
            type="button"
            className="events-hero__arrow events-hero__arrow--next"
            aria-label="Növbəti tədbirlər"
            onClick={() => move(1)}
          >
            <FiChevronRight />
          </button>
        )}
      </div>
    </div>
  );
}

export default EventsHero;