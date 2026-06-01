import React from 'react';
import './Cart.css'; 

function Cart({ cart, onClose, onAddToCart, onRemoveFromCart }) {
  
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="cart-overlay" onClick={onClose}>
      <div className="cart-modal" onClick={(e) => e.stopPropagation()}>
        <div className="cart-header">
          <h2>Your Cart</h2>
          <button className="close-btn" onClick={onClose}>&times;</button>
        </div>

        <div className="cart-items">
          {cart.length === 0 ? (
            <p>Your cart is empty!</p>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="cart-item">
                <img src={`/images/${item.image}`} alt={item.name} />
                <div className="item-info">
                  <h4>{item.name}</h4>
                  <p>₹{item.price}</p>
                </div>
                <div className="qty-control">
                  <button onClick={() => onRemoveFromCart(item)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => onAddToCart(item)}>+</button>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="cart-footer">
            <h3>Total: ₹{total}</h3>
            <button className="checkout-btn">Proceed to Checkout</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Cart;