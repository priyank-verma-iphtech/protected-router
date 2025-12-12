import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import CategoryPage from './components/category/CategoryPage'
import Profile from './components/navbar/Profile'
import ProductDetails from './components/products/ProductDetails'
import Purchase from './components/purchase/Purchase'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
import Signup from './pages/Signup'
import ProtectedRoute from './utils/ProtectedRoute'
import PaymentStatus from './components/payment/PaymentStatus'

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
      <Route path='/' element={<Dashboard/>}/>
      <Route path='/login' element={<Login/>}/>
        <Route path="/dashboard" element={ <Dashboard/>}/>
       
        <Route path="/profile" element={ <Profile/>}/>
       
      
        <Route path="/:categoryId" element={ <CategoryPage />} />

        <Route path="/product/:id" element={<ProductDetails />} />

        <Route path="/purchase/:id" element={
          <ProtectedRoute>
           <Purchase/>
          </ProtectedRoute>
        }/>

      <Route path="/payment-status" element={<PaymentStatus />} />



        </Routes>


      </BrowserRouter>
  )
}

export default App;




