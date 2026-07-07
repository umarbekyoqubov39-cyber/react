
import React from 'react'
import Home from './pages/Home'
import { CartProvider } from './context/CartContext'
function App() {
  return (
    <CartProvider>
      <Home></Home>
    </CartProvider>
  )
}

export default App
