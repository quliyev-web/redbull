import React from 'react'
import { NavLink } from 'react-router-dom'
import ickiler from '../data/ickiler'
import './pages.css'

// Siyahı səhifəsi: başlıq + kartlar. Hər karta basanda öz səhifəsi açılır.
// /ickiler           => bütün 5 içki
// /ickiler/cesidler  => yalnız 3 çeşid (Blue, Apricot, Yellow)
function IckiList({ title, onlyEditions = false }) {
  const list = onlyEditions ? ickiler.filter((d) => d.edition) : ickiler

  return (
    <div className="page">
      <h1 className="page-title">{title}</h1>

      <div className="page-grid">
        {list.map((d) => (
          <NavLink key={d.id} to={d.to} className="page-card">
            <h3>Red Bull <br /> {d.title}</h3>
            <img src={d.img} alt={`Red Bull ${d.title}`} />
          </NavLink>
        ))}
      </div>
    </div>
  )
}

export default IckiList
