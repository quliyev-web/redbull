import React, { useState } from "react";
import "./Header.css";
import { NavLink, useLocation } from "react-router-dom";
import { PiDotsNineBold } from "react-icons/pi";
import { LuUser } from "react-icons/lu";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";
import { IoClose } from "react-icons/io5";
import logo from "../Images/redbul.svg";
import SideRedbull from "../SideRedbull/SideRedbull";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [clicked, setClicked] = useState(null);
  const [hovered, setHovered] = useState(null);
  const [sideOpen, setSideOpen] = useState("drinks");
  const location = useLocation();

  if (location.pathname === "/Account" || location.pathname === "/qeydiyyat") {
    return null;
  }

  return (
    <div className={menuOpen ? "Header menu-open" : "Header"}>
      <div className="hd-container">

        <div className="hd-part-1">
          <div className="hd-first-btn">
            <button className="nav-btn" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <IoClose /> : <PiDotsNineBold />}
            </button>
          </div>
          <div className="hd-logo">
            <NavLink to="/">
              <img src={logo} alt="logo" />
            </NavLink>
          </div>
        </div>

        {!menuOpen && (
          <nav className="hd-part-2">
            <ul className="list">
              <li>
                <div
                  className="dropdown"
                  onMouseEnter={() => setHovered("drinks")}
                  onMouseLeave={() => setHovered(null)}
                >
                  <button
                    className="drop-btn"
                    onClick={() => setClicked(clicked === "drinks" ? null : "drinks")}
                  >
                    Enerji İçkiləri <FiChevronDown className="arrow" />
                  </button>

                  <div className={clicked === "drinks" || hovered === "drinks" ? "drop-menu drinks-menu show" : "drop-menu drinks-menu"}>
                    <NavLink to="/ickiler" className="drop-link first-link" onClick={() => setClicked(null)}>Bütün Red Bull Enerji İçkiləri</NavLink>
                    <NavLink to="/ickiler/klassik" className="drop-link" onClick={() => setClicked(null)}>Red Bull Enerji İçkisi</NavLink>
                    <NavLink to="/ickiler/sekersiz" className="drop-link" onClick={() => setClicked(null)}>Red Bull Şəkərsiz</NavLink>
                    <NavLink to="/ickiler/cesidler" className="drop-link" onClick={() => setClicked(null)}>Red Bull Çeşidlər (Editions)</NavLink>
                  </div>
                </div>
              </li>

              <li>
                <NavLink to="/tedbirler" className={({ isActive }) => (isActive ? "link-active" : "")}>
                  Tədbirlər
                </NavLink>
              </li>

              <li>
                <NavLink to="/atletler" className={({ isActive }) => (isActive ? "link-active" : "")}>
                  Atletlər
                </NavLink>
              </li>

              <li>
                <div
                  className="dropdown"
                  onMouseEnter={() => setHovered("tv")}
                  onMouseLeave={() => setHovered(null)}
                >
                  <button
                    className="drop-btn"
                    onClick={() => setClicked(clicked === "tv" ? null : "tv")}
                  >
                    Red Bull TV <FiChevronDown className="arrow" />
                  </button>

                  <div className={clicked === "tv" || hovered === "tv" ? "drop-menu tv-menu show" : "drop-menu tv-menu"}>
                    <NavLink to="https://www.redbull.tv/tr_TR" className="drop-link" onClick={() => setClicked(null)}>Kəşf et</NavLink>
                    <NavLink to="https://www.redbull.tv/az_AZ/epg" className="drop-link" onClick={() => setClicked(null)}>Hazırda efirdə</NavLink>
                    <NavLink to="https://www.redbull.tv/az_AZ/events" className="drop-link" onClick={() => setClicked(null)}>Canlı tədbirlər</NavLink>
                    <NavLink to="https://www.redbull.tv/az_AZ/partner-channel/rrn:content:tv-partner-channels:7bbfd0ef-86fd-40fd-be46-f245c351b77a" className="drop-link" onClick={() => setClicked(null)}>Premier Padel</NavLink>
                  </div>
                </div>
              </li>
            </ul>
          </nav>
        )}

        <div className="hd-part-3">
          <NavLink to="/Account" className="user-icon">
            <LuUser />
          </NavLink>
        </div>
      </div>

      {menuOpen && (
        <div className="side-menu">
          <div className="side-left">
            <div className="side-logo">
              <NavLink to="/" onClick={() => setMenuOpen(false)}>
                <img src={logo} alt="" />
              </NavLink>
            </div>

            <NavLink to="/" className="side-link" onClick={() => setMenuOpen(false)}>
              Əsas
            </NavLink>

            <button className="side-link side-btn" onClick={() => setSideOpen(sideOpen === "drinks" ? null : "drinks")}>
              Enerji İçkiləri {sideOpen === "drinks" ? <FiChevronUp /> : <FiChevronDown />}
            </button>
            <div className={sideOpen === "drinks" ? "side-drop open" : "side-drop"}>
              <NavLink to="/ickiler" onClick={() => setMenuOpen(false)}>Bütün Red Bull Enerji İçkiləri</NavLink>
              <NavLink to="/ickiler/klassik" onClick={() => setMenuOpen(false)}>Red Bull Enerji İçkisi</NavLink>
              <NavLink to="/ickiler/sekersiz" onClick={() => setMenuOpen(false)}>Red Bull Şəkərsiz</NavLink>
              <NavLink to="/ickiler/cesidler" onClick={() => setMenuOpen(false)}>Red Bull Çeşidlər (Editions)</NavLink>
            </div>

            <NavLink to="/tedbirler" className={({ isActive }) => (isActive ? "side-link side-active" : "side-link")} onClick={() => setMenuOpen(false)}>Tədbirlər</NavLink>
            <NavLink to="/atletler" className={({ isActive }) => (isActive ? "side-link side-active" : "side-link")} onClick={() => setMenuOpen(false)}>Atletlər</NavLink>

            <button className="side-link side-btn" onClick={() => setSideOpen(sideOpen === "tv" ? null : "tv")}>
              Red Bull TV {sideOpen === "tv" ? <FiChevronUp /> : <FiChevronDown />}
            </button>
            <div className={sideOpen === "tv" ? "side-drop open" : "side-drop"}>
              <a href="https://www.redbull.tv/tr_TR" target="_blank" rel="noreferrer">Kəşf et</a>
              <a href="https://www.redbull.tv/az_AZ/epg" target="_blank" rel="noreferrer">Hazırda efirdə</a>
              <a href="https://www.redbull.tv/az_AZ/events" target="_blank" rel="noreferrer">Canlı tədbirlər</a>
              <a href="https://www.redbull.tv/az_AZ/partner-channel/rrn:content:tv-partner-channels:7bbfd0ef-86fd-40fd-be46-f245c351b77a" target="_blank" rel="noreferrer">Premier Padel</a>
            </div>

            <NavLink to="/vakansiyalar" className={({ isActive }) => (isActive ? "side-link side-active" : "side-link")} onClick={() => setMenuOpen(false)}>Vakansiyalar</NavLink>
            <NavLink to="/sirket" className={({ isActive }) => (isActive ? "side-link side-active" : "side-link")} onClick={() => setMenuOpen(false)}>Şirkət</NavLink>
          </div>

          <div className="side-right">
            <SideRedbull setMenuOpen={setMenuOpen} />
          </div>
        </div>
      )}

    </div>
  );
}

export default Header;