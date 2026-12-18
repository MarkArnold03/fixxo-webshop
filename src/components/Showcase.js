import React from 'react'
import { NavLink } from 'react-router-dom'
import ShowcaseImg from '../assets/images/showcase-img.png'

const Showcase = () => {
  return (
    <section className="showcase">
        <div className="container">
              <div className="content">
                  <div className="title-2">GET UP TO 40% OFF</div>
                  <div className="title-1">Don't Miss This Opportunity</div>
                  <div className="title-3">Online shopping free home delivery over $100</div>
                  <NavLink className="btn-theme" to="/products">SHOP NOW</NavLink>
              </div>
              <img src={ShowcaseImg} alt="Model wearing the featured collection" />
        </div>
    </section>
  )
}

export default Showcase