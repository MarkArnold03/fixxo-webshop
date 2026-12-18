import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'

const Header = () => {
  const [hideMenu, setHideMenu] = useState(true)

  return (
    <header>
      <div className="container">
        <NavLink id="logotype" to="/">Fixxo.</NavLink>
        <div id="menu" className={hideMenu ? 'hide' : ''}>
          <nav id="menu-links" className="links">
            <NavLink className="link" to="/">Home</NavLink>
            <NavLink className="link" to="/products">Products</NavLink>
            <NavLink className="link" to="/contacts">Contacts</NavLink>
          </nav>
          <nav id="menu-icons" className="icons">
            <NavLink className="link" to="/search"><i className="fa-solid fa-magnifying-glass"></i></NavLink>
            <NavLink className="link" to="/compare"><i className="fa-solid fa-code-compare"></i></NavLink>
            <NavLink className="link" to="/favorites"><i className="fa-regular fa-heart"></i><span className="menu-badge">12</span></NavLink>
            <NavLink className="link" to="/cart"><i className="fa-solid fa-bag-shopping"></i><span className="menu-badge">12</span></NavLink>
            <NavLink className="link ms-5" to="/account"><i className="fa-regular fa-user"></i></NavLink>
          </nav>
        </div>
        <div id="toggle-icon" className="icons">
          <button className="link" onClick={() => setHideMenu(!hideMenu)} ><i className="fa-solid fa-bars"></i></button>
        </div>

      </div>
    </header>
  )
}

export default Header