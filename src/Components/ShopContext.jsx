import { createContext, useEffect, useState } from "react";
import { productsData } from "../data";

export const ShopContext = createContext();

const ShopContextProvider = ({ children }) => {
  const [products] = useState(productsData);
  const [cart, setCart] = useState([])
  const [quantity, setQuantity] = useState(0)
  const [total, setTotal] = useState(0)

  // calculate total price

  useEffect(() => {
    const total = cart.reduce((accumulator, currentItem) => {
      const priceAsNumber = parseFloat(currentItem.price)
      if(isNaN(priceAsNumber)){
        return accumulator
      }

      return accumulator + priceAsNumber + currentItem.amount
    },0)
    setTotal(total)

  },[cart])

  // calculate quantity of items in cart

  useEffect(() =>{
    if(cart){
      const amount= cart.reduce((accumulator,currentItem)=>{
        return accumulator + currentItem.amount
      },0)
      setQuantity(amount)
    }
  },[cart])

  //function to add to cart

  const addToCart =(product, id)=> {
    const newItem = {...product,amount:1}

    const cartItem = cart.find((item)=>{
      return item.id===id;
    })

    if(cartItem){
      const newCart = [...cart].map((item)=> {
        if(item.id ===id){
          return {...item, amount: cartItem.amount + 1}
        }else{
          return item
        }
      })
      setCart(newCart)
    }else{
      setCart([...cart, newItem])
    }
  }


  //function to remove item from cart
  const removeFromCart = (id) => {
    constnewCart = cart.filter((item) =>{
      return item.id !== id;

    })
    setCart(newCart)
  }

  //function to clear the entire cart
const clearCart =() =>{
  setCart([])
}


  //function to increase item quantity in cart
  const increaseAmount = (id) =>{
    const cartItem = cart.find((item) => item.id === id)
    addToCart(cartItem,id)
  }

  //function to decrease item quantity in cart
  const decreaseAmount =(id) =>{
    const cartItem =cart.find ((item) =>{
      return item.id ===id
    })
    if(cartItem){
      const newCart = cart.map((item) =>{
        if(item.id === id){
          return {...item, amount: cartItem.amount -1}
        }else{
          return item
        }
      })
      setCart(newCart)
    }else{
      if(cartItem.amount < 2){
        removeFromCart(id)
      }
    }
  }

  return (
    <ShopContext.Provider value={{ products, cart, quantity, total, addToCart, removeFromCart, increaseAmount, clearCart, decreaseAmount }}>
      {children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;
