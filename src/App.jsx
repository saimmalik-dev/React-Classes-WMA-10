import React from 'react'
import { Link, NavLink, Route, Routes } from 'react-router'
import HomePage from "./pages/HomePage"
import ProductPage from "./pages/ProductPage"
import AdminPanel from './pages/AdminPanel'
import AdminDashboard from './pages/AdminDashboard'
import AdminSetting from './pages/AdminSetting'
import Login from './pages/Login'
import "./App.css"
import ProductDetailPage from './pages/ProductDetailPage'
function App() {
  return (
    <div>
      <nav>
        <NavLink to={"/home"} >
          Home
        </NavLink>

        <Link to={"/products"} >
          Products
        </Link>
        <Link to={"/login"} >
          Login
        </Link>
      </nav>
      <Routes>
        {/* path="/where to navigate" element={which comp will show init} */}
        <Route index element={<HomePage />} />
        <Route path='/home' element={<HomePage />} />
        <Route path="/products" element={<ProductPage />} >
          {/* <Route path="/products/product-1" element={<Login />} />
        <Route path="/products/product-2" element={<Login />} />
        <Route path="/products/product-3" element={<Login />} />
        <Route path="/products/product-4" element={<Login />} />
        <Route path="/products/product-5" element={<Product5 />} /> */}
        </Route>
        <Route path="/products/:product-id" element={<ProductDetailPage />} />

        <Route path="/login" element={<Login />} />
        {/* Dynamic Admin Route */}
        <Route path="/admin/:admin-id" element={<AdminSetting />} />

        <Route path='/admin' element={<AdminPanel />}>
          {/* nested route */}
          {/* <Route path="/admin/dashboard" element={<AdminDashboard />} /> */}
          <Route path="/admin/panel/:pageId" element={<AdminSetting />} />

        </Route>


      </Routes>


    </div>
  )
}

export default App