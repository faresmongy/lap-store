import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Checkout from './pages/Checkout';
import Cart from './components/Cart';
import { products } from './products';
import ProductList from './components/ProductList'; // تأكد من إضافة هذا الاستيراد

function App() {
  const [cartItems, setCartItems] = useState([]);
  const addToCart = (product) => setCartItems([...cartItems, product]);

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home addToCart={addToCart} />} />
        <Route path="/products" element={<ProductList products={products} addToCart={addToCart} />} /> {/* صفحة Products */}
        <Route path="/cart" element={<Cart cartItems={cartItems} />} />
        <Route path="/checkout" element={
          <Checkout 
            cartItems={cartItems} 
            total={cartItems.reduce((acc, item) => acc + item.price, 0)} 
          />} 
        />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
}

export default App;
