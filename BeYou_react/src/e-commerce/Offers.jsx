import React from 'react';
import './Offers.css';
import Header from '../components/Header';
import Footer from '../components/Footer';

const offerData = [
  {
    title: 'Special Summer Offer',
    discount: '40% OFF',
    description: 'Huge collection of outfits at low offer price.',
    image: '/images/offers1.jpeg', // Use your actual image path
  },
  {
    title: 'Top Brands Discount',
    discount: 'Up to 50% OFF',
    description: 'Branded fashion at unbeatable prices.',
    image: 'https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHRvcCUyMGNsb3RoaW5nJTIwYnJhbmRzfGVufDB8fDB8fHww',
  },
  {
    title: 'Ethnic Wear Deals',
    discount: 'Flat 30% OFF',
    description: 'Traditional fashion for every occasion.',
    image: 'https://i.pinimg.com/564x/f7/79/f8/f779f89a113450208362bbbf7dd88784.jpg',
  },
  {
    title: 'End of Season Sale',
    discount: 'Up to 60% OFF',
    description: 'Clearance sale on all categories.',
    image: '/images/offers2.png',
  }
];

function Offers() {
  return (
    <div>
      <Header categoryItems={['Special Offers', 'Discounts', 'Deals']} />
      <section className="hero-offers">
        <div className="hero-content-offers">
          <h1>Discover Your <span className="highlight-offers">Vibe</span></h1>
          <h2>Define <span className="highlight2-offers">Your Look</span></h2>
        </div>
      </section>

       <div className="offers-container">
        {offerData.map((offer, index) => (
          <div
            className={`offer-card ${index % 2 === 0 ? 'image-left' : 'image-right'}`}
            key={index}
          >
            <div className="offer-text">
              <h3>{offer.title}</h3>
              <h2>{offer.discount}</h2>
              <p>{offer.description}</p>
              <button>BUY NOW</button>
            </div>
            <div
                className="offer-image"
                style={{ backgroundImage: `url(${offer.image})` }}
                >

            </div>

          </div>
        ))}
      </div>
      <Footer />
    </div>
  );
}

export default Offers;
