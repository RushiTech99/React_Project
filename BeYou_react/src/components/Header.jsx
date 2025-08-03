import React, { useState } from 'react';
import '../index.css';
import logo from '../assets/logo.png';
import { Link, useLocation,useNavigate } from "react-router-dom";


const Header = ({ categoryItems = ['T-shirt','Jeans','Accessories','Skin Care','Grooming'] }) => {
  const location = useLocation();
  const currentPath = location.pathname;
  const [hovered, setHovered] = useState(null);

 const hideCategoryBtn = location.pathname === "/aboutus" || location.pathname === "/cart";
 
const isActive = (path, name) => {
  return currentPath === path && hovered === null || hovered === name;
};

const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

    // 🧭 Mapping of terms to URLs
const routes = {

  'home': '/',
  'shop': '/shop',
  'newarrivals': '/NewArrival',
  'offers': '/offers',
  'aboutus': '/aboutus',
  'cart': '/cart',
  'login': '/login',
  't-shirt': '/shop/t-shirt',
  'jeans': '/shop/jeans',
  'accessories': '/shop/accessories',
  'winter': '/newarrival/winter',
  'summer': '/newarrival/summer',
  'skin care': '/women/skin-care',
  'grooming': '/men/grooming'
};

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && searchTerm.trim() !== '') {
      const key = searchTerm.trim().toLowerCase();

      if (routes[key]) {
        navigate(routes[key]);
      } else {
        alert('No match found');
      }
    }
  };

  return (
    <header className="navbar">
      <div className="logo-container">
        <img src={logo} alt="logo" className="logo" />
      </div>

          <div className="search-box">
      <i className="fas fa-search"></i>
      <input
        type="text"
        placeholder="Search"
        className="search"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        onKeyDown={handleKeyDown}
      />
    </div>

      <nav className="nav-links">
        <Link
  to="/"
  className={isActive("/", "home") ? "active" : ""}
  onMouseEnter={() => setHovered("home")}
  onMouseLeave={() => setHovered(null)}
>
  Home
</Link>

<Link
  to="/shop"
  className={isActive("/shop", "shop") ? "active" : ""}
  onMouseEnter={() => setHovered("shop")}
  onMouseLeave={() => setHovered(null)}
>
  Shop
</Link>

<Link
  to="/offers"
  className={isActive("/offers", "offers") ? "active" : ""}
  onMouseEnter={() => setHovered("offers")}
  onMouseLeave={() => setHovered(null)}
>
  Offers
</Link>

<Link
  to="/NewArrival"
  className={isActive("/NewArrival", "newarrival") ? "active" : ""}
  onMouseEnter={() => setHovered("newarrival")}
  onMouseLeave={() => setHovered(null)}
>
  New Arrivals
</Link>

<Link
  to="/aboutus"
  className={isActive("/aboutus", "aboutus") ? "active" : ""}
  onMouseEnter={() => setHovered("aboutus")}
  onMouseLeave={() => setHovered(null)}
>
  About us
</Link>
        
      </nav>

      {!hideCategoryBtn && (
        <div className="category-dropdown">
          <button className="category-btn">Category v</button>
          <ul className="dropdown-list">
            {categoryItems.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="icons">
        <Link to="/cart">
          <i className="fa fa-shopping-cart"></i>
        </Link>

         <Link to="/login">
         <i className="fa fa-user-circle"></i>
        </Link>
      </div>
    </header>
  );
}

export default Header;
