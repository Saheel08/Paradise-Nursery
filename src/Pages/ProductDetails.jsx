import React, { useContext, useState } from 'react'
import { productsData } from '../data'
import { ShopContext } from '../Components/ShopContext'
import { useParams } from 'react-router-dom'

const ProductDetails = () => {
  const {addToCart} =useContext(ShopContext)

  const{id} = useParams()

  const product =productsData.find((product)=>{
    return product.id === parseInt(id)
  })
  return (
    <div className='p-20 flex'>
      <div className='flex-shrink-0 mt-20'>
        <img src={product.image} alt=""  className='w-[560px]'/>
      </div>
      <div className='pl-16 mt20'>
        <h3 className='text-3xl font-bold'>{product.title}</h3>
        <p className=' text-2xl text-red-500'>{product.price}</p>
        <p className='text-lg text-gray-600'>{product.description}</p>
        <button
        onClick={() => addToCart(product,id)} className='mt-4 px-14 py-4 bg-red-500 text-white rounded'
        >Add To Cart</button>
      </div>
    </div>
  )
}

export default ProductDetails