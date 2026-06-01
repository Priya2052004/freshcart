import React from "react";
import "./ProductCard.css"; 

function ProductCard({ product, onProductClick, onAddToCart }) {
  return (
    <div className="product-card">
      
      
      <div 
        className="product-image-container" 
        onClick={() => onProductClick && onProductClick(product)}
        style={{ cursor: 'pointer' }} 
      >
        <img src={`/images/${product.image}`} alt={product.name} />
      </div>
      
      <div className="product-info">
        
        <h3 
          className="product-name" 
          onClick={() => onProductClick && onProductClick(product)}
          style={{ cursor: 'pointer' }}
        >
          {product.name}
        </h3>
        
        <p className="desc">{product.description}</p>
        <p className="rating">{product.rating} ⭐</p>

        <div className="priceBox">
          <span className="price">₹{product.price}</span>
          <span className="oldPrice">₹{product.oldPrice}</span>
        </div>

        
        <button 
          className="add-to-cart-btn" 
          onClick={() => onAddToCart && onAddToCart(product)}
        >
          Add to Cart
        </button>
      </div>

    </div>
  );
}

export default ProductCard;