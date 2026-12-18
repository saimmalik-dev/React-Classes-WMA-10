import React from 'react'
import { Route, Routes } from 'react-router'
import Home from './pages/Home'
import About from './pages/About'
import Navbar from './components/Navbar'
import Card from './components/Card'
import Product from './pages/Product'
import ProductProvider from './context/ProductProvider'

function App() {
  return (
    <div>

      {/* 

      <h1 className="text-3xl font-bold text-red-500">
        This is heading
      </h1> */}

      <ProductProvider>
        <Navbar />
        {/* <Card /> */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/product" element={<Product />} />
        </Routes>

      </ProductProvider>
    </div>
  )
}

export default App   