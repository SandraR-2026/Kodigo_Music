import { Link, NavLink } from 'react-router-dom'
import '../styles/Navbar.css'

function Navbar() {
  const getLinkClassName = ({ isActive }) =>
    isActive ? 'navbar__link navbar__link--active' : 'navbar__link'

  return (
    <header className="navbar">
      <nav className="container navbar__content" aria-label="Navegación principal">
        <Link to="/" className="navbar__brand">
          <span className="navbar__logo" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
            </svg>
          </span>
          <span>Kodigo Music</span>
        </Link>

        <ul className="navbar__links">
          <li>
            <NavLink to="/" end className={getLinkClassName}>
              Inicio
            </NavLink>
          </li>
          <li>
            <NavLink to="/biblioteca" className={getLinkClassName}>
              Biblioteca
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  )
}

export default Navbar
