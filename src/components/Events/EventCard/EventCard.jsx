import { Link } from 'react-router-dom';
import { FiCalendar, FiEdit, FiRadio } from 'react-icons/fi';
import { LuHistory } from 'react-icons/lu';
import './EventCard.css';

// events.js-dəki status sözünə uyğun yazı və ikon
const statuses = {
    past: { label: 'Keçmiş Tədbirlər', Icon: LuHistory },
    open: { label: 'Registrations open', Icon: FiEdit },
    replay: { label: 'Təkrara Baxmaq', Icon: FiRadio },
};

function EventCard({ event }) {
    // Məs. event.status = 'past' → label = 'Keçmiş Tədbirlər', Icon = LuHistory
    const { label, Icon } = statuses[event.status];

    return (
        <Link to={`/tedbirler/${event.id}`} className="event-card">
            <div className="event-card__media">
                {event.photo && (
                    <img className="event-card__photo" src={event.photo} alt="" />
                )}
                {/* Loqo varsa, üstündəki tünd qat da onunla birlikdə gəlir */}
                {event.logo && (
                    <div className="event-card__shade">
                        <img className="event-card__logo" src={event.logo} alt="" />
                    </div>
                )}
            </div>

            <div className="event-card__info">
                <h2 className="event-card__title">{event.title}</h2>

                <p className="event-card__date">
                    <FiCalendar />
                    {event.date}
                </p>

                {/* Yeri olmayan tədbirdə bu sətir yazılmır, şəkil isə hündürləşir */}
                {event.place && (
                    <p className="event-card__place">
                        <img src={event.flag} alt="" />
                        <span>{event.place}</span>
                    </p>
                )}

                {event.category && (
                    <p className="event-card__category">{event.category}</p>
                )}
            </div>
            <p className="event-card__status">
                <Icon />
                {label}
            </p>
        </Link>
    );
}
export default EventCard;