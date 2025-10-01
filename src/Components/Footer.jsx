import React from 'react'
import { BsTwitterX, BsYoutube } from 'react-icons/bs'
import { FaFacebook } from 'react-icons/fa'

const Footer = () => {
  return (
    <div className='bg-black text-white pb-12'>
      <div className='flex justify-between items-center px-8 py6 border-b-2 border-b-gray-600'>
        <div className='text-2xl font-bold'>
          <h2 style={{ fontFamily: "'Caveat Brush', cursive" }}>Paradise Nursery</h2>
        </div>
        <div className=' flex space-x-4 ' >
          <FaFacebook className='text-xl cursor-pointer'/>
          <BsTwitterX className='text-xl cursor-pointer'/>
          <BsYoutube className='text-xl cursor-pointer'/>  
        </div>
        
      </div>
      <div className=' text-center py-4'>
        <p>Copyright PARADISE NURSERY. All rights reserved</p>

      </div>
    </div>
  )
}

export default Footer