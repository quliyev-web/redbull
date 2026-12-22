import React, { useEffect, useRef, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { FiCheck, FiChevronDown, FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import './SideRedbull.css'
import ickiler from '../../data/ickiler'
import maraq1 from "../Images/maraq-1.jpg"
import maraq2 from "../Images/maraq-2.jpg"
import maraq3 from "../Images/maraq-3.jpg"
import maraq4 from "../Images/maraq-4.jpg"
import maraq5 from "../Images/maraq-5.jpg"
import etrafli from "../Images/etrafli.png"
import etrafli2 from "../Images/etrafli2.png"
import etrafli3 from "../Images/etrafli3.png"
import etrafli4 from "../Images/etrafli4.png"
import etrafli5 from "../Images/etrafli5.png"
import etrafli6 from "../Images/etrafli6.png"
import etrafli7 from "../Images/etrafli7.png"
import etrafli8 from "../Images/etrafli8.png"
import etrafli9 from "../Images/etrafli9.png"
import etrafli10 from "../Images/etrafli10.png"
import etrafli11 from "../Images/etrafli11.png"
import etrafli12 from "../Images/etrafli12.png"
import etrafli13 from "../Images/etrafli13.png"
import aze from "../Images/aze.svg"



// İçkilərin siyahısı src/data/ickiler.js-dədir (səhifələr də oradan oxuyur)
const drinks = ickiler

// Bayrağı əlavə etmək üçün: yuxarıda şəkli import et, sonra null yerinə onun adını yaz.
// Məsələn: { name: 'Albania', flag: albFlag },
const countries = [
  { name: 'Azerbaijan', link: '/', flag: aze },
  { name: 'Albania', link: 'https://www.redbull.com/al-sq', flag: null /* bayraq bura */ },
  { name: 'Argentina', link: 'https://www.redbull.com/ar-es', flag: null /* bayraq bura */ },
  { name: 'Australia', link: 'https://www.redbull.com/au-en', flag: null /* bayraq bura */ },
  { name: 'Austria', link: 'https://www.redbull.com/at-de', flag: null /* bayraq bura */ },
  { name: 'Belgium (fr)', link: 'https://www.redbull.com/be-fr', flag: null /* bayraq bura */ },
  { name: 'Belgium (nl)', link: 'https://www.redbull.com/be-nl', flag: null /* bayraq bura */ },
  { name: 'Bosnia and Herzegovina', link: 'https://www.redbull.com/ba-bs', flag: null /* bayraq bura */ },
  { name: 'Brazil', link: 'https://www.redbull.com/br-pt', flag: null /* bayraq bura */ },
  { name: 'Bulgaria', link: 'https://www.redbull.com/bg-bg', flag: null /* bayraq bura */ },
  { name: 'Canada (en)', link: 'https://www.redbull.com/ca-en', flag: null /* bayraq bura */ },
  { name: 'Canada (fr)', link: 'https://www.redbull.com/ca-fr', flag: null /* bayraq bura */ },
  { name: 'Caribbean (en)', link: 'https://www.redbull.com/car-en', flag: null /* bayraq bura */ },
  { name: 'Caribbean (es)', link: 'https://www.redbull.com/car-es', flag: null /* bayraq bura */ },
  { name: 'Chile', link: 'https://www.redbull.com/cl-es', flag: null /* bayraq bura */ },
  { name: 'China', link: 'https://www.redbull.com/cn-zh', flag: null /* bayraq bura */ },
  { name: 'Colombia', link: 'https://www.redbull.com/co-es', flag: null /* bayraq bura */ },
  { name: 'Croatia', link: 'https://www.redbull.com/hr-hr', flag: null /* bayraq bura */ },
  { name: 'Czech Republic', link: 'https://www.redbull.com/cz-cs', flag: null /* bayraq bura */ },
  { name: 'Denmark', link: 'https://www.redbull.com/dk-da', flag: null /* bayraq bura */ },
  { name: 'Dominican Republic', link: 'https://www.redbull.com/do-es', flag: null /* bayraq bura */ },
  { name: 'Egypt', link: 'https://www.redbull.com/eg-en', flag: null /* bayraq bura */ },
  { name: 'Estonia', link: 'https://www.redbull.com/ee-et', flag: null /* bayraq bura */ },
  { name: 'Europe', link: 'https://www.redbull.com/eu-en', flag: null /* bayraq bura */ },
  { name: 'Finland', link: 'https://www.redbull.com/fi-fi', flag: null /* bayraq bura */ },
  { name: 'France', link: 'https://www.redbull.com/fr-fr', flag: null /* bayraq bura */ },
  { name: 'Germany', link: 'https://www.redbull.com/de-de', flag: null /* bayraq bura */ },
  { name: 'Greece', link: 'https://www.redbull.com/gr-el', flag: null /* bayraq bura */ },
  { name: 'Hong Kong', link: 'https://www.redbull.com/hk-zh', flag: null /* bayraq bura */ },
  { name: 'Hungary', link: 'https://www.redbull.com/hu-hu', flag: null /* bayraq bura */ },
  { name: 'India (en)', link: 'https://www.redbull.com/in-en', flag: null /* bayraq bura */ },
  { name: 'India (hi)', link: 'https://www.redbull.com/in-hi', flag: null /* bayraq bura */ },
  { name: 'Indonesia', link: 'https://www.redbull.com/id-id', flag: null /* bayraq bura */ },
  { name: 'International (en)', link: 'https://www.redbull.com/int-en', flag: null /* bayraq bura */ },
  { name: 'International (es)', link: 'https://www.redbull.com/int-es', flag: null /* bayraq bura */ },
  { name: 'Ireland', link: 'https://www.redbull.com/ie-en', flag: null /* bayraq bura */ },
  { name: 'Italy', link: 'https://www.redbull.com/it-it', flag: null /* bayraq bura */ },
  { name: 'Japan', link: 'https://www.redbull.com/jp-ja', flag: null /* bayraq bura */ },
  { name: 'Kazakhstan', link: 'https://www.redbull.com/kz-kk', flag: null /* bayraq bura */ },
  { name: 'Kenya', link: 'https://www.redbull.com/ke-en', flag: null /* bayraq bura */ },
  { name: 'Korea', link: 'https://www.redbull.com/kr-ko', flag: null /* bayraq bura */ },
  { name: 'Latvia', link: 'https://www.redbull.com/lv-lv', flag: null /* bayraq bura */ },
  { name: 'Lithuania', link: 'https://www.redbull.com/lt-lt', flag: null /* bayraq bura */ },
  { name: 'Malaysia', link: 'https://www.redbull.com/my-en', flag: null /* bayraq bura */ },
  { name: 'Mexico', link: 'https://www.redbull.com/mx-es', flag: null /* bayraq bura */ },
  { name: 'Middle East (ar)', link: 'https://www.redbull.com/mea-ar', flag: null /* bayraq bura */ },
  { name: 'Middle East (en)', link: 'https://www.redbull.com/mea-en', flag: null /* bayraq bura */ },
  { name: 'Netherlands', link: 'https://www.redbull.com/nl-nl', flag: null /* bayraq bura */ },
  { name: 'New Zealand', link: 'https://www.redbull.com/nz-en', flag: null /* bayraq bura */ },
  { name: 'Nigeria', link: 'https://www.redbull.com/ng-en', flag: null /* bayraq bura */ },
  { name: 'North Macedonia', link: 'https://www.redbull.com/mk-mk', flag: null /* bayraq bura */ },
  { name: 'Norway', link: 'https://www.redbull.com/no-no', flag: null /* bayraq bura */ },
  { name: 'Pakistan', link: 'https://www.redbull.com/pk-en', flag: null /* bayraq bura */ },
  { name: 'Peru', link: 'https://www.redbull.com/pe-es', flag: null /* bayraq bura */ },
  { name: 'Philippines', link: 'https://www.redbull.com/ph-en', flag: null /* bayraq bura */ },
  { name: 'Poland', link: 'https://www.redbull.com/pl-pl', flag: null /* bayraq bura */ },
  { name: 'Portugal', link: 'https://www.redbull.com/pt-pt', flag: null /* bayraq bura */ },
  { name: 'Romania', link: 'https://www.redbull.com/ro-ro', flag: null /* bayraq bura */ },
  { name: 'Serbia', link: 'https://www.redbull.com/rs-sr', flag: null /* bayraq bura */ },
  { name: 'Singapore', link: 'https://www.redbull.com/sg-en', flag: null /* bayraq bura */ },
  { name: 'Slovakia', link: 'https://www.redbull.com/sk-sk', flag: null /* bayraq bura */ },
  { name: 'Slovenia', link: 'https://www.redbull.com/si-sl', flag: null /* bayraq bura */ },
  { name: 'South Africa', link: 'https://www.redbull.com/za-en', flag: null /* bayraq bura */ },
  { name: 'Spain', link: 'https://www.redbull.com/es-es', flag: null /* bayraq bura */ },
  { name: 'Sweden (en)', link: 'https://www.redbull.com/se-en', flag: null /* bayraq bura */ },
  { name: 'Sweden (sv)', link: 'https://www.redbull.com/se-sv', flag: null /* bayraq bura */ },
  { name: 'Switzerland (de)', link: 'https://www.redbull.com/ch-de', flag: null /* bayraq bura */ },
  { name: 'Switzerland (fr)', link: 'https://www.redbull.com/ch-fr', flag: null /* bayraq bura */ },
  { name: 'Taiwan', link: 'https://www.redbull.com/tw-zh', flag: null /* bayraq bura */ },
  { name: 'Thailand', link: 'https://www.redbull.com/th-th', flag: null /* bayraq bura */ },
  { name: 'Türkiye', link: 'https://www.redbull.com/tr-tr', flag: null /* bayraq bura */ },
  { name: 'Ukraine', link: 'https://www.redbull.com/ua-uk', flag: null /* bayraq bura */ },
  { name: 'United Kingdom', link: 'https://www.redbull.com/gb-en', flag: null /* bayraq bura */ },
  { name: 'United States', link: 'https://www.redbull.com/us-en', flag: null /* bayraq bura */ },
]

function SideRedbull({ setMenuOpen, setCountryBar }) {
  const [country, setCountry] = useState(countries[0])
  const [countryOpen, setCountryOpen] = useState(false)
  const countryRef = useRef(null)

  // siyahıdan kənara klikləyəndə və ya Esc basanda bağlanır
  useEffect(() => {
    if (!countryOpen) return
    const onDown = (e) => {
      if (!countryRef.current.contains(e.target)) setCountryOpen(false)
    }
    const onKey = (e) => {
      if (e.key === 'Escape') setCountryOpen(false)
    }
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [countryOpen])
  const trackRef = useRef(null)
  const [index, setIndex] = useState(0)
  const [maxIndex, setMaxIndex] = useState(0)
  const [step, setStep] = useState(0)

  useEffect(() => {
    const track = trackRef.current
    const calc = () => {
      const cards = track.children
      const r0 = cards[0].getBoundingClientRect()
      const r1 = cards[1].getBoundingClientRect()
      const s = r1.left - r0.left
      const total = (cards.length - 1) * s + r0.width
      const visible = track.clientWidth
      const max = Math.max(0, Math.ceil((total - visible - 1) / s))
      setStep(s)
      setMaxIndex(max)
      setIndex((i) => Math.min(i, max))
    }
    calc()
    const ro = new ResizeObserver(calc)
    ro.observe(track)
    return () => ro.disconnect()
  }, [])

  const drag = useRef({ active: false, startX: 0, moved: false })
  const [dragX, setDragX] = useState(0)
  const [dragging, setDragging] = useState(false)

  const onPointerDown = (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return
    drag.current = { active: true, startX: e.clientX, moved: false, id: e.pointerId }
  }

  const onPointerMove = (e) => {
    const d = drag.current
    if (!d.active) return
    let dx = e.clientX - d.startX
    if (!d.moved && Math.abs(dx) > 5) {
      d.moved = true
      setDragging(true)
      e.currentTarget.setPointerCapture(d.id)
    }
    if (!d.moved) return
    if ((index === 0 && dx > 0) || (index >= maxIndex && dx < 0)) dx = dx / 3
    setDragX(dx)
  }

  const onPointerUp = () => {
    const d = drag.current
    if (!d.active) return
    d.active = false
    if (d.moved && step) {
      const moved = Math.round(-dragX / step)
      const quick = Math.abs(dragX) > 40 && moved === 0
      const next = index + (quick ? (dragX < 0 ? 1 : -1) : moved)
      setIndex(Math.max(0, Math.min(maxIndex, next)))
    }
    setDragX(0)
    setDragging(false)
  }

  const onClickCapture = (e) => {
    if (drag.current.moved) {
      e.preventDefault()
      e.stopPropagation()
      drag.current.moved = false
    }
  }

  const atStart = index === 0
  const atEnd = index >= maxIndex

  return (
    <div className="side-content">
      <div className="sc-head">
        <h2>Red Bull Enerji İçkiləri</h2>
        <NavLink to="/ickiler" className="sc-all" onClick={() => setMenuOpen(false)}>
          Hamısına bax <FiChevronRight />
        </NavLink>
      </div>

      <div className={`sc-slider-wrap ${atStart ? '' : 'shadow-left'}`}>
        <div
          className="sc-slider"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onClickCapture={onClickCapture}
          onDragStart={(e) => e.preventDefault()}
        >
          <div
            className={dragging ? 'sc-track dragging' : 'sc-track'}
            ref={trackRef}
            style={{ transform: `translateX(${-index * step + dragX}px)` }}
          >
            {drinks.map((d) => (
              <NavLink key={d.id} to={d.to} className="drink-card" onClick={() => setMenuOpen(false)}>
                <h3>Red Bull <br /> {d.title}</h3>
                <img src={d.img} alt={`Red Bull ${d.title}`} draggable={false} />
              </NavLink>
            ))}
          </div>
        </div>

        {!atStart && (
          <button className="sc-arrow left" onClick={() => setIndex(Math.max(0, index - 1))}>
            <FiChevronLeft />
          </button>
        )}
        {!atEnd && (
          <button className="sc-arrow right" onClick={() => setIndex(Math.min(maxIndex, index + 1))}>
            <FiChevronRight />
          </button>
        )}
      </div>
      <div>
        <div className="sc-head">
          <h2 className="maraqlar-title">Maraqlar</h2>
          <NavLink to="/maraqlar" target="_blank" className="sc-all" onClick={() => setMenuOpen(false)}>
            Hamısına bax <FiChevronRight />
          </NavLink>
        </div>
        <div className='interest-card-box'>
          <div className='interest-imgs'>
            <NavLink to="/maraqlar/musiqi" className="interest-card" title="Music">
              <img className='int-img' src={maraq1} alt="Music" />
              <h3>Musiqi</h3>
            </NavLink>
          </div>
          <div className='interest-imgs'>
            <NavLink to="/maraqlar/fitnes" className="interest-card" title="Fitnes Training">
              <img className='int-img fitnes-img' src={maraq2} alt="Fitnes" />
              <h3>Fitnes</h3>
            </NavLink>
          </div>
          <div className='interest-imgs'>
            <NavLink to="/maraqlar/oyunlar" className="interest-card" title="Games">
              <img className='int-img' src={maraq3} alt="Games" />
              <h3>Oyunlar</h3>
            </NavLink>
          </div>
          <div className='interest-imgs'>
            <NavLink to="/maraqlar/futbol" className="interest-card" title="Soccer">
              <img className='int-img' src={maraq4} alt="Soccer" />
              <h3>Futbol</h3>
            </NavLink>
          </div>
          <div className='interest-imgs'>
            <NavLink to="/maraqlar/f1" className="interest-card" title="Max Verstappen claimed a first home victory for Red Bull Racing">
              <img className='int-img' src={maraq5} alt="F1" />
              <h3>F1</h3>
            </NavLink>
          </div>  
        </div>
      </div>

      <div>
        <div className="sc-head etrafli-head">
          <h2>Red Bull dünyasından daha ətraflı</h2>
        </div>
        <div className="etrafli-box">
          <div className="etrafli-card">
            <img className="etrafli-img" src={etrafli} alt="AlphaTauri" />
            <div className="etrafli-text">
              <h3>AlphaTauri</h3>
              <p>İnsanın vücuduna da, zəkasına da uyğun gəlir</p>
            </div>
          </div>
          <div className="etrafli-card">
            <img className="etrafli-img" src={etrafli2} alt="Cizgi filmləri" />
            <div className="etrafli-text">
              <h3>Cizgi filmləri</h3>
              <p>Dünya üzre  cizgi filmlərimiz</p>
            </div>
          </div>
          <div className="etrafli-card">
            <img className="etrafli-img" src={etrafli3} alt="Dayanıqlıq" />
            <div className="etrafli-text">
              <h3>Dayanıqlıq</h3>
              <p>Bir qab bir neçə dəfə istifadə edilə bilər.</p>
            </div>
          </div>
          <div className="etrafli-card">
            <img className="etrafli-img" src={etrafli4} alt="Mağaza" />
            <div className="etrafli-text">
              <h3>Mağaza</h3>
              <p>Hərəkatın bir parçası ol</p>
            </div>
          </div>
          <div className="etrafli-card">
            <img className="etrafli-img" src={etrafli5} alt="Red Bull – BORA – Hansgrohe" />
            <div className="etrafli-text">
              <h3>Red Bull – BORA – Hansgrohe</h3>
              <p>Pro Cycling Team</p>
            </div>
          </div>
          <div className="etrafli-card">
            <img className="etrafli-img" src={etrafli6} alt="Red Bull Cliff Diving" />
            <div className="etrafli-text">
              <h3>Red Bull Cliff Diving</h3>
              <p>Incredible aerial acrobatics from up to 27m</p>
            </div>
          </div>
          <div className="etrafli-card">
            <img className="etrafli-img" src={etrafli7} alt="Red Bull Junior Team" />
            <div className="etrafli-text">
              <h3>Red Bull Junior Team</h3>
              <p>Searching for future Formula 1 Champions</p>
            </div>
          </div>
          <div className="etrafli-card">
            <img className="etrafli-img" src={etrafli8} alt="Red Bull Racing" />
            <div className="etrafli-text">
              <h3>Red Bull Racing</h3>
              <p>Formula Bir Komandası</p>
            </div>
          </div>
          <div className="etrafli-card">
            <img className="etrafli-img" src={etrafli9} alt="Red Bull Rookies Cup" />
            <div className="etrafli-text">
              <h3>Red Bull Rookies Cup</h3>
              <p>Searching for future MotoGP Champions</p>
            </div>
          </div>
          <div className="etrafli-card">
            <img className="etrafli-img" src={etrafli10} alt="Red Bull X-Alps" />
            <div className="etrafli-text">
              <h3>Red Bull X-Alps</h3>
              <p>The world's toughest adventure race.</p>
            </div>
          </div>
          <div className="etrafli-card">
            <img className="etrafli-img" src={etrafli11} alt="Sounds of Red Bull" />
            <div className="etrafli-text">
              <h3>Sounds of Red Bull</h3>
              <p>Our production music<br />catalog</p>
            </div>
          </div>
          <div className="etrafli-card">
            <img className="etrafli-img" src={etrafli12} alt="Wingfinder" />
            <div className="etrafli-text">
              <h3>Wingfinder</h3>
              <p>Öz bacarıqlarını kəşf et</p>
            </div>
          </div>
          <div className="etrafli-card">
            <img className="etrafli-img" src={etrafli13} alt="Wings For Life" />
            <div className="etrafli-text">
              <h3>Wings For Life</h3>
              <p>Bir komanda, bir missiya</p>
            </div>
          </div>
        </div>
      </div>

      <div className="country-select" ref={countryRef}>
        {countryOpen && (
          <div className="country-list">
            {countries.map((c) => (
              <a
                key={c.name}
                href={c.link}
                className={c.name === country.name ? 'country-item selected' : 'country-item'}
                onClick={() => {
                  setCountry(c)
                  setCountryOpen(false)
                  setCountryBar(c.link !== '/')   // başqa ölkə seçiləndə yuxarıdakı zolaq çıxır
                }}
              >
                {/* bayraq yeri: şəkil yoxdursa, boş yer qalır */}
                <span className="country-flag">{c.flag && <img src={c.flag} alt="" />}</span>
                {c.name}
                {c.name === country.name && <FiCheck className="country-icon" />}
              </a>
            ))}
          </div>
        )}

        <button
          type="button"
          className="country-btn"
          aria-expanded={countryOpen}
          onClick={() => setCountryOpen(!countryOpen)}
        >
          <span className="country-flag">{country.flag && <img src={country.flag} alt="" />}</span>
          {country.name}
          <FiChevronDown className="country-icon" />
        </button>
      </div>
    </div>
  )
}

export default SideRedbull
