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
import PageNotFound from './pages/PageNotFound'
import ProtectedRoute from './components/protectedRoute'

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
        {/* page not found, (*) wildcard route */}
        <Route path="*" element={<PageNotFound />} />

        {/* path="/where to navigate" element={which comp will show init} */}
        {/* static routes */}
        <Route index element={<HomePage />} />
        {/* "/" */}
        <Route path='/home' element={<HomePage />} />
        <Route path="/products" element={<ProductPage />} />
        {/* dynamic routes */}
        <Route path="/products/:id" element={<ProductDetailPage />} />

        {/* <Route path="/products/product-1" element={<Login />} />
        <Route path="/products/product-2" element={<Login />} />
        <Route path="/products/product-3" element={<Login />} />
        <Route path="/products/product-4" element={<Login />} />
        <Route path="/products/product-5" element={<Product5 />} /> */}
        {/* </Route> */}




        <Route path="/login" element={<Login />} />
        {/* Dynamic Admin Route */}
        {/* <Route path="/admin/:admin-id" element={<AdminSetting />} /> */}

        <Route path='admin'
        // element={<AdminPanel />}
        >
          {/* nested route */}
          <Route index element={<AdminDashboard />} />
          <Route path='dashboard' element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>

          } />
          <Route path="settings" element={
            <ProtectedRoute>
              <AdminSetting />
            </ProtectedRoute>} />

        </Route>


      </Routes>


    </div>
  )
}

export default App