import { Link } from 'react-router-dom';
import './EditionsHero.css';
import editions from '../../../data/editions';

function EditionsHero() {
  return (
    <div className="editions-hero">
      <p className="editions-hero__eyebrow">HƏR DADA UYĞUN QANADLAAAR</p>
      <h1 className="editions-hero__title">Red Bull Enerji İçkisi Çeşidləri</h1>
      <p className="editions-hero__text">
        Eyni fayda – fərqli dadlar. Red Bull Enerji İçkisi Çeşidləri — eynən Red
        Bull Enerji İçkisi kimi, amma fərqli dadlarla qanadlandırııır.
      </p>

      {/* Object.entries obyekti siyahıya çevirir: [['blue', {...}], ['apricot', {...}], ...].
          Hər banka öz səhifəsinə aparır */}
      <div className="editions-hero__cans">
        {Object.entries(editions).map(([id, edition]) => (
          <Link key={id} to={`/ickiler/cesidler/${id}`}>
            <img src={edition.can} alt={edition.name} />
          </Link>
        ))}
      </div>
    </div>
  );
}

export default EditionsHero;