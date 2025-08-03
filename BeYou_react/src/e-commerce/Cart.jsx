import React from "react";
import { useCart } from "../context/CartContext";
import "./Cart.css";
import Header from "../components/Header";
import Footer from "../components/Footer";

function Cart() {
  const { cart } = useCart();

  // Calculate total
  const total = cart.reduce((sum, item) => sum + parseFloat(item.price), 0);

  return (
    <div>
        <Header />
        <section className="hero-cart">
            <div className="hero-content-cart">
          <h1>Your <span className="highlight-cart">Picks</span></h1>
          <h2>Ready to <span className="highlight2-cart">Be Yours</span></h2>
            </div>
         </section>

    <div className="cart-container">
      <h2>Your Cart</h2>
      {cart.length === 0 ? (
        <p>No items in cart.</p>
      ) : (
        <>
          <ul className="cart-list">
            {cart.map((item, idx) => (
              <li key={idx} className="cart-item">
                <img src={item.image} alt={item.title} />
                <div>
                  <h4>{item.title}</h4>
                  <p>₹{item.price}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="cart-total">
            <strong>Total: ₹{total.toFixed(2)}</strong>
          </div>
                <button className="proceed-btn">Proceed Payment</button>
        </>
      )}
    </div>

    <Footer />
    </div>
  );
}

export default Cart;