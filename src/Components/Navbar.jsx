import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { ShopContext } from './ShopContext'

const Navbar = () => {
  const {quantity} = useContext (ShopContext)
  return (
    <div style={{ fontFamily: "'Caveat Brush', cursive" }}>
      <nav className='flex justify-between p-[1.5rem]' style={{backgroundColor: "#999d38"}}>
        <Link to= '/'>
        <h2 className='font-bold text-3xl text-black' style={{ fontFamily: "'Caveat Brush', cursive" }}>Paradise Nursery</h2>
        </Link>

      <div>
        <ul className='flex justify-between gap-8 '>
          <Link to= '/'>
          <li className='font-bold text-lg text-black cursor-pointer'>HOME</li>
          </Link>
          <Link to= '/cart'> <li className='font-bold text-lg text-black cursor-pointer'>CART({quantity})</li> </Link>
          <Link to = '/Products/:id'>
          <li className='font-bold text-lg text-black cursor-pointer'>PRODUCTS</li>
          </Link>
          <li className='font-bold text-lg text-black cursor-pointer'>CONTACT</li>
        </ul>
      </div>
      </nav>
    </div>


  )
}

export default Navbar