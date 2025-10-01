import React, { useContext } from 'react'
import { ShopContext } from '../../Components/ShopContext'
import { MdDelete } from "react-icons/md";
import CartDetails from './CartDetails';


const Cart = () => {
  const {cart, clearCart, total, quantity} = useContext(ShopContext)
  return (
    <div className='flex justify-between p-5'>
      {/* Cart Details */}
      <div className='w-2/3 bg-white p-5 mt-5'>
        <div className='flex justify-between font-bold'>
          <h1 className='text-lg'>Shopping Cart</h1>
          <h1 className='text-lg'>Items:{quantity}</h1>
          <MdDelete onClick={clearCart} className='text-lg cursor-pointer' />
          </div>
          <div className='flex justify-between mt-5 font-bold'>
            <spam>Product Description</spam>
            <spam>Quantity</spam>
            <spam>Price</spam>
            <spam>Total</spam>
          </div>
          <div className='mt-5'>
            {
              cart.length > 0 ? (
                cart.map((item)=> <CartDetails item={item} key={item.id}/>)
              ) :(
                <p>Your cart is empty</p>
              )
            }
          </div>
      </div>

      {/* Cart Summary */}
      <div className='w-1/3 bg-gray-100 p-5 rounded-lg mt-5  '>
        <h2 className=' text-lg font-bold mb-5 '>Cart Summary</h2>
        <div className='flex justify-between mt-5'>
          <span>Items</span>
          <span>{quantity}</span>
        </div>
        <div className='mb-5 '>
          <div className='flex justify-between'>
          <span>Subtotal</span>
          <span>₹{isNaN(total) ? 0 : total} </span>
          </div>
        </div>
        <div className='flex justify-between'>
          <span>ShipingFee</span>
          <span>Free</span>
        </div>
        <div className='flex justify-between font-bold text-lg mt-3'>
          <span>TotalCost</span>
          <span>₹{isNaN(total) ? 0 : total}</span>
        </div>
        <button className='bg-green-700 text-white py-3 w-full rounded-lg mt-5'>CHECKOUT</button>
      </div>
    </div>
  )
}

export default Cart