import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './layouts/Header'
import Home from './layouts/Home'
import './App.css'
import ProductList from './products/ProductList'
import AddProduct from './products/AddProduct'
import ProductInfo from './products/ProductInfo'
import UpdateProduct from './products/UpdateProduct'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
        <section id= "center">
    <BrowserRouter>
        <Header />
          <Routes>
            <Route path="/" element={<Home />} />    
            <Route path="/products" element={<ProductList />} />
            <Route path="/products/new" element={<AddProduct />} />
            <Route path="/products/:id" element={<ProductInfo />} />
            <Route path="/products/:id/update" element={<UpdateProduct />} />
          </Routes>
    
    </BrowserRouter>        

        </section>
    </>
  )
}

export default App
