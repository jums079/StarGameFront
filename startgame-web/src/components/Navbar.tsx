import { NavLink } from 'react-router-dom'

interface NavbarProps {
  favoritesCount: number
}

export function Navbar({ favoritesCount }: NavbarProps) {
  return (
    <header className="nav">
      <div className="nav__inner">
        <NavLink to="/" className="nav__logo" aria-label="StartGame, página inicial">
          <span aria-hidden="true">🎮</span> Start<span className="nav__logo-accent">Game</span>
        </NavLink>

        <nav className="nav__links" aria-label="Principal">
          <NavLink to="/" end className="nav__link">
            Buscar
          </NavLink>
          <NavLink to="/favoritos" className="nav__link">
            Favoritos
            {favoritesCount > 0 && <span className="pill">{favoritesCount}</span>}
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
