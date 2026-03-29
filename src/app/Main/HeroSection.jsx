import React from 'react'

function HeroSection() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center px-6 bg-gray-50">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Build Your Dream Product 🚀
        </h1>
        <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-xl">
          Simple landing page to showcase your product and convert visitors into customers.
        </p>
        <button className="bg-black text-white px-6 py-3 rounded-xl hover:opacity-80 hover:cursor-pointer">
          Get Started
        </button>
      </section>
  )
}

export default HeroSection