import React from 'react'

const services = [
  { icon: 'fa-headset', title: 'Customer Support', text: 'Questions about an order? We answer within a day.' },
  { icon: 'fa-shield-halved', title: 'Secure Payments', text: 'Your card details are encrypted at checkout.' },
  { icon: 'fa-truck', title: 'Free Home Deliveries', text: 'Free delivery on orders over $100.' },
  { icon: 'fa-rotate-left', title: '30 Days Returns', text: 'Changed your mind? Send it back within 30 days.' },
]

const EndPart = () => {
  return (
    <section className="end-part">
      <div className="container">
        <ul className="services">
          { services.map(service => (
            <li key={service.title} className="service">
              <span className="service-icon"><i className={`fa-solid ${service.icon}`} aria-hidden="true"></i></span>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-text">{service.text}</p>
            </li>
          )) }
        </ul>
      </div>
    </section>
  )
}

export default EndPart
