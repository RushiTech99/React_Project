import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Index from './Index'; // This is your Home page
import Shop from './e-commerce/shop';
import NewArrival from './e-commerce/NewArrival';  
import NotFound from './components/Notfound';
import Login from './e-commerce/Login';
import Offers from './e-commerce/Offers'; 
import Aboutus from './e-commerce/Aboutus'; 
import { CartProvider } from './context/CartContext';
import Cart from './e-commerce/cart';


function App() {
  return (
    <CartProvider>
    <Router>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/NewArrival" element={<NewArrival />} />
        <Route path="/login" element={<Login />} />
        <Route path="/offers" element={<Offers />} />
        <Route path='/aboutus' element={<Aboutus />} />
        <Route path="/cart" element={<Cart  />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
    </CartProvider>
  );
}

export default App;
