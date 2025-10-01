import React from 'react'
import bgImage from '../assets/Hero.jpg'

const Hero = () => {
  return (
    <div
      className="relative h-[100vh] w-full bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${bgImage})`, fontFamily: "'Caveat Brush', cursive" }}
    >
      {/* Overlay content */}
      <div className="relative z-30 flex flex-col items-start justify-center h-full px-8 md:px-16 text-left">
        <h1 className="text-6xl md:text-9xl font-bold mb-4 text-black -mt-28">
          Paradise Nursery
        </h1>
        <p className="text-gray-800 text-xl mb-12 max-w-[600px] leading-relaxed">
          "Welcome to Paradise Nursery – your trusted destination for lush,
          healthy, and affordable home plants. We believe every home deserves a
          touch of green, which is why we bring you a wide range of indoor and
          outdoor plants, carefully nurtured to brighten your space and purify
          your surroundings. Whether you’re a seasoned plant lover or just
          starting your green journey, Paradise Nursery makes it easy to create
          your very own indoor paradise."
        </p>
        <button className=" bg-yellow-400 text-white font-bold px-6 py-3 rounded-lg hover:bg-yellow-700 transition">
          Get Started
        </button>
      </div>
    </div>
  )
}

export default Hero
