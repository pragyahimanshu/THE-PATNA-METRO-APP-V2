import { NavLink } from 'react-router-dom'
import { MapPinned, Ticket, TrainFront, Wallet, Users, Menu, Globe } from 'lucide-react'
import { NAV_ITEMS } from '../constants/routes.js'

function MainLayout({ children }) {
  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand-wrap">
          <div className="brand-mark"><TrainFront size={18} /></div>
          <div>
            <div className="brand-title">PATNA METRO</div>
            <div className="brand-subtitle">Move through Patna. Without the guesswork.</div>
          </div>
        </div>

        <nav className="desktop-nav" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.path} to={item.path} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="topbar-actions">
          <button type="button" className="icon-button" aria-label="Language selector">
            <Globe size={16} />
          </button>
          <button type="button" className="icon-button" aria-label="Open menu">
            <Menu size={16} />
          </button>
        </div>
      </header>

      <main className="page-shell">{children}</main>

      <footer className="app-footer">
        <div>Developed by Pragya Himanshu, B.Tech CSE</div>
        <a href="https://www.google.com/maps/search/Patna+Metro" target="_blank" rel="noreferrer">
          If available, use Google Maps for live location view
        </a>
      </footer>

      <nav className="mobile-nav" aria-label="Mobile navigation">
        <NavLink to="/" className={({ isActive }) => `mobile-link ${isActive ? 'active' : ''}`}><MapPinned size={16} />Home</NavLink>
        <NavLink to="/plan" className={({ isActive }) => `mobile-link ${isActive ? 'active' : ''}`}><Ticket size={16} />Plan</NavLink>
        <NavLink to="/map" className={({ isActive }) => `mobile-link ${isActive ? 'active' : ''}`}><TrainFront size={16} />Map</NavLink>
        <NavLink to="/stations" className={({ isActive }) => `mobile-link ${isActive ? 'active' : ''}`}><Users size={16} />Stations</NavLink>
        <NavLink to="/fare" className={({ isActive }) => `mobile-link ${isActive ? 'active' : ''}`}><Wallet size={16} />Fare</NavLink>
      </nav>
    </div>
  )
}

export default MainLayout
