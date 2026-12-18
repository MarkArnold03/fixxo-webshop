import React from 'react'
import { NavLink } from 'react-router-dom'
import CollectionCard from './CollectionCard'

const ProductOffer = ({ title, items, reverse = false }) => {
  return (
    <section className={`product-offer${reverse ? ' reverse' : ''}`}>
      <div className="container">
        <h2 className="title">{title}</h2>
        <div className="layout">
          <div className="offer-panel">
            <p className="offer-label">2 for</p>
            <p className="offer-price">USD $29</p>
            <NavLink className="btn-theme" to="/products">SHOP NOW</NavLink>
          </div>
          <div className="product-grid">
            { items.map(item => (<CollectionCard key={item.articleNumber} item={item} />)) }
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProductOffer
