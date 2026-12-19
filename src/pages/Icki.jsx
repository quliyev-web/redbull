import React from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import ickiler from '../data/ickiler'
import './pages.css'

// Bir içkinin səhifəsi. Ünvana baxır (/ickiler/klassik, /ickiler/cesidler/blue ...)
// və data/ickiler.js-də "to"-su həmin ünvan olan içkini göstərir.
function Icki() {
  const { pathname } = useLocation()
  const d = ickiler.find((x) => x.to === pathname)

  if (!d) {
    return (
      <div className="page">
        <h1 className="page-title">İçki tapılmadı</h1>
        <NavLink to="/ickiler" className="page-back">← Bütün içkilər</NavLink>
      </div>
    )
  }

  return (
    <div className="page">
      <NavLink to={d.edition ? '/ickiler/cesidler' : '/ickiler'} className="page-back">
        ← {d.edition ? 'Bütün çeşidlər' : 'Bütün içkilər'}
      </NavLink>

      <div className="page-detail">
        <img src={d.img} alt={`Red Bull ${d.title}`} />
        <div>
          <h1 className="page-title">Red Bull <br /> {d.title}</h1>
          <p className="page-text">{d.text}</p>
        </div>
      </div>
    </div>
  )
}

export default Icki
