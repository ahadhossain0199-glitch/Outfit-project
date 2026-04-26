import React from 'react'
import NavBar from '../NavBar'
import Banner from '../Banner'
import Footer from '../Footer'

const About = () => {
  return (
    <>
     <NavBar/>

      <div className=" bg-gray-100 py-10 px-5">
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-2xl shadow-md">
        
        <h1 className="text-3xl font-bold text-center mb-6">
          About Us
        </h1>

        <p className="text-gray-700 text-lg leading-relaxed mb-4">
          Welcome to <span className="font-semibold">Your Brand</span>, your
          trusted destination for stylish and affordable outfits. We believe
          fashion is a way to express your personality and confidence.
        </p>

        <p className="text-gray-700 text-lg leading-relaxed mb-4">
          Our collection includes modern, trendy, and comfortable clothing
          designed for everyday wear. Whether you're looking for casual,
          streetwear, or something unique, we have something for everyone.
        </p>

        <p className="text-gray-700 text-lg leading-relaxed">
          Our mission is to provide high-quality fashion at affordable prices
          while ensuring the best shopping experience for our customers.
        </p>

      </div>
    </div>

     <div className=" bg-gray-100 py-10 px-5">
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-2xl shadow-md">
        
        <h1 className="text-3xl font-bold text-center mb-6">
          About Us
        </h1>

        <p className="text-gray-700 text-lg leading-relaxed mb-4">
          Welcome to <span className="font-semibold">Your Brand</span>, your
          trusted destination for stylish and affordable outfits. We believe
          fashion is a way to express your personality and confidence.
        </p>

        <p className="text-gray-700 text-lg leading-relaxed mb-4">
          Our collection includes modern, trendy, and comfortable clothing
          designed for everyday wear. Whether you're looking for casual,
          streetwear, or something unique, we have something for everyone.
        </p>

        <p className="text-gray-700 text-lg leading-relaxed">
          Our mission is to provide high-quality fashion at affordable prices
          while ensuring the best shopping experience for our customers.
        </p>

      </div>
    </div>
   <Banner/>
   <Footer/>

    
 


    </>
  )
}

export default About
