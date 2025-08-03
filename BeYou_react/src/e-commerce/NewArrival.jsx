import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer'; // if you have one
import './NewArrival.css'; 

const newArrivalCategories = [
  'Watches of Excellence',
  'Step Into Style',
  'Glow with Confidence',
  'Winter Essentials'
];

function NewArrival() {
  return (
    <div>
      <Header categoryItems={newArrivalCategories}/>

      <section className="hero-arrival">
        <div className="hero-content-arrival">
          <h1>Latest <span className="highlight-arrival">Trends</span></h1>
          <h2>Arrived to <span className="highlight2-arrival">Inspire You</span></h2>
        </div>
      </section>

        <section className="arrival-section" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1511370235399-1802cae1d32f?q=80&w=1455&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')" }}>
        <div className="overlay">
          <h2>Watches of Excellence</h2>
          <p>Discover timeless craftsmanship with our luxury watches collection.</p>
          <div className="btn-group">
            <button>Shop Now</button>
            <button>Explore More</button>
          </div>
        </div>
      </section>

      <section className="arrival-section" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')" }}>
        <div className="overlay">
          <h2>Step Into Style</h2>
          <p>Trendy and comfortable shoes for every occasion.</p>
          <div className="btn-group">
            <button>Shop Shoes</button>
            <button>Discover Now</button>
          </div>
        </div>
      </section>

      <section className="arrival-section" style={{ backgroundImage: "url('https://plus.unsplash.com/premium_photo-1661503187612-e0e7a8f50400?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')" }}>
        <div className="overlay">
          <h2>Glow with Confidence</h2>
          <p>Our premium skincare range brings out the best in you.</p>
          <div className="btn-group">
            <button>Shop Skincare</button>
            <button>See Range</button>
          </div>
        </div>
      </section>

      <section className="arrival-section" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=1471&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')" }}>
        <div className="overlay">
          <h2>Winter Essentials</h2>
          <p>Beat the chill with our stylish winter collection.</p>
          <div className="btn-group">
            <button>Shop Jackets</button>
            <button>Stay Warm</button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default NewArrival;
