import React from 'react'

const Footer = () => {
  return (
    <footer>
      <div className="footer">
        <nav id="social-icons" className="icons">
          <a className="icon" href="https://www.facebook.com/"><i className="fab fa-facebook"></i></a>
          <a className="icon" href="https://www.instagram.com/"><i className="fab fa-instagram"></i></a>
          <a className="icon" href="https://www.linkedin.com/"><i className="fab fa-linkedin"></i></a>
          <a className="icon" href="https://www.twitter.com/"><i className="fab fa-twitter"></i></a>
          <a className="icon" href="https://www.google.com/"><i className="fab fa-google"></i></a>
        </nav>
        <nav className="rights">
          <span className="link">© 2023 Fixxo. All rights reserved</span>
        </nav>
      </div>
    </footer>
  )
}

export default Footer
