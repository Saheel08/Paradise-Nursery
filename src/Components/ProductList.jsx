import React, { useContext } from 'react'
import { ShopContext } from './ShopContext'
import { Link } from 'react-router-dom'

const ProductList = () => {
  const { products, addToCart } = useContext(ShopContext)

  return (
    <div className='max-w-[1800px] mx-auto px-4 mt-20 text-center'>
      <h2 className='text-3xl font-semibold mb-8 text-gray-800'>Our Elegant Collection</h2>
      <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6'>
        {products.map((product) => {
          const { id, image, title, price } = product
          return (
            <div key={id} className='bg-white border border-gray-200 rounded-lg p-4 transition-transform duration-200'>
              <Link to={`/Product/${id}`}>
                <img src={image} alt={title}  className='w-full h-[450px] object-contain mb-4'/>
              </Link>
              <div className='text-left'>
                <h4 className='text-lg font-medium text-gray-800 mb-1 '>{title}</h4>
                <p className='text-gray-500 text-center font-bold text-lg'>₹{price}</p>
              </div>
              <button onClick={()=>addToCart(product, id)} className='w-full mt-4 py-2 border border-green-500 text-black rounded-md hover:bg-green-500 transition duration-300'>Add To Cart</button>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default ProductList
