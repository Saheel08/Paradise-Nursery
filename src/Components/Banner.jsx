import React from 'react'
import bannerImg from '../assets/Plant_01.png'

const Banner = () => {
  return (
    <div className='flex flex-col items-center justify-center min-h-screen bg-white px-4 text-center'>
      <h2 className='text-4xl font-bold mb-4'>Bring Paradise Home</h2>
      <p className='max-w-md text-gray-600'>Fill your home with the beauty of nature. Explore our wide collection of indoor and outdoor plants, carefully grown to add freshness, health, and style to your living spaces.</p>
      <div className='relative'>
        <img src= {bannerImg} alt=""  className='w-200 object-contain'/>
      </div>
    </div>
  )
}

export default Banner