import { useNavigate } from 'react-router-dom';
import './Sustainability.css';
import horseImage from '../../Images/en.gif';

function Sustainability() {
  const navigate = useNavigate();

  return (
    <section className="sustainability">
      <img
        className="sustainability__image"
        src={horseImage}
        alt="Reusable can illustration"
      />

      <div className="sustainability__content">
        <p className="sustainability__eyebrow">DAYANIQLILIQ</p>
        <h2 className="sustainability__title">
          Bir qab bir neçə dəfə istifadə edilə bilər.
        </h2>
        <p className="sustainability__text">
          Dayanıqlılıq Red Bull üçün prioritet sahələrdən biridir. Bu, qablaşdırma
          və qabların düzgün şəkildə idarə olunmasına, eləcə də mümkün olduqda
          onların istehsalı və təchizatı zamanı karbon emissiyasının və enerji
          istifadəsinin azaldılmasına diqqət yetirmək deməkdir.
        </p>
        <button className="btn btn--red sustainability__button" onClick={() => navigate('/dayaniqliq')}>
          Bir bankanın həyat dövrü
        </button>
      </div>
    </section>
  );
}

export default Sustainability;