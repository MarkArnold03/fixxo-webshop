import React from 'react'
import { NavLink } from 'react-router-dom'
import StarRating from './StarRating'

const CollectionCard = ({ item }) => {
    return (
        <div className="collection-card">
            <div className="image-section">
                <img src={item.imageUrl} alt={item.name} />
                <div className="product-card">
                    <nav className="icons">
                        <NavLink className="link" to="/compare"><i className="fa-solid fa-code-compare"></i></NavLink>
                        <NavLink className="link" to="/favorites"><i className="fa-regular fa-heart"></i></NavLink>
                        <NavLink className="link" to="/cart"><i className="fa-solid fa-bag-shopping"></i></NavLink>
                    </nav>
                    <NavLink className="btn-theme" to="/products">QUICK VIEW</NavLink>
                </div>
            </div>
            <div className="body-section">
                <p className="body-category">{item.category}</p>
                <p className="body-title">{item.name}</p>
                <div className="body-rating">
                    <StarRating rating={item.starRating} />
                </div>
                <p className="body-price">{item.originalPrice} {item.currency}</p>
            </div>
        </div>
    )
}

export default CollectionCard