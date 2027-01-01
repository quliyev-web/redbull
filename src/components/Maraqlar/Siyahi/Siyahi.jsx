import React, { useEffect, useState } from 'react';
import './Siyahi.css';
import { NavLink } from 'react-router-dom';
import { FiChevronDown } from 'react-icons/fi';

const bolmeler = [
  {
    ad: 'Culture',
    siyahi: [
      { ad: 'Musiqi', link: '/maraqlar/musiqi' },
      { ad: 'Rəqs', link: '/maraqlar/reqs' },
      { ad: 'Breaking', link: '/maraqlar/breaking' },
      { ad: 'Tədbir və Festival', link: '/maraqlar/festival' },
      { ad: 'MC Battle', link: '/maraqlar/mc-battle' },
    ],
  },
  {
    ad: 'Discover More',
    siyahi: [
      { ad: 'Martial Arts', link: '/maraqlar/martial-arts' },
      { ad: 'Atletika', link: '/maraqlar/atletika' },
      { ad: 'Fitnes', link: '/maraqlar/fitnes' },
      { ad: 'Chess', link: '/maraqlar/chess' },
      { ad: 'Parkur', link: '/maraqlar/parkur' },
      { ad: 'Sərbəst qaçış', link: '/maraqlar/serbest-qacis' },
      { ad: 'Qaçış', link: '/maraqlar/qacis' },
      { ad: 'Dırmanma', link: '/maraqlar/dirmanma' },
      { ad: 'Urban Climbing', link: '/maraqlar/urban-climbing' },
      { ad: 'Tennis', link: '/maraqlar/tennis' },
      { ad: 'Weightlifting', link: '/maraqlar/weightlifting' },
      { ad: 'Futbol', link: '/maraqlar/futbol' },
      { ad: 'Slekleyn', link: '/maraqlar/slekleyn' },
      { ad: 'Azad üslublu Futbol', link: '/maraqlar/azad-uslublu-futbol' },
      { ad: 'Travel', link: '/maraqlar/travel' },
      { ad: 'Skeytbordinq', link: '/maraqlar/skeytbordinq' },
      { ad: 'Basketbol', link: '/maraqlar/basketbol' },
    ],
  },
  {
    ad: 'Winter Sports',
    siyahi: [
      { ad: 'Snoubordinq', link: '/maraqlar/snoubordinq' },
      { ad: 'Xizək', link: '/maraqlar/xizek' },
      { ad: 'Qar Arabası', link: '/maraqlar/qar-arabasi' },
      { ad: 'Snowkayaking', link: '/maraqlar/snowkayaking' },
    ],
  },
  {
    ad: 'Gaming',
    siyahi: [
      { ad: 'Oyunlar', link: '/maraqlar/oyunlar' },
      { ad: 'esports', link: '/maraqlar/esports' },
    ],
  },
  {
    ad: 'Motorsports',
    siyahi: [
      { ad: 'F1', link: '/maraqlar/f1' },
      { ad: 'Motorinq', link: '/maraqlar/motorinq' },
      { ad: 'Drifting', link: '/maraqlar/drifting' },
      { ad: 'Kartinq', link: '/maraqlar/kartinq' },
      { ad: 'MotoGP', link: '/maraqlar/motogp' },
      { ad: 'Moto GP', link: '/maraqlar/moto-gp' },
    ],
  },
  {
    ad: 'Aerial Sports',
    siyahi: [
      { ad: 'B.A.S.E. Tullanma', link: '/maraqlar/base-tullanma' },
      { ad: 'Paraqlaydinq', link: '/maraqlar/paraqlaydinq' },
      { ad: 'Aerobatik Uçuş', link: '/maraqlar/aerobatik-ucus' },
    ],
  },
  {
    ad: 'Water Sports',
    siyahi: [
      { ad: 'Dalış', link: '/maraqlar/dalis' },
      { ad: 'Sörfinq', link: '/maraqlar/sorfinq' },
    ],
  },
  {
    ad: 'Bike',
    siyahi: [
      { ad: 'Dağ velosipedləri', link: '/maraqlar/dag-velosipedleri' },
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
