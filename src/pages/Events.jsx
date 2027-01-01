import { useEffect } from 'react';

// Yalnız bu səhifənin komponenti
import EventsHero from '../components/Events/EventsHero/EventsHero';

function Events() {
  // Səhifə açılanda ən yuxarıdan başlasın
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="app">
      <EventsHero />
    </div>
  );
}

export default Events;