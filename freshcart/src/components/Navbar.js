import React from 'react';
import './Navbar.css';

function Navbar({ onCartOpen, onLoginOpen, searchTerm, setSearchTerm, cartCount, onLocationClick }) {
  return (
    <nav className="navbar">
    
      <div className="logo">
        <h2>Freshcart</h2>
      </div>

      
      <button className="location-btn" onClick={onLocationClick}>
        📍 Select Location
      </button>

      
      <div className="search-bar">
        <input 
          type="text" 
          placeholder="Search for products..." 
          value={searchTerm} 
          onChange={(e) => setSearchTerm(e.target.value)} 
        />
      </div>

      
      <div className="nav-actions">
        <button className="nav-action-btn" onClick={onLoginOpen}>
          Login
        </button>
        
        <button className="nav-action-btn" onClick={onCartOpen}>
          Cart 
          {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;