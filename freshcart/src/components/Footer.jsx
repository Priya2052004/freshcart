import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="freshcart-footer">
      
      
      <div className="footer-brand-top" style={{ marginBottom: '30px' }}>
        <h1 className="footer-logo">freshcart</h1>
      </div>git

      {/* 2. Categories Section */}
      <div className="footer-categories-section">
        <h3 className="categories-title">Categories</h3>
        <div className="categories-grid">
          
          <div className="category-column">
            <h4 className="column-sub-title">Apple Store</h4>
            <a href="#iphone15">iPhone 15 Pro</a>
            <a href="#iphone14">iPhone 14 Plus</a>
            <a href="#iphone13">iPhone 13</a>
            <a href="#macbook">MacBook Air M2</a>
          </div>

          <div className="category-column">
            <h4 className="column-sub-title">Samsung Mobile</h4>
            <a href="#s24">Galaxy S24 Ultra</a>
            <a href="#a55">Galaxy A55 5G</a>
            <a href="#m34">Galaxy M34</a>
            <a href="#f54">Galaxy F54 5G</a>
          </div>

          <div className="category-column">
            <h4 className="column-sub-title">Realme Mobile</h4>
            <a href="#realme12">Realme 12 Pro+</a>
            <a href="#realmenarz">Realme Narzo 70</a>
            <a href="#realmec65">Realme C65 5G</a>
            <a href="#realme11">Realme 11x 5G</a>
          </div>

          <div className="category-column">
            <h4 className="column-sub-title">Electronics</h4>
            <a href="#laptops">Gaming Laptops</a>
            <a href="#audio">Wireless Earbuds</a>
            <a href="#smartwatches">Smart Watches</a>
            <a href="#monitors">4K Monitors</a>
          </div>

          <div className="category-column">
            <h4 className="column-sub-title">Cosmetics & Beauty</h4>
            <a href="#makeup">Face Foundations</a>
            <a href="#lipsticks">Matte Lipsticks</a>
            <a href="#eyeliner">Eyeliner & Kajal</a>
            <a href="#nailpolish">Nail Lacquer</a>
          </div>

        </div>
      </div>

      <hr className="footer-divider" />

      
      <div className="footer-main-links">
      
       <div className="footer-brand-block">
          <p className="copyright-text">© Freshcart Marketplace Private Limited</p>
           <p className="fssai-text">fssai lic no : 11224999000872</p>
        </div>

        <div className="links-column">
          <a href="#home">Home</a>
          <a href="#delivery">Delivery Areas</a>
          <a href="#careers">Careers</a>
          <a href="#customer">Customer Support</a>
        </div>

        <div className="links-column">
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms of Use</a>
          <a href="#sell">Sell on Freshcart</a>
        </div>

        <div className="download-app-block">
          <span className="download-title">Download App</span>
          <a href="#playstore" className="store-btn">
            <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Get it on Google Play" />
          </a>
        </div>

      </div>
    </footer>
  );
}

export default Footer;