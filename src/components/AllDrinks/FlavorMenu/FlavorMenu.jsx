import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { FiX } from 'react-icons/fi';
import './FlavorMenu.css';
import originalCan from '../../Images/redbull-energy-drink.jpg';
import sugarfreeCan from '../../Images/redbull-sugarfree.jpg';
import blueCan from '../../Images/redbull-blue.jpg';
import apricotCan from '../../Images/redbull-apricot.jpg';
import yellowCan from '../../Images/redbull-yellow.jpg';

const editions = [
  { id: 'blue', name: 'Blue Edition', can: blueCan, color: '#0988b9' },
  { id: 'apricot', name: 'Apricot Edition', can: apricotCan, color: '#f38005' },
  { id: 'yellow', name: 'Yellow Edition', can: yellowCan, color: '#f7c608' },
];

// isOpen: menyu açıqdırmı. onClose: menyunu bağlayan funksiya
function FlavorMenu({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    // Menyu açıqdırsa, arxadakı səhifə scroll olunmasın
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    // Menyu bağlananda hər şeyi əvvəlki halına qaytarırıq
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  // Məhsula klikləyəndə: menyu bağlanır, səhifə yuxarıdan başlayır
  const handleSelect = () => {
    onClose();
    window.scrollTo(0, 0);
  };

  // createPortal menyunu slayderin içindən çıxarıb birbaşa body-yə qoyur.
  // Yoxsa Header və o biri bölmələr onun üstündə qalardı
  return createPortal(
    <div className={isOpen ? 'flavor-menu is-open' : 'flavor-menu'}>
      {/* Tünd fon: klikləyəndə menyu bağlanır */}
      <div className="flavor-menu__overlay" onClick={onClose} />

      <div className="flavor-menu__panel" role="dialog" aria-label="Red Bull Enerji İçkiləri">
        <div className="flavor-menu__top">
          <h2 className="flavor-menu__title">Red Bull Enerji İçkiləri</h2>
          <button className="flavor-menu__close" onClick={onClose} aria-label="Bağla">
            <FiX />
          </button>
        </div>

        <Link
          className="flavor-menu__original"
          to="/ickiler/klassik"
          onClick={handleSelect}
        >
          Orijinal Red Bull
          <img src={originalCan} alt="" />
        </Link>

        <h3 className="flavor-menu__heading">Red Bull Sugarfree</h3>
        <div className="flavor-menu__row">
          <Link
            className="flavor-menu__tile"
            to="/ickiler/sekersiz"
            onClick={handleSelect}
          >
            <img src={sugarfreeCan} alt="Red Bull Sugarfree" />
          </Link>
        </div>

        <h3 className="flavor-menu__heading">Red Bull Enerji İçkisi Çeşidləri</h3>
        <div className="flavor-menu__row">
          {editions.map((edition) => (
            <Link
              key={edition.id}
              className="flavor-menu__tile"
              to={`/ickiler/cesidler/${edition.id}`}
              style={{ backgroundColor: edition.color }}
              onClick={handleSelect}
            >
              <img src={edition.can} alt={edition.name} />
            </Link>
          ))}
        </div>
      </div>
    </div>,
    document.body
  );
}

export default FlavorMenu;