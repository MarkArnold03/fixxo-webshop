import React from 'react'
import ContactForm from '../components/ContactForm'
import Breadcrumb from '../components/Breadcrumb'
import GoogleMaps from '../components/GoogleMaps'
import Header from '../components/Header'
import Footer from '../components/Footer'

const Contacts = () => {
  return (
    <>
      <Header />
      <Breadcrumb currentPage="Contacts" />
      <GoogleMaps />
      <ContactForm />
      <Footer />
    </>
  )
}

export default Contacts