import React, { useEffect } from 'react'
import { useProductContext } from '../contexts/ProductContext'
import Header from '../components/Header'
import Breadcrumb from '../components/Breadcrumb'
import CollectionGrid from '../components/CollectionGrid'
import Footer from '../components/Footer'

const Products = () => {
  const { all, getAllAsync } = useProductContext()

  useEffect(() => {
    getAllAsync()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <>
      <Header />
      <Breadcrumb currentPage="Products" />
      <CollectionGrid title="Products" items={all} />
      <Footer />
    </>
  )
}

export default Products
