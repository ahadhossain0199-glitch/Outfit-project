import React from 'react'
import NavBar from '../NavBar'

import Footer from '../Footer'

const Service = () => {
  return (
    <div >
       <NavBar/>

       <div className="max-w-4xl mx-auto bg-white p-8 rounded-2xl shadow-md mt-10">
      <h1>Our Services</h1>

      <h3>Custom Outfit Design</h3>
      <p>
        We create personalized outfits based on your style and preference.
      </p>

      <h3>Fast Delivery</h3>
      <p>
        Get your favorite outfits delivered quickly and safely.
      </p>

      <h3>Easy Return</h3>
      <p>
        Not satisfied? Enjoy our simple return and exchange policy.
      </p>

      <h3>Customer Support</h3>
      <p>
        Our team is always ready to help you anytime.
      </p>
    </div>

    

<Footer/>

    </div>
  )
}

export default Service
