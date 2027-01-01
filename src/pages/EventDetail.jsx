import { useEffect } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import events from '../data/events';

function EventDetail() {
  // Ünvandakı söz: /tedbirler/meo → eventId = 'meo'
  const { eventId } = useParams();
  // events.js-də id-si həmin söz olan tədbiri tap
  const event = events.find((item) => item.id === eventId);

  // Səhifə açılanda ən yuxarıdan başlasın
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [eventId]);

  // Belə tədbir yoxdursa, tədbirlər səhifəsinə qaytar
  if (!event) return <Navigate to="/tedbirler" replace />;

  // Müvəqqəti görünüş. Əsl dizaynı sonra burada yığacağıq
  return (
    <div
      className="app"
      style={{ minHeight: '100vh', padding: '160px 5%', background: '#00162b', color: '#ffffff' }}
    >
      <h1>{event.title}</h1>
      <p>{event.date}</p>
    </div>
  );
}

export default EventDetail;