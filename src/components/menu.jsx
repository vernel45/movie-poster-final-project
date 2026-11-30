import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBars, faXmark } from '@fortawesome/free-solid-svg-icons'

const Menu = () => {

  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="menu">

      <button
        className="menu__btn"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
      >
        <FontAwesomeIcon
          icon={menuOpen ? faXmark : faBars}
        />
      </button>

      {menuOpen && (
        <div className="menu__links">

          <Link
            to="/"
            className="menu__link"
            onClick={() => setMenuOpen(false)}
          >
            Home
          </Link>

          <Link
            to="/movie"
            className="menu__link"
            onClick={() => setMenuOpen(false)}
          >
            Find Your Movies
          </Link>

        </div>
      )}

    </div>
  )
}

export default Menu