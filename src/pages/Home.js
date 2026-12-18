import React, { useEffect } from 'react'
import { useProductContext } from '../contexts/ProductContext'
import CollectionGrid from '../components/CollectionGrid'
import EndPart from '../components/EndPart'
import Footer from '../components/Footer'
import Header from '../components/Header'
import LatestProducts from '../components/LatestProducts'
import Middlepart from '../components/Middlepart'
import PopularProducts from '../components/PopularProducts'
import Showcase from '../components/Showcase'

const Home = () => {
  const { featured, getFeaturedAsync, getLatestAsync, getPopularAsync } = useProductContext()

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
      <LatestProducts title="New Products" />
      <PopularProducts title="Popular Products" />
      <EndPart />
      <Footer />
    </>
  )
}

export default Home
