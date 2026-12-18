import React, { useEffect } from 'react'
import { useProductContext } from '../contexts/ProductContext'
import CollectionGrid from '../components/CollectionGrid'
import EndPart from '../components/EndPart'
import Footer from '../components/Footer'
import Header from '../components/Header'
import Middlepart from '../components/Middlepart'
import ProductOffer from '../components/ProductOffer'
import Showcase from '../components/Showcase'

const Home = () => {
  const { featured, latest, popular, getFeaturedAsync, getLatestAsync, getPopularAsync } = useProductContext()

  useEffect(() => {
    getFeaturedAsync()
    getLatestAsync()
    getPopularAsync()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <>
      <Header />
      <Showcase />
      <CollectionGrid title="Featured Products" items={featured} />
      <Middlepart />
      <ProductOffer title="New Products" items={latest} />
      <ProductOffer title="Popular Products" items={popular} reverse />
      <EndPart />
      <Footer />
    </>
  )
}

export default Home
