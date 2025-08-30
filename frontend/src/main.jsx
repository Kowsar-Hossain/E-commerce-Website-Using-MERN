import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import App from './App'
import HomePage from './pages/HomePage'
import ProductPage from './pages/ProductPage'
import CartPage from './pages/CartPage'
import AboutPage from './pages/AboutPage'
import WishlistPage from "./pages/WishlistPage";
import LoginPage from './pages/Login'      // ✅ Login import
import RegisterPage from './pages/Register' // ✅ Register import
import './styles/global.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}>
          <Route index element={<HomePage />} />
          <Route path="product/:id" element={<ProductPage />} />
          <Route path="cart" element={<CartPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="login" element={<LoginPage />} />    
          <Route path="wishlist" element={<WishlistPage />} />   {/* ✅ Login route */}
          <Route path="register" element={<RegisterPage />} /> {/* ✅ Register route */}
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
)
