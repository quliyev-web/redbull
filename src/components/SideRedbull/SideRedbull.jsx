import React, { useEffect, useRef, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import './SideRedbull.css'
import ickiler from '../../data/ickiler'



// İçkilərin siyahısı src/data/ickiler.js-dədir (səhifələr də oradan oxuyur)
const drinks = ickiler

function SideRedbull({ setMenuOpen }) {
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
    </div>
  )
}

export default SideRedbull
