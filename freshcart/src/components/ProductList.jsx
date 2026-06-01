import React from 'react';
import ProductCard from './ProductCard';


function ProductList({ products, horizontal, onProductClick, onAddToCart }) {
  
  const horizontalStyle = {
    display: 'flex',
    overflowX: 'auto',
    gap: '20px',
    paddingBottom: '15px',
    scrollbarWidth: 'none',
  };

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
    gap: '20px'
  };

  return (
    <div style={horizontal ? horizontalStyle : gridStyle}>
      {products.map((product) => (
        <div 
          key={product.id} 
          style={horizontal ? { minWidth: 'calc(25% - 15px)', maxWidth: 'calc(25% - 15px)' } : null}
        >
          
          <ProductCard 
            product={product} 
            onProductClick={onProductClick} 
            onAddToCart={onAddToCart} 
          />
        </div>
      ))}
    </div>
  );
}

export default ProductList;