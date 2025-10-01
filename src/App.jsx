import React from 'react'
import Navbar from './Components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Cart from './Pages/Cart/Cart'
import Homepage from './Pages/Homepage'
import ProductDetails from './Pages/ProductDetails'
import Footer from './Components/Footer'
import Products from './Pages/Products'


const App = () => {
  return (
    <div> 
      <Navbar />
      <Routes>
        <Route path = '/' element={<Homepage/>} />
        <Route path = '/cart' element={<Cart/>} />
        <Route path = '/Product/:id' element={<ProductDetails/>} />
        <Route path = '/Products/:id' element={<Products/>}/>
      </Routes>
      <Footer />



    </div>
  )
}

export default App