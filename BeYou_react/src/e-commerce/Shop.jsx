import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import './Shop.css';
import products from '../data/Cloths.json';
import accessories from '../data/Accessories.json';
import { useCart } from '../context/CartContext'; // <-- import

function Shop() {
  const shopCategories = [
    'Clothing',
    'Accessories',
  ];
  const { addToCart } = useCart(); // <-- use

  return (
    <div>
      <Header categoryItems={shopCategories} />
      <section className="hero-shop">
        <div className="hero-content-shop">
          <h1>Explore <span className="highlight-shop">Styles</span></h1>
          <h2>Curated to <span className="highlight2-shop">Suit You</span></h2>
        </div>
      </section>

      {/* Products Section */}
      <section className="product-section">
        <h2 className="section-title">Clothing</h2>
        <div className="product-grid">
          {products.map(item => (
            <div className="product-card" key={item.id}>
              <img src={item.image} alt={item.title} />
              <h3>{item.title}</h3>
              <p>₹{item.price}</p>
              <button className="cart-btn" onClick={() => addToCart(item)}>Cart+</button>
            </div>
          ))}
        </div>
      </section>

      {/* Accessories Section */}
      <section className="product-section">
        <h2 className="section-title">Accessories</h2>
        <div className="product-grid">
          {accessories.map(item => (
            <div className="product-card" key={item.id}>
              <img src={item.image} alt={item.title} />
              <h3>{item.title}</h3>
              <p>₹{item.price}</p>
              <button className="cart-btn" onClick={() => addToCart(item)}>Cart+</button>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Shop;