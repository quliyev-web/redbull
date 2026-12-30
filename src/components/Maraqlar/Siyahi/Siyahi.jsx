import React, { useEffect, useState } from 'react';
import './Siyahi.css';
import { NavLink } from 'react-router-dom';
import { FiChevronDown } from 'react-icons/fi';

const bolmeler = [
  {
    ad: 'Discover More',
    siyahi: [
      { ad: 'Martial Arts' },
      { ad: 'Atletika' },
      { ad: 'Fitnes', link: '/maraqlar/fitnes' },
      { ad: 'Chess' },
      { ad: 'Parkur' },
      { ad: 'Sərbəst qaçış' },
      { ad: 'Qaçış' },
      { ad: 'Dırmanma' },
      { ad: 'Urban Climbing' },
      { ad: 'Tennis' },
      { ad: 'Weightlifting' },
      { ad: 'Futbol', link: '/maraqlar/futbol' },
      { ad: 'Slekleyn' },
      { ad: 'Azad üslublu Futbol' },
      { ad: 'Travel' },
      { ad: 'Skeytbordinq' },
      { ad: 'Basketbol' },
    ],
  },
  {
    ad: 'Winter Sports',
    siyahi: [
      { ad: 'Snoubordinq' },
      { ad: 'Xizək' },
      { ad: 'Qar Arabası' },
      { ad: 'Snowkayaking' },
    ],
  },
  {
    ad: 'Gaming',
    siyahi: [
      { ad: 'Oyunlar', link: '/maraqlar/oyunlar' },
      { ad: 'esports' },
    ],
  },
  {
    ad: 'Culture',
    siyahi: [
      { ad: 'Musiqi', link: '/maraqlar/musiqi' },
      { ad: 'Rəqs' },
      { ad: 'Breaking' },
      { ad: 'Tədbir və Festival' },
      { ad: 'MC Battle' },
    ],
  },
  {
    ad: 'Motorsports',
    siyahi: [
      { ad: 'F1', link: '/maraqlar/f1' },
      { ad: 'Motorinq' },
      { ad: 'Drifting' },
      { ad: 'Kartinq' },
      { ad: 'MotoGP' },
      { ad: 'Moto GP' },
    ],
  },
  {
    ad: 'Aerial Sports',
    siyahi: [
      { ad: 'B.A.S.E. Tullanma' },
      { ad: 'Paraqlaydinq' },
      { ad: 'Aerobatik Uçuş' },
    ],
  },
  {
    ad: 'Water Sports',
    siyahi: [
      { ad: 'Dalış' },
      { ad: 'Sörfinq' },
    ],
  },
  {
    ad: 'Bike',
    siyahi: [
      { ad: 'Dağ velosipedləri' },
    ],
  },
];

const BOYUK = 8;
const MOBIL = 5;

function Bolme({ ad, siyahi }) {
  const [aciq, setAciq] = useState(false);
  const say = siyahi.length;

  const sinif = (i) => {
    if (i >= BOYUK) return 'siyahi-gizli';
    if (i >= MOBIL) return 'siyahi-gizli-mobil';
    return '';
  };

  return (
    <section className={aciq ? 'siyahi-bolme aciq' : 'siyahi-bolme'}>
      <h2>{ad}</h2>
      <ul>
        {siyahi.map((s, i) => (
          <li key={s.ad} className={sinif(i)}>
            {s.link ? (
              <NavLink to={s.link} className="siyahi-link">{s.ad}</NavLink>
            ) : (
              <span className="siyahi-link">{s.ad}</span>
            )}
          </li>
        ))}

        {say > MOBIL && (
          <li className={say > BOYUK ? '' : 'siyahi-yalniz-mobil'}>
            <button
              type="button"
              className="siyahi-btn"
              aria-expanded={aciq}
              onClick={() => setAciq(!aciq)}
            >
              {aciq ? (
                'Show less'
              ) : (
                <>
                  <span className="siyahi-say">{say - BOYUK} more</span>
                  <span className="siyahi-say-mobil">{say - MOBIL} more</span>
                </>
              )}
              <FiChevronDown />
            </button>
          </li>
        )}
      </ul>
    </section>
  );
}

function Siyahi() {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Siyahı';
    return () => {
      document.title = 'Red Bull Energy Drink – Qanadlandırııır';
    };
  }, []);

  return (
    <div className="siyahi">
      <div className="siyahi-qutu">
        {bolmeler.map((b) => (
          <Bolme key={b.ad} ad={b.ad} siyahi={b.siyahi} />
        ))}
      </div>
    </div>
  );
}

export default Siyahi;
