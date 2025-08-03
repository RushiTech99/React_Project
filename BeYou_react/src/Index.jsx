
import React, { useState } from 'react';
import './Index.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import {
  brand1,
  brand2,
  brand3,
  brand4,
  brand5,
  brand6,
  brand7
} from "./assets";
import products from './data/products.json';
import Header from './components/Header';
import Footer from './components/Footer';
import { useCart } from './context/CartContext'; // <-- import

function Index() {

  const { addToCart } = useCart();

  const scrollLeft = () => {
    document.getElementById("product-scroll").scrollBy({ left: -300, behavior: 'smooth' });
  };

  const scrollRight = () => {
    document.getElementById("product-scroll").scrollBy({ left: 300, behavior: 'smooth' });
  };


  return (
    <div className="main">
      
      <Header />
      
      <section className="hero">
        <div className="hero-content">
          <h1>Explore Your <span className="highlight">Style</span></h1>
          <h2>Express <span className="highlight2">Yourself</span></h2>
        </div>
      </section>
     
      <section className="brands-section">
      <div className="brands-scroll">
        <img src={brand1} alt="Brand 1" />
        <img src={brand2} alt="Brand 2" />
        <img src={brand3} alt="Brand 3" />
        <img src={brand4} alt="Brand 4" />
        <img src={brand5} alt="Brand 5" />
        <img src={brand6} alt="Brand 6" />
        <img src={brand7} alt="Brand 7" />
      </div>
    </section>

     {/* ✅ Best Selling Section */}
       <section className="product-section">
      <h2 className="section-title">Best Selling Clothes</h2>

      <div className="scroll-wrapper">
        <button className="scroll-btn left" onClick={scrollLeft}>
          <i className="fas fa-chevron-left"></i>
        </button>

        <div className="product-scroll" id="product-scroll">
          {products.map(product => (
            <div className="product-card" key={product.id}>
              <span className="badge">{product.badge}</span>
              <img src={product.image} alt='loading'/>
              <h3>{product.name}</h3>
              <p>₹{product.price}</p>
              <button className="cart-btn" onClick={() => addToCart(product)}>+ Cart</button>
            </div>
          ))}
        </div>

        <button className="scroll-btn right" onClick={scrollRight}>
          <i className="fas fa-chevron-right"></i>
        </button>
      </div>
    </section>

    
  <section className="highlights">
  <div className="highlight">
    <img src="gifs/dress.gif" alt="dress Icon"></img>
    <h3>Trendy Styles</h3>
    <p>Stay ahead with the latest fashion curated for both men and women.</p>
  </div>

  <div className="highlight">
    <img src="gifs/grocery.gif" alt="grocery Icon"></img>
    <h3>Personalized Shopping</h3>
    <p>Tailored recommendations and styling for your unique taste.</p>
  </div>

  <div className="highlight">
    <img src="gifs/natural-product.gif" alt="product Icon"></img>
    <h3>Eco-Friendly Products</h3>
    <p>Choose sustainable, eco-conscious materials and packaging.</p>
  </div>

  <div className="highlight">
    <img src="gifs/deal.gif" alt="deal"></img>
    <h3>Support Small Brands</h3>
    <p>Empower small businesses and local artisans through your purchases.</p>
  </div>
</section>
        
  <Footer />
  
    </div>
  );
}

export default Index;
