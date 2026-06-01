import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Cart from './components/Cart';
import Login from './components/Login';
import ProductDetails from './components/ProductDetails';
import LocationModal from './components/LocationModal'; 
import './App.css';

function App() {
  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  
  
  const [isLocModalOpen, setIsLocModalOpen] = useState(false);

  
  const handleAddToCart = (p) => {
    setCart(prev => {
      const exist = prev.find(i => i.id === p.id);
      return exist 
        ? prev.map(i => i.id === p.id ? {...i, quantity: i.quantity + 1} : i) 
        : [...prev, {...p, quantity: 1}];
    });
  };

  
  const handleRemoveFromCart = (p) => {
    setCart(prev => prev
      .map(i => i.id === p.id ? {...i, quantity: i.quantity - 1} : i)
      .filter(i => i.quantity > 0)
    );
  };

  return (
    <div className="app">
      <Navbar 
        onCartOpen={() => setIsCartOpen(true)} 
        onLoginOpen={() => setIsLoginOpen(true)} 
        onLocationClick={() => setIsLocModalOpen(true)} 
        searchTerm={searchTerm} 
        setSearchTerm={setSearchTerm} 
        cartCount={cart.reduce((a, b) => a + b.quantity, 0)} 
      />

    
      <Home 
        cart={cart} 
        onAddToCart={handleAddToCart} 
        onRemoveFromCart={handleRemoveFromCart} 
        searchTerm={searchTerm}
        onProductClick={setSelectedProduct} 
      />

      <Footer />

    
      <LocationModal 
        show={isLocModalOpen} 
        onClose={() => setIsLocModalOpen(false)} 
      />

    
      {selectedProduct && (
        <ProductDetails 
          product={selectedProduct} 
          onClose={() => setSelectedProduct(null)} 
          cart={cart}
          onAddToCart={handleAddToCart}
          onRemoveFromCart={handleRemoveFromCart}
        />
      )}

      
      {isCartOpen && (
        <Cart 
          cart={cart} 
          onClose={() => setIsCartOpen(false)} 
          onAddToCart={handleAddToCart} 
          onRemoveFromCart={handleRemoveFromCart} 
        />
      )}
      
      
      {isLoginOpen && (
        <Login 
          isOpen={isLoginOpen} 
          onClose={() => setIsLoginOpen(false)} 
        />
      )}
    </div>
  );
}

export default App;