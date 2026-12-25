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
import alban from "../Images/albaniya.svg"
import arg from "../Images/ARgen.svg"
import aust from "../Images/AUSTralia.svg"
import atirya from "../Images/AusTirya.svg"
import bel from "../Images/BEL.svg"
import bosna from "../Images/cosmos-flag-BA.svg"
import brazil from "../Images/cosmos-flag-BR.svg"
import bulgar from "../Images/cosmos-flag-BG.svg"
import canada from "../Images/cosmos-flag-CA.svg"
import int from "../Images/cosmos-flag-INT.svg"
import chile from "../Images/cosmos-flag-CL.svg"
import columbia from "../Images/cosmos-flag-CO.svg"
import chin from "../Images/cosmos-flag-CN.svg"
import crt from "../Images/cosmos-flag-HR.svg"
import cehz from "../Images/cosmos-flag-CZ.svg"
import dk from "../Images/cosmos-flag-DK.svg"
import domink from "../Images/cosmos-flag-DO.svg"
import eg from "../Images/cosmos-flag-EG.svg"
import estonya from "../Images/cosmos-flag-EE.svg"
import europa from "../Images/cosmos-flag-EU.svg"
import fillandia from "../Images/cosmos-flag-FI.svg"
import franch from "../Images/cosmos-flag-FR.svg"
import germany from "../Images/cosmos-flag-DE.svg"
import greec from "../Images/cosmos-flag-GR.svg"
import hong from "../Images/cosmos-flag-HK.svg"
import hun from "../Images/cosmos-flag-HU.svg"
import india from "../Images/cosmos-flag-IN.svg"
import ind from "../Images/cosmos-flag-ID.svg"
import espan from "../Images/cosmos-flag-ES.svg"
import irl from "../Images/cosmos-flag-IE.svg"
import ita from "../Images/cosmos-flag-IT.svg"
import jap from "../Images/cosmos-flag-JP.svg"
import kazak from "../Images/cosmos-flag-KZ.svg"
import kenya from "../Images/cosmos-flag-KE.svg"
import korea from "../Images/cosmos-flag-KR.svg"  
import litva from "../Images/cosmos-flag-LV.svg"  
import lithum from "../Images/cosmos-flag-LT.svg"  
import mal from "../Images/cosmos-flag-MY.svg"  
import mexcio from "../Images/cosmos-flag-MX.svg"  
import ner from "../Images/cosmos-flag-NL.svg"  
import nev from "../Images/cosmos-flag-NZ.svg"  
import nijerya from "../Images/cosmos-flag-NG.svg"  
import mak from "../Images/cosmos-flag-MK.svg"  
import nor from "../Images/cosmos-flag-NO.svg"  
import pakistan from "../Images/cosmos-flag-PK.svg"  
import peru from "../Images/cosmos-flag-PE.svg"  
import phli from "../Images/cosmos-flag-PH.svg"  
import pol from "../Images/cosmos-flag-PL.svg"  
import ptg from "../Images/cosmos-flag-PT.svg"  
import rom from "../Images/cosmos-flag-RO.svg"  
import srb from "../Images/cosmos-flag-RS.svg"  
import sing from "../Images/cosmos-flag-SG.svg"  
import slovek from "../Images/cosmos-flag-SK.svg"  
import slovenya from "../Images/cosmos-flag-SI.svg"  
import afri from "../Images/cosmos-flag-ZA.svg"  
import swden from "../Images/cosmos-flag-SE.svg"  
import swit from "../Images/cosmos-flag-CH.svg"  
import thl from "../Images/cosmos-flag-TH.svg"  
import trk from "../Images/cosmos-flag-TR.svg"  
import ukr from "../Images/cosmos-flag-UA.svg"  
import ing from "../Images/cosmos-flag-GB.svg"  
import usa from "../Images/cosmos-flag-US.svg"  



// İçkilərin siyahısı src/data/ickiler.js-dədir (səhifələr də oradan oxuyur)
const drinks = ickiler

// Bayrağı əlavə etmək üçün: yuxarıda şəkli import et, sonra null yerinə onun adını yaz.
// Məsələn: { name: 'Albania', flag: albFlag },
const countries = [
  { name: 'Azerbaijan', link: '/', flag: aze },
  { name: 'Albania', link: 'https://www.redbull.com/al-sq', flag: alban},
  { name: 'Argentina', link: 'https://www.redbull.com/ar-es', flag: arg},
  { name: 'Australia', link: 'https://www.redbull.com/au-en', flag: aust },
  { name: 'Austria', link: 'https://www.redbull.com/at-de', flag: atirya },
  { name: 'Belgium (fr)', link: 'https://www.redbull.com/be-fr', flag: bel},
  { name: 'Belgium (nl)', link: 'https://www.redbull.com/be-nl', flag: bel },
  { name: 'Bosnia and Herzegovina', link: 'https://www.redbull.com/ba-bs', flag: bosna  },
  { name: 'Brazil', link: 'https://www.redbull.com/br-pt', flag: brazil },
  { name: 'Bulgaria', link: 'https://www.redbull.com/bg-bg', flag: bulgar },
  { name: 'Canada (en)', link: 'https://www.redbull.com/ca-en', flag: canada },
  { name: 'Canada (fr)', link: 'https://www.redbull.com/ca-fr', flag: canada },
  { name: 'Caribbean (en)', link: 'https://www.redbull.com/car-en', flag: int  },
  { name: 'Caribbean (es)', link: 'https://www.redbull.com/car-es', flag: int },
  { name: 'Chile', link: 'https://www.redbull.com/cl-es', flag: chile },
  { name: 'China', link: 'https://www.redbull.com/cn-zh', flag: chin },
  { name: 'Colombia', link: 'https://www.redbull.com/co-es', flag: columbia },
  { name: 'Croatia', link: 'https://www.redbull.com/hr-hr', flag: crt },
  { name: 'Czech Republic', link: 'https://www.redbull.com/cz-cs', flag: cehz },
  { name: 'Denmark', link: 'https://www.redbull.com/dk-da', flag: dk },
  { name: 'Dominican Republic', link: 'https://www.redbull.com/do-es', flag: domink  },
  { name: 'Egypt', link: 'https://www.redbull.com/eg-en', flag: eg },
  { name: 'Estonia', link: 'https://www.redbull.com/ee-et', flag: estonya },
  { name: 'Europe', link: 'https://www.redbull.com/eu-en', flag: europa },
  { name: 'Finland', link: 'https://www.redbull.com/fi-fi', flag: fillandia },
  { name: 'France', link: 'https://www.redbull.com/fr-fr', flag: franch },
  { name: 'Germany', link: 'https://www.redbull.com/de-de', flag: germany },
  { name: 'Greece', link: 'https://www.redbull.com/gr-el', flag: greec  },
  { name: 'Hong Kong', link: 'https://www.redbull.com/hk-zh', flag: hong },
  { name: 'Hungary', link: 'https://www.redbull.com/hu-hu', flag: hun },
  { name: 'India (en)', link: 'https://www.redbull.com/in-en', flag: india},
  { name: 'India (hi)', link: 'https://www.redbull.com/in-hi', flag: india },
  { name: 'Indonesia', link: 'https://www.redbull.com/id-id', flag : ind},
  { name: 'International (en)', link: 'https://www.redbull.com/int-en', flag : int },
  { name: 'International (es)', link: 'https://www.redbull.com/int-es', flag : espan },
  { name: 'Ireland', link: 'https://www.redbull.com/ie-en', flag: irl },
  { name: 'Italy', link: 'https://www.redbull.com/it-it', flag: ita },
  { name: 'Japan', link: 'https://www.redbull.com/jp-ja', flag: jap },
  { name: 'Kazakhstan', link: 'https://www.redbull.com/kz-kk', flag: kazak },
  { name: 'Kenya', link: 'https://www.redbull.com/ke-en', flag: kenya },
  { name: 'Korea', link: 'https://www.redbull.com/kr-ko', flag: korea },
  { name: 'Latvia', link: 'https://www.redbull.com/lv-lv', flag: litva },
  { name: 'Lithuania', link: 'https://www.redbull.com/lt-lt', flag: lithum },
  { name: 'Malaysia', link: 'https://www.redbull.com/my-en', flag: mal },
  { name: 'Mexico', link: 'https://www.redbull.com/mx-es', flag: mexcio },
  { name: 'Middle East (ar)', link: 'https://www.redbull.com/mea-ar', flag: int },
  { name: 'Middle East (en)', link: 'https://www.redbull.com/mea-en', flag: int },
  { name: 'Netherlands', link: 'https://www.redbull.com/nl-nl', flag: ner },
  { name: 'New Zealand', link: 'https://www.redbull.com/nz-en', flag: nev },
  { name: 'Nigeria', link: 'https://www.redbull.com/ng-en', flag: nijerya  },
  { name: 'North Macedonia', link: 'https://www.redbull.com/mk-mk', flag: mak },
  { name: 'Norway', link: 'https://www.redbull.com/no-no', flag: nor },
  { name: 'Pakistan', link: 'https://www.redbull.com/pk-en', flag: pakistan },
  { name: 'Peru', link: 'https://www.redbull.com/pe-es', flag: peru },
  { name: 'Philippines', link: 'https://www.redbull.com/ph-en', flag: phli },
  { name: 'Poland', link: 'https://www.redbull.com/pl-pl', flag: pol },
  { name: 'Portugal', link: 'https://www.redbull.com/pt-pt', flag: ptg },
  { name: 'Romania', link: 'https://www.redbull.com/ro-ro', flag: rom },
  { name: 'Serbia', link: 'https://www.redbull.com/rs-sr', flag: srb },
  { name: 'Singapore', link: 'https://www.redbull.com/sg-en', flag: sing },
  { name: 'Slovakia', link: 'https://www.redbull.com/sk-sk', flag: slovek },
  { name: 'Slovenia', link: 'https://www.redbull.com/si-sl', flag: slovenya },
  { name: 'South Africa', link: 'https://www.redbull.com/za-en', flag: afri },
  { name: 'Spain', link: 'https://www.redbull.com/es-es', flag: espan  },
  { name: 'Sweden (en)', link: 'https://www.redbull.com/se-en', flag: swden  },
  { name: 'Sweden (sv)', link: 'https://www.redbull.com/se-sv', flag: swden },
  { name: 'Switzerland (de)', link: 'https://www.redbull.com/ch-de', flag: swit },
  { name: 'Switzerland (fr)', link: 'https://www.redbull.com/ch-fr', flag: swit },
  { name: 'Taiwan', link: 'https://www.redbull.com/tw-zh', flag: int },
  { name: 'Thailand', link: 'https://www.redbull.com/th-th', flag: thl },
  { name: 'Türkiye', link: 'https://www.redbull.com/tr-tr', flag: trk },
  { name: 'Ukraine', link: 'https://www.redbull.com/ua-uk', flag: ukr },
  { name: 'United Kingdom', link: 'https://www.redbull.com/gb-en', flag: ing },
  { name: 'United States', link: 'https://www.redbull.com/us-en', flag: usa },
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

  // planşetdə "daha ətraflı" kartları: oxlar 2 kart sürüşdürür
  const etrafliRef = useRef(null)
  const [etrafliStart, setEtrafliStart] = useState(true)
  const [etrafliEnd, setEtrafliEnd] = useState(false)

  const onEtrafliScroll = () => {
    const box = etrafliRef.current
    setEtrafliStart(box.scrollLeft < 5)
    setEtrafliEnd(box.scrollLeft > box.scrollWidth - box.clientWidth - 5)
  }

  const slideEtrafli = (dir) => {
    const box = etrafliRef.current
    const cardStep = box.children[1].offsetLeft - box.children[0].offsetLeft
    box.scrollBy({ left: dir * 2 * cardStep, behavior: 'smooth' })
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
            <NavLink to="/maraqlar/musiqi" className="interest-card" title="Music" onClick={() => setMenuOpen(false)}>
              <img className='int-img' src={maraq1} alt="Music" />
              <h3>Musiqi</h3>
            </NavLink>
          </div>
          <div className='interest-imgs'>
            <NavLink to="/maraqlar/fitnes" className="interest-card" title="Fitnes Training" onClick={() => setMenuOpen(false)}>
              <img className='int-img fitnes-img' src={maraq2} alt="Fitnes" />
              <h3>Fitnes</h3>
            </NavLink>
          </div>
          <div className='interest-imgs'>
            <NavLink to="/maraqlar/oyunlar" className="interest-card" title="Games" onClick={() => setMenuOpen(false)}>
              <img className='int-img' src={maraq3} alt="Games" />
              <h3>Oyunlar</h3>
            </NavLink>
          </div>
          <div className='interest-imgs'>
            <NavLink to="/maraqlar/futbol" className="interest-card" title="Soccer" onClick={() => setMenuOpen(false)}>
              <img className='int-img' src={maraq4} alt="Soccer" />
              <h3>Futbol</h3>
            </NavLink>
          </div>
          <div className='interest-imgs'>
            <NavLink to="/maraqlar/f1" className="interest-card" title="Max Verstappen claimed a first home victory for Red Bull Racing" onClick={() => setMenuOpen(false)}>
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
        <div className="etrafli-wrap">
          <div className="etrafli-box" ref={etrafliRef} onScroll={onEtrafliScroll}>
            <div className="etrafli-card">
              <a href="https://alphatauri.com" className="etrafli-link">
                <img className="etrafli-img" src={etrafli} alt="AlphaTauri" />
                <div className="etrafli-text">
                  <h3>AlphaTauri</h3>
                  <p>İnsanın vücuduna da, zəkasına da uyğun gəlir</p>
                </div>
              </a>
            </div>
            <NavLink to="/cizgi-filmleri" className="etrafli-nav" onClick={() => setMenuOpen(false)}>
              <div className="etrafli-card">
                <img className="etrafli-img" src={etrafli2} alt="Cizgi filmləri" />
                <div className="etrafli-text">
                  <h3>Cizgi filmləri</h3>
                  <p>Dünya üzre  cizgi filmlərimiz</p>
                </div>
              </div>
            </NavLink>
            <NavLink to="/dayaniqliq" className="etrafli-nav" onClick={() => setMenuOpen(false)}>
              <div className="etrafli-card">
                <img className="etrafli-img" src={etrafli3} alt="Dayanıqlıq" />
                <div className="etrafli-text">
                  <h3>Dayanıqlıq</h3>
                  <p>Bir qab bir neçə dəfə istifadə edilə bilər.</p>
                </div>
              </div>
            </NavLink>
            <div className="etrafli-card">
              <a href="https://www.redbullshop.com" className="etrafli-link">
                <img className="etrafli-img" src={etrafli4} alt="Mağaza" />
                <div className="etrafli-text">
                  <h3>Mağaza</h3>
                  <p>Hərəkatın bir parçası ol</p>
                </div>
              </a>
            </div>
            <div className="etrafli-card">
              <a href="https://www.redbullborahansgrohe.com/en" className="etrafli-link">
                <img className="etrafli-img" src={etrafli5} alt="Red Bull – BORA – Hansgrohe" />
                <div className="etrafli-text">
                  <h3>Red Bull – BORA – Hansgrohe</h3>
                  <p>Pro Cycling Team</p>
                </div>
              </a>
            </div>
            <div className="etrafli-card">
              <a href="https://www.redbull.com/int-en/event-series/red-bull-cliff-diving" className="etrafli-link">
                <img className="etrafli-img" src={etrafli6} alt="Red Bull Cliff Diving" />
                <div className="etrafli-text">
                  <h3>Red Bull Cliff Diving</h3>
                  <p>Incredible aerial acrobatics from up to 27m</p>
                </div>
              </a>
            </div>
            <div className="etrafli-card">
              <a href="https://www.redbull.com/int-en/juniorteam/about" className="etrafli-link">
                <img className="etrafli-img" src={etrafli7} alt="Red Bull Junior Team" />
                <div className="etrafli-text">
                  <h3>Red Bull Junior Team</h3>
                  <p>Searching for future Formula 1 Champions</p>
                </div>
              </a>
            </div>
            <div className="etrafli-card">
              <a href="https://www.redbullracing.com" className="etrafli-link">
                <img className="etrafli-img" src={etrafli8} alt="Red Bull Racing" />
                <div className="etrafli-text">
                  <h3>Red Bull Racing</h3>
                  <p>Formula Bir Komandası</p>
                </div>
              </a>
            </div>
            <div className="etrafli-card">
              <a href="https://www.redbull.com/int-en/rookiescup" className="etrafli-link">
                <img className="etrafli-img" src={etrafli9} alt="Red Bull Rookies Cup" />
                <div className="etrafli-text">
                  <h3>Red Bull Rookies Cup</h3>
                  <p>Searching for future MotoGP Champions</p>
                </div>
              </a>
            </div>
            <div className="etrafli-card">
              <a href="https://www.redbullxalps.com" className="etrafli-link">
                <img className="etrafli-img" src={etrafli10} alt="Red Bull X-Alps" />
                <div className="etrafli-text">
                  <h3>Red Bull X-Alps</h3>
                  <p>The world's toughest adventure race.</p>
                </div>
              </a>
            </div>
            <div className="etrafli-card">
              <a href="https://www.soundsofredbull.com" className="etrafli-link">
                <img className="etrafli-img" src={etrafli11} alt="Sounds of Red Bull" />
                <div className="etrafli-text">
                  <h3>Sounds of Red Bull</h3>
                  <p>Our production music <br />catalog</p>
                </div>
              </a>
            </div>
            <div className="etrafli-card">
              <a href="https://www.redbull.com/int-en/wingfinder" className="etrafli-link">
                <img className="etrafli-img" src={etrafli12} alt="Wingfinder" />
                <div className="etrafli-text">
                  <h3>Wingfinder</h3>
                  <p>Öz bacarıqlarını kəşf et</p>
                </div>
              </a>
            </div>
            <div className="etrafli-card">
              <a href="https://www.wingsforlife.com" className="etrafli-link">
                <img className="etrafli-img" src={etrafli13} alt="Wings For Life" />
                <div className="etrafli-text">
                  <h3>Wings For Life</h3>
                  <p>Bir komanda, bir missiya</p>
                </div>
              </a>
            </div>
          </div>

          {!etrafliStart && (
            <button type="button" className="etrafli-arrow left" aria-label="Əvvəlki" onClick={() => slideEtrafli(-1)}>
              <FiChevronLeft />
            </button>
          )}
          {!etrafliEnd && (
            <button type="button" className="etrafli-arrow right" aria-label="Növbəti" onClick={() => slideEtrafli(1)}>
              <FiChevronRight />
            </button>
          )}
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
