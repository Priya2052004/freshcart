import React from 'react';
import './ProductDetails.css';

function ProductDetails({ product, cart, onAddToCart, onRemoveFromCart, onClose }) {
  if (!product) return <div className="loading">Product loading...</div>;

  const cartItem = cart.find((item) => item.id === product.id);
  const quantity = cartItem ? cartItem.quantity : 0;

  return ( 
    <div className="pd-overlay" onClick={onClose}>
      <div className="pd-modal" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>&times;</button>

        
        <div className="product-details-container">
      
        
          <div className="pdp-left-single">
            <div className="main-image-view-single">
              <img src={`/images/${product.image}`} alt={product.name} />
              
              {quantity > 0 ? (
                <div className="pdp-counter-container">
                  <button className="pdp-counter-btn" onClick={() => onRemoveFromCart(product)}>−</button>
                  <span className="pdp-counter-value">{quantity}</span>
                  <button className="pdp-counter-btn" onClick={() => onAddToCart(product)}>+</button>
                </div>
              ) : (
                <button className="pdp-add-to-cart-btn" onClick={() => onAddToCart(product)}>
                  Add To Cart
                </button>
              )}
            </div>
          </div>

          
          <div className="pdp-right">
            <span className="brand-path">Brand &gt; {product.name.split(' ')[0]}</span>
            <h1 className="pdp-title">{product.name}</h1>
            <p className="pdp-qty">{product.description || '1 pack'}</p>
            
            <div className="pdp-rating-row">
              <span className="pdp-star">{product.rating || '4.5'} ⭐</span>
              <span className="pdp-reviews-count">(38.8k reviews)</span>
            </div>

            <div className="pdp-price-section">
              <div className="pdp-main-price">₹{product.price}</div>
              <div className="pdp-old-price">MRP <span>₹{product.oldPrice}</span></div>
              
              <div className="pdp-discount">
                {(!isNaN(product.oldPrice) && !isNaN(product.price) && Number(product.oldPrice) > Number(product.price)) 
                  ? `₹${Number(product.oldPrice) - Number(product.price)} OFF` 
                  : 'Special Offer'}
              </div>
            </div>

            <div className="coupons-section">
              <h3>Coupons & Offers</h3>
              <div className="offer-item">
                <span className="offer-icon">🏷️</span>
                <p>Upto ₹50 cashback with BHIM App &gt;</p>
              </div>
              <div className="offer-item">
                <span className="offer-icon">💳</span>
                <p>Flat ₹100 off with HSBC Bank Credit Cards &gt;</p>
              </div>
              <span className="view-coupons">View all coupons</span>
            </div>
          </div>
        </div> 
        
        
      </div>
    </div>
  );
}

export default ProductDetails;