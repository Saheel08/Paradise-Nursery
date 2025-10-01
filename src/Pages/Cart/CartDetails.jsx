import React, { useContext } from 'react'
import { ShopContext } from '../../Components/ShopContext'
import { IoMdAdd, IoMdRemove } from 'react-icons/io'
import { MdDelete } from 'react-icons/md'

const CartDetails = ({ item }) => {
  const { removeFromCart, increaseAmount, decreaseAmount } = useContext(ShopContext)
  const { id, title, image, price, amount } = item

  return (
    <div className="grid grid-cols-4 items-center gap-4 mt-5 border-b pb-3">
      {/* Product */}
      <div className="flex items-center space-x-4">
        <img src={image} alt={title} className="w-16 h-16 object-cover rounded" />
        <div>
          <h3 className="font-medium">{title}</h3>
          <button
            onClick={() => removeFromCart(id)}
            className="flex items-center text-red-500 text-sm cursor-pointer hover:underline"
          >
            <MdDelete className="mr-1" /> Remove
          </button>
        </div>
      </div>

      {/* Quantity */}
      <div className="flex items-center">
        <button
          onClick={() => decreaseAmount(id)}
          className="w-8 h-8 bg-gray-200 rounded-full flex justify-center items-center hover:bg-gray-300"
        >
          <IoMdRemove />
        </button>
        <span className="mx-3">{amount}</span>
        <button
          onClick={() => increaseAmount(id)}
          className="w-8 h-8 bg-gray-200 rounded-full flex justify-center items-center hover:bg-gray-300"
        >
          <IoMdAdd />
        </button>
      </div>

      {/* Price */}
      <div className="text-gray-700">₹{price}</div>

      {/* Total */}
      <div className="text-gray-700 font-medium">₹{price * amount}</div>
    </div>
  )
}

export default CartDetails
