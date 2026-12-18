import React from 'react'
import { NavLink } from 'react-router-dom'
import { useProductContext } from '../contexts/ProductContext'
import CollectionCard from './CollectionCard'

const LatestProducts = ({ title }) => {
    const {latest} = useProductContext()
  return (
    <section className="latestproducts">
      <div className="latestcontainer"> 
        <div className="column-1">
            <div className="content">
                <div className="title-2">2 FOR USD $29</div>
                 <NavLink className="btn-offer" to="/products">{title}</NavLink>
            </div>
        </div>
        <div className="column-2">
        
            <div className="container">
                  <div  className="product-grid">
                  { latest.map(item => (<CollectionCard key={item.articleNumber} item={item} />)) }       
                  </div>
              </div>
            </div>
        </div>
</section>
  )
}

export default LatestProducts